import fs from 'node:fs';import path from 'node:path';import {roomDoorJobs} from './room-link.js';import {createHash} from 'node:crypto';import {EQUIPMENT_CATALOG} from './engine.js';
const json=(p,f={})=>{try{return JSON.parse(fs.readFileSync(p,'utf8'))}catch{return f}};
export function buildTimeline({F,state,surfcoreRoot,roomDir,limit=100,offset=0,forCharacter=false}){
 const rows=[];let sessions=[];try{sessions=fs.readFileSync(F.sessions,'utf8').split(/\r?\n/).filter(Boolean).flatMap(l=>{try{return[JSON.parse(l)]}catch{return[]}})}catch{}
 const undone=new Set(sessions.filter(r=>r.undoOf).map(r=>r.undoOf));const latest=sessions.filter(r=>r.before&&!undone.has(r.eventId)).at(-1)?.eventId;
 for(const r of sessions){if(r.kinds?.includes('thought'))continue;const correction=Boolean(r.undoOf);const toys=Array.isArray(r.toysUsed)?r.toysUsed:[];const toyLabel=toys.length?'（使用：'+toys.map(id=>EQUIPMENT_CATALOG.find(x=>x.id===id)?.name||id).join('、')+'）':'';rows.push({id:r.eventId||'session:'+r.at,time:r.occurredAt||r.at,recordedAt:r.recordedAt||r.at,title:correction?'更正并撤销了一次记录':undone.has(r.eventId)?'身体事件（已撤销）':'身体事件',tag:correction||undone.has(r.eventId)?'已更正':'已记录',tagColor:correction?'#38bdf8':'#34d399',sourceText:(r.source||'身体系统')+' · 入账于 '+(r.recordedAt||r.at),sub:(r.thought||'')+toyLabel,toysUsed:toys,...(Array.isArray(r.toyInstances)&&r.toyInstances.length?{toyInstances:r.toyInstances}:{}),...(Array.isArray(r.useSessionIds)&&r.useSessionIds.length?{useSessionIds:r.useSessionIds}:{}),rawSession:r,isLatestSession:r.eventId===latest&&!correction})}
 for(const c of state.candidates||[])rows.push({id:'candidate:'+c.id,time:c.occurredAt||c.createdAt,recordedAt:c.createdAt,title:c.source==='simulation'?'模拟候选事件':'私聊推测事件',tag:c.status==='pending'?'待确认':c.status==='confirmed'?'已确认':'已忽略',tagColor:'#eab308',sourceText:c.source,sub:c.event?.thought||'',rawCandidate:c.status==='pending'?c:null});
 for(const n of state.notes||[])rows.push({id:'note:'+n.at+':'+n.kind,time:n.at,recordedAt:n.at,title:n.text,tag:'状态变化',tagColor:'#a78bfa',sourceText:'身体系统'});
 for(const a of state.activityLog||[])rows.push({id:'activity:'+a.id,time:a.at,recordedAt:a.at,title:a.label||a.activity,tag:a.status==='undone'?'已更正':a.status==='expired'?'已结束':a.status==='cleared'?'已恢复':'活动记录',tagColor:'#7dd3fc',sourceText:'活动 · '+a.source,sub:a.evidence+(a.endedAt?' · 结束于 '+a.endedAt:''),rawActivity:a});
 for(const x of state.shopTransactions||[]){if(forCharacter&&x.mode!=='together')continue;const modeTag=x.kind==='buy'?(x.mode==='together'?'一起逛购入':(x.mode==='solo'?'私下购入（仅主人可见）':'旧交易（私下兼容）')):'使用道具';rows.push({id:'shop:'+x.id,time:x.at,recordedAt:x.at,title:(x.kind==='buy'?'购买：':'使用：')+x.itemId,tag:modeTag,tagColor:x.mode==='together'?'#34d399':'#fbbf24',sourceText:'商店交易'+(x.mode==='solo'?' · 不暴露给角色':''),sub:x.kind==='buy'?'支出 '+x.price+' 鲸元券':'已消耗库存'});}
 for(const x of state.personality?.snapshots||[])rows.push({id:'personality:'+x.at+':'+x.version,time:x.at,recordedAt:x.at,title:'性格演化：'+x.label,tag:'人格快照',tagColor:'#c4b5fd',sourceText:'长期相处 / 主人核对',sub:x.reason});
 for(const st of state.shortStates||[])rows.push({id:'short:'+st.sourceEventId+':'+st.id,time:st.startedAt,recordedAt:st.startedAt,title:st.name,tag:'短暂状态',tagColor:'#a78bfa',sourceText:st.source,sub:'计划结束 '+st.expiresAt});
 const cfg=json(path.join(surfcoreRoot,'config.json'));const owner=String(cfg.ownerQQ||cfg.qq?.ownerQQ||'').replace(/^private:/,'');const social=json(path.join(surfcoreRoot,'state/social-v2.json'));for(const m of social.conversations?.['private:'+owner]?.recentMessages||[]){const time=new Date(Number(m.time||m.at)||0).toISOString();rows.push({id:'qq:'+String(m.messageId||m.id||m.time)+':'+Boolean(m.isSelf),time,recordedAt:time,title:m.isSelf?'角色在主人私聊中说话':'主人私聊消息',tag:'已记录',tagColor:'#7dd3fc',sourceText:'主人私聊 · '+time,sub:String(m.plain||m.text||'').slice(0,140)})}
 try{for(const name of fs.readdirSync(path.join(roomDir,'diary'))){if(!/^\d{4}-\d{2}-\d{2}\.md$/.test(name))continue;const st=fs.statSync(path.join(roomDir,'diary',name));rows.push({id:'diary:'+name,time:name.slice(0,10)+'T00:00:00+08:00',recordedAt:st.mtime.toISOString(),title:name.slice(0,10)+' 日记',tag:'日记',tagColor:'#c4b5fd',sourceText:'角色的房间 · 日期来自文件名，记录时间为文件修改时间'})}}catch{}
 const life=json(path.join(roomDir,'life.json'));
 for(const a of life.recentActivities||[]){
  const time=Number(a.at)||Date.parse(a.time);
  if(!Number.isFinite(time))continue;
  const related=rows.find(r=>r.id===a.eventId||r.id==='activity:'+a.id);
  if(related){related.roomLinked=true;related.sourceText+=' · 已关联房间记录';continue}
  const id=a.id||createHash('sha256').update(String(a.time)+'|'+a.summary).digest('hex').slice(0,24);
  rows.push({id:'room:'+id,time:new Date(time).toISOString(),recordedAt:new Date(time).toISOString(),title:a.status==='undone'?'房间事件（已撤销）':'房间活动',tag:a.status==='undone'?'已更正':'已记录',tagColor:'#7dd3fc',sourceText:'角色的房间',sub:a.summary||''});
 }
 const doors=[...new Map([...(life.ownerInteractions||[]),...roomDoorJobs(roomDir).flatMap(x=>x.job?[x.job]:[])].map(x=>[x.id,x])).values()];
 for(const d of doors){
  if(!Number.isFinite(Number(d.at)))continue;
  const related=rows.find(r=>r.id==='activity:'+d.id);
  if(related){related.roomLinked=true;related.sourceText+=' · 房间门口交互';continue}
  const receipt=state.roomReceipts?.[d.id];
  rows.push({id:'door:'+d.id,time:new Date(Number(d.at)).toISOString(),recordedAt:new Date(Number(d.at)).toISOString(),title:d.label||'主人房间交互',tag:receipt?.status==='sleep-record-only'?'休眠留存':receipt?'已记录':'待同步',tagColor:'#7dd3fc',sourceText:'主人房间交互',sub:d.text||''});
 }
 const unique=[...new Map(rows.map(r=>[r.id,r])).values()].sort((a,b)=>(Date.parse(b.time)||0)-(Date.parse(a.time)||0));return {items:unique.slice(offset,offset+limit),total:unique.length,hasMore:offset+limit<unique.length,coverage:'含房间活动和主人交互；身体账本完整；QQ为桥接保留窗口；日记日期来自文件名，不推测具体发生时刻'};
}
