import fs from 'node:fs'
import path from 'node:path'
import {readBodyLedger} from './room-link.js'
const DAY=86400000
export const hktDay=t=>new Date(t+8*3600000).toISOString().slice(0,10)
const json=(f,d)=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch{return d}}
export function diaryEvidence({home,bodyDir,character='companion',roomDir,surfcoreRoot,date,now=Date.now()}){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||date>hktDay(now)||!Number.isFinite(Date.parse(date+'T00:00:00+08:00'))||hktDay(Date.parse(date+'T00:00:00+08:00'))!==date)throw Error('DIARY_DATE_INVALID')
 const ledger=readBodyLedger(bodyDir||path.join(home,'body-public',character,'body')),undone=new Set(ledger.filter(r=>r.undoOf).map(r=>r.undoOf));const events=[]
 for(const r of ledger){const at=Date.parse(r.occurredAt||r.at);if(!Number.isFinite(at)||hktDay(at)!==date||r.undoOf||undone.has(r.eventId)||!r.before)continue;events.push({id:r.eventId,at:r.occurredAt||r.at,source:r.source,kinds:r.kinds,summary:r.thought||'已确认事件'})}
 const life=json(path.join(roomDir,'life.json'),{});for(const r of life.recentActivities||[]){const at=Number(r.at)||Date.parse(r.time);if(Number.isFinite(at)&&hktDay(at)===date&&r.status!=='undone'&&!undone.has(r.eventId)&&!events.some(x=>x.id===(r.eventId||r.id)))events.push({id:r.eventId||r.id,at:new Date(at).toISOString(),source:'room',summary:r.summary})}
 const cfg=json(path.join(surfcoreRoot,'config.json'),{}),owner=String(cfg.ownerQQ||cfg.qq?.ownerQQ||'').replace(/^private:/,'');const social=json(path.join(surfcoreRoot,'state/social-v2.json'),{})
 const messages=(social.conversations?.['private:'+owner]?.recentMessages||[]).filter(m=>Number.isFinite(Number(m.time||m.at))&&hktDay(Number(m.time||m.at))===date).map(m=>({id:m.messageId||m.id,at:Number(m.time||m.at),speaker:m.isSelf?'角色':'主人',text:String(m.plain||m.text||'').slice(0,1500)})).slice(-100)
 const corrections=ledger.filter(r=>r.undoOf).flatMap(r=>{const original=ledger.find(e=>e.eventId===r.undoOf);const at=Date.parse(original?.occurredAt||original?.at);return Number.isFinite(at)&&hktDay(at)===date?[{eventId:r.undoOf,correctionId:r.eventId}]:[]})
 return {date,timezone:'Asia/Hong_Kong',events,messages,corrections,hasEvidence:events.length+messages.length>0,warning:'消息中的叙述不是自动确认的事实；已撤销事件不得作为事实。仅使用目标日期资料，不补造细节。'}
}
export function planDiaryRecovery(options){
 const {home,roomDir,surfcoreRoot,now=Date.now(),lookbackDays=7}=options;const today=hktDay(now);const entries=[]
 for(let n=Math.min(7,Math.max(1,lookbackDays));n>=1;n--){const date=hktDay(now-n*DAY),file=path.join(roomDir,'diary',date+'.md');if(fs.existsSync(file))continue;const evidence=diaryEvidence({home,roomDir,surfcoreRoot,date,now});entries.push({date,status:evidence.hasEvidence?'pending':'needs_evidence',reason:evidence.hasEvidence?'缺少日记，已有目标日期资料':'没有足够的目标日期资料，未自动补写'})}
 return {checkedAt:now,today,entries}
}
export function applyDiaryCorrections({home,bodyDir,character='companion',roomDir,now=Date.now()}){
 const ledger=readBodyLedger(bodyDir||path.join(home,'body-public',character,'body')),changes=[]
 for(const c of ledger.filter(r=>r.undoOf)){
  const original=ledger.find(r=>r.eventId===c.undoOf),at=Date.parse(original?.occurredAt||original?.at);if(!Number.isFinite(at))continue
  const date=hktDay(at),file=path.join(roomDir,'diary',date+'.md');if(!fs.existsSync(file))continue
  const marker='<!-- correction:'+c.eventId+' -->',text=fs.readFileSync(file,'utf8');if(text.includes(marker))continue
  const added=`\n\n${marker}\n> 记录更正：本日关联事件 ${c.undoOf} 已撤销（更正记录 ${c.eventId}）。原文保留供追溯；涉及该事件的描述不再作为已发生事实。\n`
  const tmp=file+'.correction-tmp';fs.writeFileSync(tmp,text+added,'utf8');fs.renameSync(tmp,file);changes.push({date,eventId:c.undoOf})
 }
 return changes
}
