import {classifyContact,ownerReplyPolicy} from './contact-policy.js'
import fs from 'node:fs'
import path from 'node:path'
import {randomUUID} from 'node:crypto'

const HOUR=3600000
const day=t=>new Date(t+8*HOUR).toISOString().slice(0,10)
const hour=t=>new Date(t+8*HOUR).getUTCHours()+new Date(t).getUTCMinutes()/60
const quiet=(t,s)=>s.quietStart!==s.quietEnd&&(s.quietStart<s.quietEnd?hour(t)>=s.quietStart&&hour(t)<s.quietEnd:hour(t)>=s.quietStart||hour(t)<s.quietEnd)
export const SCENE_LABELS={idle:'自在活动',awaiting_owner:'等待主人回应',conversation:'与主人相处中',intimate:'正在亲密',afterglow:'余韵与温存',resting:'休息中'}
export const COORDINATION_DEFAULTS={contactDailyLimit:10,activityDailyLimit:12,minContactGapMs:HOUR,quietStart:0,quietEnd:8,contactAttemptLimit:30,activityAttemptLimit:36,selectionDailyLimit:3,selectionMinGapMs:1800000}
const fresh=now=>({version:1,revision:0,settings:{...COORDINATION_DEFAULTS},scene:{kind:'idle',summary:'以当前对话为准',updatedAt:now},intents:[],contacts:[],activities:[],attempts:[],tasks:{},ownerLastMessageAt:0,active:null})
function counts(s,now){const d=day(now);return {contact:s.contacts.filter(x=>day(x.at)===d).length,activity:s.activities.filter(x=>day(x.at)===d).length,contactAttempts:s.attempts.filter(x=>x.kind==='contact'&&day(x.at)===d).length,activityAttempts:s.attempts.filter(x=>x.kind==='activity'&&x.budget!=='selection'&&day(x.at)===d).length,selectionAttempts:s.attempts.filter(x=>x.budget==='selection'&&day(x.at)===d).length}}
function fault(code,message){const e=new Error(message||code);e.code=code;return e}
const copy=x=>structuredClone(x)
function expireScene(s,now){
 if(s.scene?.kind==='afterglow'&&Number(s.scene.until)>0&&now>=Number(s.scene.until)){
  s.scene={kind:'idle',summary:'余韵自然结束，恢复日常自在相处',source:'afterglow-expired',updatedAt:now}
 }else if(s.scene?.kind==='conversation'&&now-Math.max(Number(s.ownerLastMessageAt||0),Number(s.scene.updatedAt||0))>=10*60000){
  s.scene={kind:'idle',summary:'会话自然结束，恢复日常自在相处',source:'conversation-timeout',updatedAt:now}
 }
}
const MIGRATION_KEY='freeOutreach'
// 迁移条件不能只看版本标记：另一端（旧 bridge）可能在新代码之后又写入 deferred 残留。
const hasLegacyDeferredLock=(s,now)=>{
 const scene=s?.scene||{}
 if(scene.waitMode==='deferred'||scene.deferUntil!=null)return true
 return Array.isArray(s?.penaltyPauses)&&s.penaltyPauses.some(p=>p&&p.mode==='deferred'&&(!p.until||Number(p.until)>now))
}
const needsLegacyMigration=(s,now)=>{
 const m=s?.migrations?.[MIGRATION_KEY]
 return !m||Number(m.version)<1||hasLegacyDeferredLock(s,now)
}
// 旧版把「等我/忙/稍后」写成 waitMode:'deferred' 的场景锁。这里取消准入锁，只保留邀请话题与历史。
// 幂等：migrations.freeOutreach.version=1 后不再改写 scene 或 pause 历史。
function migrateLegacyWait(s,now){
 if(!needsLegacyMigration(s,now))return false
 const scene=s.scene||{}
 const legacyScene=scene.waitMode==='deferred'||scene.deferUntil!=null
 if(!Array.isArray(s.penaltyPauses))s.penaltyPauses=[]
 // 历史 deferred 区间只截止到迁移时刻；已经结束的区间原样保留。
 for(const p of s.penaltyPauses)if(p&&p.mode==='deferred'&&(!p.until||Number(p.until)>now))p.until=now
 // 旧 scene 可能没有对应 pause 记录，而旧版 effectiveWaitingHours 会按 scene.updatedAt 扣除等待。
 // 直接删掉会让历史等待突然变成惩罚；这里以 updatedAt 为事实起点补一段截止迁移时刻的区间，只补一次。
 if(legacyScene&&Number(scene.updatedAt)>0){
  const start=Number(scene.updatedAt)
  const end=scene.deferUntil!=null&&Number(scene.deferUntil)<now?Number(scene.deferUntil):now
  const covered=end<=start||s.penaltyPauses.some(p=>p&&p.mode==='deferred'&&Number(p.at)<=start&&(!p.until||Number(p.until)>=end))
  if(!covered){
   s.penaltyPauses.push({at:start,until:end,mode:'deferred',source:'legacy-scene',migratedAt:now})
   s.penaltyPauses.sort((a,b)=>Number(a.at)-Number(b.at))
  }
 }
 if(legacyScene){
  const hasInvite=Boolean(scene.id)&&Array.isArray(s.contacts)&&s.contacts.some(x=>x.id===scene.id)
  const topic=String(scene.summary||'')
   .replace(/等待明确时间或新消息/g,'')
   .replace(/主人(?:表示|约定)稍后回应[^。；]*[。；]?/g,'')
   .trim()
  if(hasInvite){
   s.scene={kind:'awaiting_owner',id:scene.id,summary:(topic||'已表达亲近邀请')+'（旧版等待记录，只保留邀请话题；不限制主动联系）',updatedAt:Number(scene.updatedAt)||now,lastFollowupAt:Number(scene.lastFollowupAt)||0,migratedFrom:'deferred',migratedAt:now}
  }else{
   s.scene={kind:'idle',summary:(topic?'旧记录只保留话题记忆：'+topic+'；':'旧版等待记录已取消；')+'不限制主动联系',updatedAt:Number(scene.updatedAt)||now,migratedFrom:'deferred',migratedAt:now}
  }
 }
 s.migrations={...(s.migrations||{}),[MIGRATION_KEY]:{version:1,at:now}}
 return true
}
export function createCoordinator({home,character='xi',file,defaults={}}){
 if(!home&&!file)throw fault('COORDINATION_HOME_REQUIRED')
 if(!/^[a-z0-9][a-z0-9_-]{0,39}$/.test(character))throw fault('COORDINATION_CHARACTER_INVALID')
 const target=file||path.join(home,'surfcore','characters',character,'coordination','state.json'),lock=target+'.lock'
 const load=now=>{try{const s=JSON.parse(fs.readFileSync(target,'utf8'));if(s.version!==1||!Array.isArray(s.intents))throw fault('COORDINATION_STATE_INVALID');return s}catch(e){if(e.code==='ENOENT'){const s=fresh(now);s.settings={...s.settings,...defaults};return s}throw fault('COORDINATION_STATE_UNAVAILABLE','统一调度状态不可读，保留原文件并暂停自主任务')}}
 const transaction=(fn,now=Date.now())=>{
  fs.mkdirSync(path.dirname(target),{recursive:true});const token=randomUUID();let fd
  try{fd=fs.openSync(lock,'wx');fs.writeFileSync(fd,JSON.stringify({pid:process.pid,token,at:now}))}
  catch(e){
   if(e.code!=='EEXIST')throw e
   let abandoned=false,ownerText
   try{ownerText=fs.readFileSync(lock,'utf8');const owner=JSON.parse(ownerText);if(Number.isInteger(owner.pid)&&owner.pid>0){try{process.kill(owner.pid,0)}catch(error){abandoned=error.code==='ESRCH'}}}catch{}
   if(!abandoned)throw fault('COORDINATION_BUSY','统一调度正在更新，请下次重试')
   // Rename claims the dead lock atomically. Do not delete another writer's replacement.
   const tomb=lock+'.abandoned-'+token
   try{if(fs.readFileSync(lock,'utf8')!==ownerText)throw fault('COORDINATION_BUSY');fs.renameSync(lock,tomb)}catch{throw fault('COORDINATION_BUSY')}
   try{fd=fs.openSync(lock,'wx');fs.writeFileSync(fd,JSON.stringify({pid:process.pid,token,at:now}))}catch{throw fault('COORDINATION_BUSY')}finally{try{fs.unlinkSync(tomb)}catch{}}
  }
  try{
   const s=load(now)
   migrateLegacyWait(s,now)
   expireScene(s,now)
   for(const i of s.intents)if(['queued','deferred'].includes(i.status)&&i.expiresAt<=now){i.status='expired';i.reason='意图已过期，不执行旧场景'}
   // A dead process cannot keep a lease forever. Live-process jobs require an explicit receipt.
   if(s.active){let alive=true;try{process.kill(s.active.pid,0)}catch(e){if(e.code==='ESRCH')alive=false}if(!alive){const i=s.intents.find(x=>x.id===s.active.id);if(i){i.status='failed';i.reason='执行进程已退出，结果未知，不自动重发'}s.active=null}}
   const result=fn(s)
   s.revision++;s.updatedAt=now
   const tmp=target+'.tmp-'+token
   try{fs.writeFileSync(tmp,JSON.stringify(s,null,2)+'\n','utf8');fs.renameSync(tmp,target)}finally{try{fs.unlinkSync(tmp)}catch{}}
   return result
  }finally{fs.closeSync(fd);try{const owner=JSON.parse(fs.readFileSync(lock,'utf8'));if(owner.token===token)fs.unlinkSync(lock)}catch{}}
 }
 const settleLegacy=now=>{
 let s=load(now)
 if(!needsLegacyMigration(s,now))return s
 try{
  transaction(m=>{migrateLegacyWait(m,now)},now)
 }catch(error){
  // 竞争或写失败都不能在内存里伪迁移：重读确认另一端是否已完成；否则把错误交给调用方。
  let retry
  try{retry=load(now)}catch{throw error}
  if(!needsLegacyMigration(retry,now))return retry
  throw error
 }
 return load(now)
}
function reason(s,i,now,manual=false){
  const c=counts(s,now),settings=s.settings,scene=s.scene.kind
  if(s.active && s.active.id!==i.id)return '另一个自主回合正在执行'
  if(['sent','done','failed','expired'].includes(i.status))return '已完成或已终止，不能重复执行'
  if(i.expiresAt<=now)return '意图已过期'
  if((i.tries||0)>=3)return '此任务已达到重试上限'
  if(i.kind==='diary')return s.tasks['diary:'+i.date]?'这一天的日记已完成':''
  if(!manual && s.ownerLastMessageAt && now-s.ownerLastMessageAt<10*60000)return '正在与主人聊天，请接续当前会话'
  if(i.kind==='contact'){
   if(!manual && quiet(now,settings))return '安静时段'
   if(c.contact>=settings.contactDailyLimit)return '今日统一联系额度已用完'
   if(c.contactAttempts>=settings.contactAttemptLimit)return '今日联系尝试已达上限'
   const last=s.contacts.at(-1)?.at||0
   if(!manual && last && now-last<settings.minContactGapMs)return '统一联系冷却中'
   if(s.contactHold)return '主人要求暂停主动联系，等待新消息'
   if((i.topic==='intimacy'||i.topic==='followup')&&now<(s.invitationDeclinedUntil||0))return '主人已拒绝本次邀请，今日暂停同类主动邀请'
   if(['intimate','afterglow'].includes(scene))return '当前场景尚未结束，请延续现有相处'
  }else{
   if(!manual && quiet(now,settings))return '休眠时段暂停自主活动'
   if(i.budget==='selection'){
    const max=Number(settings.selectionDailyLimit??3),gap=Number(settings.selectionMinGapMs??1800000)
    if(c.selectionAttempts>=max)return '今日独立选择唤醒预算已用完，等待搭已有房间回合处理'
    const lastChoice=s.attempts.filter(x=>x.budget==='selection').at(-1)?.at||0
    if(lastChoice&&now-lastChoice<gap)return '独立选择唤醒短暂退避中'
   }else{
    if(c.activity>=settings.activityDailyLimit)return '今日统一房间活动额度已用完'
    if(c.activityAttempts>=settings.activityAttemptLimit)return '今日活动尝试已达上限'
   }
   if(['conversation','intimate'].includes(scene))return '当前相处场景未结束，房间活动暂缓'
   if(scene==='afterglow' && !['rest','aftercare','diary'].includes(i.activity))return '余韵中只接续温存或休息'
  }
  return ''
 }
 return {
  file:target,
  recover(now=Date.now()){return transaction(s=>{s.recovery={checkedAt:now,expired:s.intents.filter(i=>i.status==='expired').length,active:s.active?{kind:s.active.kind,startedAt:s.active.startedAt}:null};return copy(s.recovery)},now)},
  view(now=Date.now()){
   const s=settleLegacy(now)
   expireScene(s,now)
   const c=counts(s,now)
   return {...copy(s),counts:c,scene:{...copy(s.scene),label:SCENE_LABELS[s.scene.kind]},pending:s.intents.filter(i=>['queued','deferred','running'].includes(i.status)&&i.expiresAt>now).map(i=>({...copy(i),blockedBy:reason(s,i,now)}))}
  },
  configure(patch,now=Date.now()){
   return transaction(s=>{for(const [k,lo,hi] of [['contactDailyLimit',0,50],['activityDailyLimit',0,30],['minContactGapMs',60000,24*HOUR],['quietStart',0,23],['quietEnd',0,23],['activityAttemptLimit',12,120],['selectionDailyLimit',0,12],['selectionMinGapMs',60000,24*HOUR]])if(k in patch){const n=Number(patch[k]);if(!Number.isFinite(n)||n<lo||n>hi)throw fault('COORDINATION_CONFIG_INVALID','统一额度设置无效');s.settings[k]=n}return copy(s.settings)},now)
  },
  submit(input,now=Date.now()){
   return transaction(s=>{
    if(!['contact','activity','diary'].includes(input.kind))throw fault('COORDINATION_KIND_INVALID')
    if(input.kind==='diary'&&!/^\d{4}-\d{2}-\d{2}$/.test(input.date||''))throw fault('COORDINATION_DIARY_DATE_INVALID')
    const id=String(input.id||randomUUID()),old=s.intents.find(i=>i.id===id)
    if(old)return copy(old)
    const budget=input.kind==='activity'&&input.source==='room'&&input.topic==='selfplay-choice'&&input.budget==='selection'?'selection':'daily'
    const similar=s.intents.find(i=>i.source===input.source&&i.kind===input.kind&&i.topic===(input.topic||'')&&(i.budget||'daily')===budget&&(budget!=='selection'||i.opportunityId===String(input.opportunityId||''))&&(input.kind!=='diary'||i.date===input.date)&&(input.kind!=='activity'||i.activity===(input.activity||''))&&['queued','deferred','running'].includes(i.status)&&i.expiresAt>now)
    if(similar)return copy(similar)
    const i={id,source:String(input.source||'surfcore'),kind:input.kind,topic:String(input.topic||'').slice(0,80),activity:input.activity||'',budget,opportunityId:String(input.opportunityId||'').slice(0,160),date:input.date||'',summary:String(input.summary||'').slice(0,500),createdAt:now,expiresAt:now+Math.min(24*HOUR,Math.max(60000,Number(input.ttlMs)||30*60000)),status:'queued',tries:0}
    s.intents.push(i);return copy(i)
   },now)
  },
  claim(id,{sessionId='',baselineSeq=-1,manual=false}={},now=Date.now()){
   return transaction(s=>{const i=s.intents.find(i=>i.id===id);if(!i)return {ok:false,reason:'意图不存在'};if(i.status==='running')return {ok:false,reason:'该意图已在执行'};const blocked=reason(s,i,now,manual);if(blocked){if(!['done','sent','expired'].includes(i.status))i.status='deferred';i.reason=blocked;return {ok:false,reason:blocked}}
    i.status='running';i.tries++;i.reason='';s.active={id,kind:i.kind,sessionId,baselineSeq,startedAt:now,pid:process.pid,interrupted:false};s.attempts.push({id,at:now,kind:i.kind,budget:i.budget||'daily'});return {ok:true,intent:copy(i),lease:copy(s.active)}},now)
  },
  bind(id,sessionId,now=Date.now()){return transaction(s=>{if(s.active?.id===id)s.active.sessionId=sessionId},now)},
  contactDecision({source='body',topic='intimacy'}={},now=Date.now()){
   const s=settleLegacy(now),blocked=reason(s,{id:'preview',source,topic,kind:'contact',status:'queued',expiresAt:now+60000},now)
   return {eligible:!blocked,reason:blocked}
  },
  ownerMessage(at=Date.now(),{text=''}={}){return transaction(s=>{
   if(at<s.ownerLastMessageAt)return
   s.ownerLastMessageAt=at;if(s.active?.kind==='contact')s.active.interrupted=true
   const policy=ownerReplyPolicy(text,at)
   if(policy.mode==='unknown')return
   // 新消息结束此前未定时长的暂停；declined 的当日暂停保留到当日结束。
   s.penaltyPauses=(s.penaltyPauses||[]).map(p=>p.mode!=='declined'&&(!p.until||p.until>at)?{...p,until:at}:p)
   const dayEnd=Date.parse(day(at)+'T00:00:00+08:00')+24*HOUR
   if(policy.mode==='stop'||policy.mode==='declined')s.penaltyPauses.push({at,until:policy.mode==='declined'?dayEnd:null,mode:policy.mode})
   s.penaltyPauses=s.penaltyPauses.slice(-256)
   s.contactHold=policy.mode==='stop'?{at,reason:policy.reason}:null
   if(policy.mode==='declined')s.invitationDeclinedUntil=dayEnd
   if(s.scene.kind==='awaiting_owner'||policy.mode==='stop'||policy.mode==='declined'){
    const topic=s.scene.kind==='awaiting_owner'&&s.scene.summary?`上一段话题：${s.scene.summary}。`:''
    s.scene={kind:'conversation',summary:topic+policy.reason,updatedAt:at}
   }
  },at)},
  sent(id,now=Date.now(),{texts=[]}={}){
   return transaction(s=>{
    const i=s.intents.find(i=>i.id===id);if(!i||i.kind!=='contact')return {ok:false}
    let receipt=s.contacts.find(x=>x.id===id)
    if(s.active?.id===id&&s.active.interrupted){if(!receipt)i.status='done';return {ok:true,ordinaryReply:true}}
    const duplicate=!!receipt
    if(!receipt){receipt={id,at:now,source:i.source};s.contacts.push(receipt);i.status='sent';i.sentAt=now}
    i.actualTexts=[...new Set([...(i.actualTexts||[]),...texts.map(String)])].slice(-12).map(x=>x.slice(0,1000))
    const actual=classifyContact(i.actualTexts);receipt.actualTopic=actual.topic;receipt.evidence=actual.evidence
    if(actual.topic==='invitation'){
     receipt.invitationAt=receipt.invitationAt||now
     if(s.ownerLastMessageAt<=receipt.at&&(!duplicate||texts.length)&&!['intimate','afterglow'].includes(s.scene.kind))s.scene={kind:'awaiting_owner',id,summary:'已表达亲近邀请，等待回应；这是话题记忆，不限制后续主动联系，不认定亲密已经发生',updatedAt:now,lastFollowupAt:now}
    }else if(s.scene.kind==='awaiting_owner'&&(!duplicate||texts.length))s.scene.lastFollowupAt=now
    return {ok:true,duplicate,actualTopic:actual.topic}
   },now)
  },
  reconcileWaiting({id,texts=[]}={},now=Date.now()){
   return transaction(s=>{
    if(s.scene.kind!=='awaiting_owner'||s.scene.id!==id||s.scene.waitMode)return {ok:false}
    const receipt=s.contacts.find(x=>x.id===id);if(!receipt||receipt.actualTopic)return {ok:false}
    const actual=classifyContact(texts);if(actual.topic!=='sharing')return {ok:false}
    receipt.actualTopic='sharing';receipt.evidence=actual.evidence
    s.scene={kind:'idle',summary:'已核对实际发送内容为普通分享，修正旧版误标的亲密等待',updatedAt:now}
    return {ok:true,corrected:true}
   },now)
  },
  finish(id,{success=false,reason:why='',activityDone=false}={},now=Date.now()){
   return transaction(s=>{const i=s.intents.find(i=>i.id===id);if(!i)return {ok:false};if(i.status!=='sent')i.status=success?'done':i.tries>=3?'failed':'deferred';i.reason=why;if(success&&i.kind==='activity'&&activityDone&&i.budget!=='selection'&&!s.activities.some(x=>x.id===id))s.activities.push({id,at:now,source:i.source});/* 日记以实际保存回执为准。 */if(s.active?.id===id)s.active=null;return {ok:true}},now)
  },
  transition(kind,{evidence,source='owner',eventId,until}={},now=Date.now()){
   if(!SCENE_LABELS[kind]||!String(evidence||'').trim())throw fault('SCENE_EVIDENCE_REQUIRED','场景改变需要明确的当前对话或工具依据')
   return transaction(s=>{if(eventId && s.scene.eventId===eventId)return {ok:true,duplicate:true};s.scene={kind,summary:String(evidence).slice(0,300),source,eventId:eventId||null,until:until||null,updatedAt:now};return {ok:true,scene:copy(s.scene)}},now)
  },
  recordTask(date,now=Date.now()){return transaction(s=>{s.tasks['diary:'+date]={at:now}},now)},
  context(now=Date.now()){
   const s=settleLegacy(now)
   const intimateHint=['intimate','afterglow'].includes(s.scene.kind)?' 若本段亲密已发生高潮、射精/内射或刚告一段落，且尚未调用 body_record 入账，请先调用 body_record 记录 kinds、positions 与 ejaculations（避免只聊不记或重复记账）。':''
   return `【共享当前场景】${SCENE_LABELS[s.scene.kind]}：${s.scene.summary}。这是三套系统共同的同一段相处，意图不是已发生事实。等待回应时保留原话题作为记忆，联系冷却后可以自然决定是否跟进；主人说忙、稍后、给出未来计划或暂时没回，只作为理解对话的依据，不是程序禁止主动联系。明确要求停止联系或明确拒绝本次邀请时才尊重限制；亲密中不切去分享或房间新活动；余韵后可自然衔接休息。今日联系额度、安静时段和统一发送冷却仍由程序执行。场景变更应有当前对话/工具依据，必要时先向主人表达过渡。主人明确接受、结束、拒绝邀请或转换活动时，用 body_scene_transition 更新共享场景；缺少依据就保持当前状态，不自行认定邀请已被接受。${intimateHint}`
  }
 }
}
