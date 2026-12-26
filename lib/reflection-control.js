import {createHash} from 'node:crypto'
const MIN=60000,HOUR=60*MIN,iso=t=>new Date(t).toISOString(),hash=v=>createHash('sha256').update(String(v)).digest('hex').slice(0,20)
export const REFLECTION_POLICY={newMessages:15,cooldownMs:90*MIN,runMs:10*MIN,maxActions:4,maxDetailReads:3,corePerDay:1}
export const reflectionDay=now=>new Date(now+8*HOUR).toISOString().slice(0,10)
const stamp=v=>typeof v==='number'?v:Date.parse(v||'')
const sessionKey=context=>String(context?.agent?.session?.id||context?.agent?.session?.header?.agentPreset||'unknown')
const key=e=>String(e.originalMessageId||e.id||hash([e.at,e.text].join('|')))
const important=e=>e.role==='owner'&&/记错|没(?:有)?发生|不是这样|纠正|撤销|不要再|别再|吵架|我(?:很|有点|真的)?生气|让我(?:很)?(?:难过|不舒服)|约定|说好了|答应我|承诺/.test(e.text||'')
const label={initial:'首次有依据的反思',batch:'累计新消息且冷却结束',important:'主人明确纠正、冲突或重要约定',prolonged_silence:'持续多日失联后的独处内省',continuation:'同一次反思的后续步骤',cooldown:'尚在90分钟冷却内',insufficient:'新主人消息不足15条',no_new:'没有新的主人经历',clock:'系统时间早于上次反思',daily_core:'今日已经整合过核心人设',run_limit:'本次反思已达到4个步骤',paused:'主人已暂停成长'}
export function reflectionState(state){
 const old=state.growthReflection||{}
 return {...old,version:1,records:Array.isArray(old.records)?old.records:[],days:old.days||{},usageKeys:Array.isArray(old.usageKeys)?old.usageKeys:[],importantKeys:Array.isArray(old.importantKeys)?old.importantKeys:[]}
}
function liveMessages(external,now){return [...new Map(external.filter(e=>e.role==='owner'&&e.scope==='owner'&&!e.revoked&&Number.isFinite(stamp(e.at))&&stamp(e.at)<=now).map(e=>[key(e),e])).values()]}
// Only actual user/model messages from a trusted private native session count.
// Alarm prompts, tool contexts and public sessions never become owner feedback.
export function nativeGrowthMessages(context,{ownerScope=false,now=Date.now()}={}){
 const session=context?.agent?.session;if(!ownerScope||typeof session.snapshotEvents!=='function')return[]
 try{return session.snapshotEvents(Math.max(0,Number(session.seq||0)-512)).flatMap(event=>{
  const message=event.type==='user/message'?event.data:event.type==='assistant/message'?event.data?.message:null
  const role=event.type==='user/message'&&message?.source?.kind==='user'?'owner':event.type==='assistant/message'&&message?.source?.kind==='model'?'assistant':null
  const at=stamp(event.time);if(!role||!message?.id||!Number.isFinite(at)||at>now)return[]
  const text=(message.content||[]).filter(b=>b.type==='text').map(b=>b.text||'').join('\n').trim();if(!text)return[]
  const originalMessageId=String(message.id)
  return[{id:'host-'+role+':'+hash(session.id+':'+originalMessageId),originalMessageId,sourceSessionId:session.id,kind:'host-message',role,scope:'owner',at:iso(at),text:text.slice(0,1200)}]
 })}catch{return[]}
}
export function coreSynthesisToday(state,now=Date.now()){
 const cp=state.selfGrowth?.corePersona||{},times=[cp.lastSynthesisAt,cp.active?.createdAt,...(cp.history||[]).map(x=>x.createdAt)].filter(Boolean)
 return times.some(t=>Number.isFinite(stamp(t))&&reflectionDay(stamp(t))===reflectionDay(now))
}
export function reflectionDecision(state,{external=[],context,now=Date.now(),action='propose',sourceIds=[]}={}){
 const r=reflectionState(state),messages=liveMessages([...external,...(r.nativeMessages||[])],now),last=stamp(r.lastRunAt),watermark=stamp(r.watermarkAt||r.lastRunAt),newMessages=messages.filter(e=>(!Number.isFinite(watermark)||stamp(e.at)>=watermark-1000)&&!(r.seenKeys||[]).includes(key(e)))
 const importantMessages=newMessages.filter(e=>important(e)&&!r.importantKeys.includes(key(e))&&stamp(e.at)>=now-24*HOUR&&(!sourceIds.length||sourceIds.includes(e.id)))
 let reason='no_new',allowed=false
 if(state.selfGrowth?.paused)reason='paused'
 else if(action==='synthesize'&&coreSynthesisToday(state,now))reason='daily_core'
 else if(Number.isFinite(last)&&now<last)reason='clock'
 else if(importantMessages.length){reason='important';allowed=true}
 else if(r.run&&r.run.session===sessionKey(context)&&now>=stamp(r.run.at)&&now-stamp(r.run.at)<REFLECTION_POLICY.runMs){reason=r.run.actions<REFLECTION_POLICY.maxActions?'continuation':'run_limit';allowed=reason==='continuation';if(allowed&&action==='propose'&&sourceIds.length&&sourceIds.every(id=>(r.run.sourceIds||[]).includes(id))){reason='no_new';allowed=false}}
 else if(!Number.isFinite(last)&&(messages.length||sourceIds.length)){reason='initial';allowed=true}
 else if(Number.isFinite(last)&&now-last<REFLECTION_POLICY.cooldownMs)reason='cooldown'
 else if(newMessages.length>=REFLECTION_POLICY.newMessages){reason='batch';allowed=true}
 else if(state.publicSolitudeEvolution!==false&&(()=>{const lc=stamp(state.lastOwnerContactAt);return Number.isFinite(lc)&&now-lc>=48*HOUR&&(!Number.isFinite(last)||now-last>=24*HOUR)})()){reason='prolonged_silence';allowed=true}
 else reason=newMessages.length?'insufficient':'no_new'
 return {allowed,reason,reasonText:label[reason],newMessages:newMessages.length,requiredMessages:REFLECTION_POLICY.newMessages,earliestRoutineAt:Number.isFinite(last)?iso(last+REFLECTION_POLICY.cooldownMs):null,importantKeys:importantMessages.map(key),policy:REFLECTION_POLICY}
}
// Exact accounting for the model step that issued this tool. Never estimate tokens from characters.
export function captureReflectionUsage(context){
 try{
  const session=context?.agent?.session,callId=context?.callId;if(!session?.snapshotEvents||!callId)return null
  const events=session.snapshotEvents(Math.max(0,Number(session.seq||0)-128))
  const event=[...events].reverse().find(e=>e.type==='assistant/message'&&(e.data?.message?.content||[]).some(b=>b.type==='tool-call'&&b.id===callId&&/^(?:mcp__snowluma__)?body_growth_(context|review)$/.test(b.name)))
  const u=event?.data?.usage;if(!u||!Number.isFinite(u.inputTokens)||!Number.isFinite(u.outputTokens))return null
  if(u.inputTokens<0||u.outputTokens<0)return null
  return {key:session.id+':'+event.seq,inputTokens:u.inputTokens,outputTokens:u.outputTokens,cacheReadTokens:Number.isFinite(u.cacheReadTokens)?u.cacheReadTokens:null,scope:'associated-model-step'}
 }catch{return null}
}
function accounting(r,context,now){
 const day=reflectionDay(now),d=r.days[day]||{toolCalls:0,runs:0,inputTokens:0,outputTokens:0,reportedSteps:0,unreportedCalls:0};r.days[day]=d;d.toolCalls++
 const usage=captureReflectionUsage(context)
 if(!usage)d.unreportedCalls++
 else if(!r.usageKeys.includes(usage.key)){r.usageKeys.push(usage.key);r.usageKeys=r.usageKeys.slice(-1000);d.inputTokens+=usage.inputTokens;d.outputTokens+=usage.outputTokens;d.reportedSteps++}
 for(const date of Object.keys(r.days).sort().slice(0,-14))delete r.days[date]
 return usage
}
function push(r,event){r.records.unshift(event);r.records=r.records.slice(0,100)}
export function reserveReflection(state,args,{external=[],context,now=Date.now()}={}){
 const next=structuredClone(state),r=reflectionState(next),decision=reflectionDecision(next,{external,context,now,action:args.action,sourceIds:args.sourceIds||[]});next.growthReflection=r
 const usage=accounting(r,context,now),eventId=hash([now,args.requestId,r.records.length].join('|'))
 if(!decision.allowed){push(r,{id:eventId,at:iso(now),kind:'blocked',action:args.action,reason:decision.reasonText,newMessages:decision.newMessages,usage,requestId:args.requestId});return {state:next,decision,eventId}}
 const continuation=decision.reason==='continuation',runGapMs=r.lastRunAt?Math.max(0,now-stamp(r.lastRunAt)):null
 if(!continuation){r.run={id:eventId,at:iso(now),session:sessionKey(context),actions:0,detailReads:0,sourceIds:[]};r.days[reflectionDay(now)].runs++;r.lastRunAt=iso(now)}
 r.run.actions++;r.run.sourceIds=[...new Set([...r.run.sourceIds,...(args.sourceIds||[])])];r.watermarkAt=iso(now);r.seenKeys=[...new Set([...(r.seenKeys||[]),...liveMessages(external,now).map(key)])].slice(-512);r.importantKeys=[...new Set([...r.importantKeys,...decision.importantKeys])].slice(-256)
 push(r,{id:eventId,runId:r.run.id,at:iso(now),kind:'started',action:args.action,reason:decision.reasonText,newMessages:decision.newMessages,usage,runGapMs:continuation?null:runGapMs,requestId:args.requestId})
 return {state:next,decision,eventId}
}
export function completeReflection(state,eventId,{now=Date.now(),error,resultId,outputChars=0}={}){
 const next=structuredClone(state),r=reflectionState(next);next.growthReflection=r
 const event=r.records.find(x=>x.id===eventId);if(!event)return next
 event.kind=error?'failed':'completed';event.finishedAt=iso(now);event.durationMs=Math.max(0,now-stamp(event.at));event.outputChars=outputChars;if(error)event.error=String(error.code||error.message||error).slice(0,180)
 if(resultId)event.resultId=resultId
 if(!error){r.lastCompletedAt=iso(now);if(['consolidate','synthesize'].includes(event.action)){event.sedimentGapMs=r.lastSedimentAt?Math.max(0,now-stamp(r.lastSedimentAt)):null;r.lastSedimentAt=iso(now);r.lastSedimentAction=event.action;r.lastSedimentGapMs=event.sedimentGapMs}}
 return next
}
export function recordReflectionRead(state,{context,now=Date.now(),detailed=false,outputChars=0,nativeMessages=[]}={}){
 const next=structuredClone(state),r=reflectionState(next);next.growthReflection=r;const usage=accounting(r,context,now)
 if(nativeMessages.length)r.nativeMessages=liveMessages([...(r.nativeMessages||[]),...nativeMessages.filter(e=>e.kind==='host-message')],now).slice(-100)
 if(detailed&&r.run&&now-stamp(r.run.at)<REFLECTION_POLICY.runMs)r.run.detailReads=(r.run.detailReads||0)+1
 push(r,{id:hash([now,context?.callId||'',r.records.length,'read'].join('|')),at:iso(now),kind:'context',reason:detailed?'按引用读取原文':'读取反思摘要与触发状态',outputChars,usage});return next
}
export function reflectionView(state,{external=[],now=Date.now(),context}={}){
 const r=reflectionState(state),decision=reflectionDecision(state,{external,context,now}),day=r.days[reflectionDay(now)]||{toolCalls:0,runs:0,reportedSteps:0,unreportedCalls:0},timeline=state.selfGrowth?.timeline||[]
 const oldSediments=timeline.filter(t=>['consolidate','synthesize'].includes(t.kind)).sort((a,b)=>stamp(b.at)-stamp(a.at)),lastSedimentAt=r.lastSedimentAt||oldSediments[0]?.at||null
 return {policy:REFLECTION_POLICY,decision,lastRunAt:r.lastRunAt||null,lastCompletedAt:r.lastCompletedAt||null,lastSedimentAt,lastSedimentGapMs:r.lastSedimentAt?(r.lastSedimentGapMs??null):oldSediments.length>=2?stamp(oldSediments[0].at)-stamp(oldSediments[1].at):null,today:{...day,inputTokens:day.reportedSteps?day.inputTokens:null,outputTokens:day.reportedSteps?day.outputTokens:null},records:r.records.slice(0,30),coreIntegratedToday:coreSynthesisToday(state,now),usageNotice:'用量来自发起成长工具的模型步骤，可能包含同一步的聊天；未提供用量时显示未知，不按字数估算。'}
}
export function reflectionPrompt(state,{external=[],now=Date.now(),context}={}){
 const d=reflectionDecision(state,{external,now,context})
 return `【反思节流】${d.allowed?'当前可回顾：':'当前暂缓：'}${d.reasonText}。普通反思须累计15条新主人消息且间隔90分钟；明确纠正、冲突或重要约定可提前处理，来源仍须核验。一次反思窗口10分钟、最多4个写入步骤；默认先读摘要，再按引用取原文。核心人设每天最多整合一次；主人纠错、撤销与暂停立即生效，不等待冷却。没有新经历不反思，不额外定时唤醒模型。`
}
export function compactGrowthView(view,id){
 const entries=(view.entries||[]).filter(e=>!id||e.id===id).slice(0,id?1:6).map(e=>({id:e.id,title:e.title,stage:e.stage,injected:e.injected,understanding:String(e.understanding||'').slice(0,220),behavior:String(e.behavior||'').slice(0,160),sources:(e.sources||[]).slice(0,3).map(s=>({id:s.id,ref:s.ref,at:s.at,role:s.role,text:String(s.text||'').slice(0,120)}))}))
 return {mode:view.mode,paused:view.paused,activeUiTheme:view.activeUiTheme,formation:view.formation?{kind:view.formation.kind,stage:view.formation.stage,confirmations:view.formation.confirmations,required:view.formation.required,stableKind:view.formation.stableKind,reason:view.formation.reason,lastConfirmedAt:view.formation.lastConfirmedAt}:null,counts:view.counts,entries,corePersona:{version:view.corePersona?.version||0,injected:view.corePersona?.injected||false,active:view.corePersona?.active?{version:view.corePersona.active.version,stageTitle:view.corePersona.active.stageTitle,personalityAssessment:view.corePersona.active.personalityAssessment||null,summary:view.corePersona.active.summary}:null}}
}
export function reflectionEvidence(records,{detailed=false}={}){return records.slice(-1*(detailed?4:12)).map(e=>({id:e.id,ref:e.ref,kind:e.kind,at:e.at,role:e.role,text:String(e.text||'').slice(0,detailed?1200:120),excerpt:!detailed&&String(e.text||'').length>120}))}
