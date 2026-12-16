import fs from 'node:fs'
import path from 'node:path'
import {readSessions} from './store.js'
const read=(f,d)=>{try{return JSON.parse(fs.readFileSync(f,'utf8'))}catch(e){if(e.code==='ENOENT')return d;throw e}}
export function linkageStatus({state,F,roomDir,coordinator,diagnostics={},now=Date.now()}){
 const ledger=readSessions(F.sessions,2000),undone=new Set(ledger.filter(r=>r.undoOf).map(r=>r.undoOf));const latest=ledger.find(r=>r.before&&!undone.has(r.eventId))
 let room={},roomError='';try{room=read(path.join(roomDir,'life.json'),{})}catch{roomError='房间状态文件不可读，请检查文件后刷新'}
 let coordination=null,coordinationError='';try{coordination=coordinator.view(now)}catch(e){coordinationError=e.message}
 const pending=state.memoryOutbox||[],scenePending=state.sceneOutbox||[],corrections=Object.values(state.eventCorrections||{})
 const deliveryReceipts=state.memoryDeliveryReceipts||[],deliveredIds=new Set(deliveryReceipts.map(x=>x.eventId));
 let memoryInboxPending=0,inboxCoverage='完整收件箱',memoryIngestionError='';try{const dir=path.join(path.dirname(F.state),'..','memory'),card=read(path.join(dir,'memory-card.json'),{}),seen=new Set(card.meta?.inboxSeen||[]),ids=new Set((card.records||[]).map(r=>r.sourceId));const file=path.join(dir,'memory-inbox.jsonl');if(fs.existsSync(file)){const stat=fs.statSync(file),len=Math.min(stat.size,512*1024),buf=Buffer.alloc(len),fd=fs.openSync(file,'r');try{fs.readSync(fd,buf,0,len,stat.size-len)}finally{fs.closeSync(fd)}let text=buf.toString('utf8');if(stat.size>len){text=text.slice(text.indexOf('\n')+1);inboxCoverage='最近512KiB收件箱窗口'}for(const line of text.split(/\r?\n/)){try{const item=JSON.parse(line);if(item.source==='xi-body'&&item.id&&!deliveredIds.has(item.eventId||item.id)&&!seen.has('xi-body:'+item.id)&&!ids.has(item.eventId||item.sourceId||item.id))memoryInboxPending++}catch{}}}}catch{memoryIngestionError='记忆收件箱或记忆卡不可读，请检查后重试'}
 return {revision:'followup-20261124',ok:!roomError&&!coordinationError&&!memoryIngestionError,asOf:new Date(now).toISOString(),scene:coordination?.scene||null,counts:coordination?.counts||null,settings:coordination?.settings||null,
  latestEvent:latest?{id:latest.eventId,occurredAt:latest.occurredAt,source:latest.source,kinds:latest.kinds}:null,
  synchronization:{memoryPending:pending.length,memoryInboxPending,memoryDelivered:deliveryReceipts.length,lastMemoryDelivery:deliveryReceipts.at(-1)||null,inboxCoverage,memoryIngestionError,scenePending:scenePending.length,oldestMemoryAt:pending[0]?.payload?.at||null,memoryError:diagnostics.memorySync&&diagnostics.memorySync!=='ok'?diagnostics.memorySync:null,roomError,coordinationError},
  wake:{state:diagnostics.scheduler||'idle',reason:diagnostics.lastSkipReason||null,active:coordination?.active?{kind:coordination.active.kind,startedAt:coordination.active.startedAt}:null,pending:(coordination?.pending||[]).map(x=>({id:x.id,source:x.source,kind:x.kind,reason:x.blockedBy||x.reason||'等待执行'}))},
  diaries:{lastWritten:room.lastDiaryDate||null,recovery:room.diaryRecovery||{entries:[]}},recovery:{coordination:coordination?.recovery||null,lastExpiredAlarm:room.lastExpiredAlarm||null},corrections:corrections.map(x=>({eventId:x.eventId,correctionId:x.correctionId,at:x.at})),
  hint:roomError||coordinationError||memoryIngestionError?'修复状态文件读取问题后刷新；不要清空历史。':pending.length?'记忆待办会自动重试，也可点击重试同步；不会唤醒模型或发送QQ。':memoryInboxPending?'记录已提交收件箱，等待记忆整理器处理。':'当前没有待写记忆。'}
}
