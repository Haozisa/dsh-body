import {createHash} from 'node:crypto';
export const stamp=value=>typeof value==='number'?value:Date.parse(value);
export const roomDay=time=>new Date(time+28800000).toISOString().slice(0,10);
export const diaryDue=(date,hour)=>Date.parse(date+'T'+String(hour).padStart(2,'0')+':00:00+08:00');
export const sourceVersion=row=>createHash('sha256').update(JSON.stringify([row.id,row.at,row.text,row.role,row.kind,row.sourceIds])).digest('hex');
export const quietAt=(time,config)=>{const hour=new Date(time+28800000).getUTCHours();return config.quietStart!==config.quietEnd&&(config.quietStart<config.quietEnd?hour>=config.quietStart&&hour<config.quietEnd:hour>=config.quietStart||hour<config.quietEnd)};
export function nextActivityAt(time,minutes,config){
 const gap=Math.max(config.minGapMinutes,Math.min(Math.max(360,config.minGapMinutes),minutes));
 let next=time+gap*60000;
 if(quietAt(next,config)){const end=diaryDue(roomDay(next),config.quietEnd);next=end<=next?end+86400000:end}
 return next;
}
export function dailyEntry(room,date){return room.diaries.find(d=>d.date===date&&(d.entryKind==='daily'||!d.entryKind&&room.runs.some(r=>r.id===d.runId&&r.kind==='diary'&&stamp(r.at)>=diaryDue(date,0))))}
export function dailyRun(run,config){return run.purpose==='daily'||run.kind==='diary'&&(run.automatic||/^auto-\d{4}-\d{2}-\d{2}-/.test(run.id))&&stamp(run.at)>=diaryDue(run.date||roomDay(stamp(run.at)),config.diaryHour)}
const sameDay=(at,date,time)=>Number.isFinite(stamp(at))&&stamp(at)<=time&&roomDay(stamp(at))===date;
const ownerReference=owner=>[owner,'主人','用户'].filter(Boolean).map(s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|');
export function unsupportedOwnerClaim(value,sources,owner='主人'){
 if(sources.some(s=>s.ownerPresence===true))return false;
 const name='(?:'+ownerReference(owner)+')';
 const claim=new RegExp(name+'(?:今天|刚才|刚刚)?(?:来陪|来了|给我|陪我|和我|帮我|抱我|摸我|亲我|逗我|逗了|说了|回复了|回了|敲门)|(?:今天|刚才|刚刚).{0,8}'+name+'.{0,8}(?:逗|揉|摸|抱|亲|敲门)');
 return String(value||'').split(/[。；;\n]/).some(part=>{const match=claim.exec(part);if(!match)return false;const prefix=part.slice(0,match.index);if(/(?:回忆|想起|以前|曾经|过去|那天|希望|期待|如果|要是)/.test(prefix))return false;if(/(?:没|没有|未|并未|未曾|一直没|始终没|还没|再也没|都没)(?:收到|等来|等到|见|看到|听见|听到|有)?\s*$/.test(prefix.slice(-10)))return false;return true});
}
export function collectRoomSources({room,body,date,time,memories=[],sources=[],facts=[],identity={},readOnly=false}){
 const seen=room.sourceSeen||{},rows=[];
 const add=(r,origin)=>{
  if(!r||typeof r.id!=='string'||typeof r.text!=='string'||r.revoked||r.retracted||!r.text.trim()||!Number.isFinite(stamp(r.at))||stamp(r.at)>time)return;
  if(['body-room','subjective-diary','model-expression'].includes(r.kind)||r.id.startsWith('room-diary:'))return;
  const refs=r.sourceIds||r.refs||[];if(refs.length&&refs.every(id=>/^room-diary:|^room-daily:/.test(id)))return;
  if(origin!=='memory'&&!sameDay(r.at,date,time))return;
  const ownerPresence=origin!=='memory'&&!r.external&&r.kind!=='external-memory'&&['owner','user'].includes(r.role)&&['owner-self-report','owner-note','host-message','qq-message','room-owner-receipt'].includes(r.kind)&&(readOnly||time-stamp(r.at)<2*3600000);
  const version=sourceVersion(r),isNew=seen[r.id]!==version;
  rows.push({...r,text:r.text.slice(0,1200),ownerPresence,contextRole:origin==='memory'||r.kind==='external-memory'||!sameDay(r.at,date,time)?'historical-background':isNew&&(readOnly||time-stamp(r.at)<2*3600000)?'new-material':'earlier-today',originalTime:r.at,materialVersion:version});
 };
 for(const r of memories)add(r,'memory');
 for(const r of sources)add(r,'source');
 for(const r of facts)add(r,'fact');
 for(const r of body.publicLife?.records||[]){
  if(r.kind!=='activity'||r.revoked||r.retracted||body.eventCorrections?.[r.bodyEventId]||!sameDay(r.at,date,time))continue;
  add({id:r.bodyEventId||r.id,at:r.at,role:'assistant',kind:'body-life-receipt',text:'已执行的虚构独处活动：'+r.text,fictional:true,subjective:false},'receipt');
 }
 for(const r of room.interactions||[])if(sameDay(r.at,date,time))add({id:'room-owner:'+r.id,at:r.at,role:'owner',kind:'room-owner-receipt',text:r.text,sourceIds:[r.ownerSourceId].filter(Boolean)},'receipt');
 const unique=[...new Map(rows.map(r=>[r.id,r])).values()],hasOwner=unique.some(r=>r.ownerPresence);
 const names=new RegExp(ownerReference(identity.owner||'主人')+'|QQ|私聊|聊天|回信|回复|敲门|他的|被他|和他|跟他|他刚|他来');
 return unique.map(r=>{
  // Retain original ledgers; filter the model-facing self-report, never promote it to owner evidence.
  if(!hasOwner&&r.role==='assistant'&&r.subjective!==false&&!/receipt$/.test(r.kind||''))return {...r,text:r.text.split(/[。；;\n]/).filter(part=>!names.test(part)).join('；')};
  return r;
 }).filter(r=>r.text.trim());
}
export function fallbackDailyText(date,sources,reason){
 const receipts=sources.filter(s=>/receipt$/.test(s.kind||'')||s.ownerPresence).slice(-10);
 return ('系统资料留存 · '+date+'\n本次未生成角色自写日记（'+reason+'）。以下仅保留已有资料，不补造心情、主人反馈或未执行的活动。\n'+(receipts.length?receipts.map(s=>'['+s.id+'] '+s.originalTime+' · '+s.text.slice(0,250)).join('\n'):'没有足够的目标日期执行记录。安静的一天可以少记，不能用旧经历填充。')).slice(0,5000);
}
