import {hints} from './agreements.mjs'
import {eligibleViews,linkChoice,choiceHistory} from './life-choice.mjs'
import {roomChoice,recordChoice} from './room-choice.js'
import {sceneBoundary,relationshipText} from './relationship.js'
import {selectContextRecords,fitRoomContext,contextBytes} from './context-budget.js';
import fs from 'node:fs';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import {isSleeping} from './temporal.js';
import {stamp,roomDay as day,diaryDue,quietAt,nextActivityAt,dailyEntry,dailyRun,collectRoomSources,sourceVersion,unsupportedOwnerClaim,fallbackDailyText} from './room-autonomy.js';
const iso=time=>new Date(time).toISOString();
const hash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const text=(value,max)=>{if(typeof value!=='string'||!value.trim()||value.length>max)throw Error('ROOM_TEXT_INVALID');return value.trim()};

export function createPublicRoomRuntime({home,character,settings,readBody,commitActivity,readSources,writeOwnerNote,getModel,identity,readPersona=()=>'',readFacts=()=>[],readMemories=()=>[],readGrowth=()=>null,readAgreements=()=>null,readViews=()=>null,readPersonalityEvents=()=>null,onComplete=()=>{},now=()=>Date.now(),modelCall,store,gate,checkedDecision,capabilities,activities}){
 let active=null,activeTask=null,closed=false,ticking=false;
 const budgetFile=path.join(home,'body-public',character,'room-budget.json');
 function budget(){
  if(!fs.existsSync(budgetFile))return {version:1,character,attempts:[]};
  const value=JSON.parse(fs.readFileSync(budgetFile,'utf8'));
  if(value.version!==1||value.character!==character||!Array.isArray(value.attempts)||value.attempts.length>10000||value.attempts.some(r=>!r||typeof r.id!=='string'||!Number.isFinite(stamp(r.at))))throw Error('ROOM_BUDGET_UNAVAILABLE');
  return value;
 }
 function accounted(room){const ledger=budget(),runs=new Map(room.runs.map(r=>[r.id,r]));for(const r of ledger.attempts)runs.set(r.id,{...runs.get(r.id),...r});return {...room,sourceSeen:{...room.sourceSeen,...ledger.sourceSeen},runs:[...runs.values()].sort((a,b)=>stamp(a.at)-stamp(b.at))}}
 function reserve(run){
  const value=budget();if(value.attempts.some(r=>r.id===run.id))throw Error('ROOM_REQUEST_ALREADY_CONSUMED');if(value.attempts.length>=10000)throw Error('ROOM_BUDGET_CAPACITY');
  value.sourceSeen=Object.fromEntries(Object.entries({...value.sourceSeen,...run.sourceVersions}).slice(-2000));
  value.attempts.push({id:run.id,at:run.at,provider:run.provider,model:run.model,kind:run.kind,date:run.date,purpose:run.purpose});
  fs.mkdirSync(path.dirname(budgetFile),{recursive:true});const temp=budgetFile+'.tmp-'+randomUUID();try{fs.writeFileSync(temp,JSON.stringify(value,null,2));fs.renameSync(temp,budgetFile)}finally{if(fs.existsSync(temp))fs.unlinkSync(temp)}
 }
 function sourcesFor(date,room=store.read(),historical=false){
  return collectRoomSources({room:accounted(room),body:readBody(),date,time:now(),identity:identity(),readOnly:historical,memories:historical?[]:readMemories(),sources:readSources(date),facts:readFacts(date)});
 }
 function capacity(room){if(room.runs.length>=2000||room.diaries.length>=2000)throw Error('ROOM_CAPACITY_REACHED：请先导出存档并管理生活历史')}
 function recover(){
  const room=store.read(),body=readBody();let changed=false;
  for(const run of room.runs){
   if(!['running','staged'].includes(run.status))continue;
   const record=body.publicLife?.records?.find(r=>r.bodyEventId==='local-life:room-'+run.id);
   if(record){run.status='completed';run.activityReceipt=record.bodyEventId;run.recoveredBodyOnly=true}else{run.status='interrupted';run.error='服务重启，未执行旧活动'}
   run.finishedAt=iso(now());delete run.decision;changed=true;
  }
  if(changed)store.write(room);
 }
 recover();
 function diaryStatus(room,config,time){
  const date=day(time),entry=dailyEntry(room,date),dueAt=diaryDue(date,config.diaryHour),used=accounted(room).runs.some(r=>dailyRun(r,config)&&(r.date||day(stamp(r.at)))===date);
  return {enabled:config.enabled&&config.diaryEnabled!==false&&config.autoEnabled,date,dueAt:iso(dueAt),nextAt:iso(entry?dueAt+86400000:dueAt),status:entry?entry.retracted?'retracted':entry.mode==='evidence-fallback'?'evidence-fallback':'saved':used?'attempted':time>=dueAt?'due':'scheduled',mode:entry?.mode||null,id:entry?.id||null,reserved:config.enabled&&config.autoEnabled&&config.diaryEnabled!==false&&!entry&&!used?1:0,reason:entry?.fallbackReason||null};
 }
 function status(){
  const room=store.read(),config=settings.read().room,body=readBody(),time=now(),rows=accounted(room),current=rows.runs.filter(r=>day(stamp(r.at))===day(time)),completed=room.runs.filter(r=>r.status==='completed'),last=completed.at(-1),recent=completed.filter(r=>r.provider===config.provider&&r.model===config.model&&time-stamp(r.at)>=0&&time-stamp(r.at)<7*86400000),dailyDiary=diaryStatus(room,config,time);
  return {version:1,autonomyVersion:2,character,capabilities,config,identity:identity(),gate:gate(rows,config,body,time),automaticGate:gate(rows,config,body,time,{automatic:true}),busy:Boolean(active),usedToday:current.length,remainingToday:Math.max(0,config.maxDailyCalls-current.length),activityRemainingToday:Math.max(0,config.maxDailyCalls-current.length-dailyDiary.reserved),dailyDiary,nextAt:room.nextAt,backoffUntil:room.backoffUntil,mood:room.mood,diaries:room.diaries.slice(-30).reverse(),interactions:room.interactions.slice(-20).reverse(),receipts:room.receipts.slice(-20).reverse(),runs:room.runs.slice(-30).reverse().map(({decision,...r})=>r),lastSuccessAt:last?.finishedAt||null,activityVerified:recent.some(r=>r.activityReceipt),diaryVerified:room.diaries.some(d=>!d.retracted&&d.mode!=='evidence-fallback'&&recent.some(r=>r.id===d.runId)),automaticEnabled:config.autoEnabled,sleeping:isSleeping(body,time)};
 }
 function wake(options){
  const promise=performWake(options);if(!activeTask)activeTask=promise;void promise.finally(()=>{if(activeTask===promise)activeTask=null}).catch(()=>{});return promise;
 }
 async function performWake({requestId,kind='activity',date=day(now()),automatic=false,catchUpInfo=null}={}){
  requestId=text(requestId,120);if(closed)throw Error('ROOM_STOPPED');if(!['activity','diary'].includes(kind))throw Error('ROOM_KIND_INVALID');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date+'T00:00:00Z'))||new Date(date+'T00:00:00Z').toISOString().slice(0,10)!==date||date>day(now())||kind==='activity'&&date!==day(now()))throw Error('ROOM_DATE_INVALID');
  const fingerprint=hash([kind,date,automatic,catchUpInfo?catchUpInfo.step:null]),room=store.read(),old=room.runs.find(r=>r.id===requestId);
  if(old){if(old.fingerprint!==fingerprint)throw Error('ROOM_REQUEST_CONFLICT');return {ok:old.status==='completed',duplicate:true,run:old,...old.status!=='completed'?{error:old.error||'这一轮尚未完成，请刷新状态'}:{}}}
  const started=now(),config=structuredClone(settings.read().room),historical=date!==day(started),readOnly=kind==='diary',purpose=catchUpInfo?'catchup':readOnly&&(automatic||!historical&&started>=diaryDue(date,config.diaryHour))?'daily':readOnly?'review':'activity';
  const reason=gate(accounted(room),config,readBody(),started,{automatic,kind,purpose});if(reason||active)throw Error('ROOM_BLOCKED:'+String(reason||'busy'));if(kind==='activity'&&settings.read().local.life===false)throw Error('ROOM_BLOCKED:life_disabled');capacity(room);
  const candidates=sourcesFor(date,room,historical||readOnly),query=[...settings.read().local.interests,...candidates.filter(s=>['owner','user'].includes(s.role)&&s.contextRole==='new-material').slice(-2).map(s=>s.text.slice(-400))].join(' '),anchors=catchUpInfo?candidates.filter(s=>/^body-(absence|selfplay):/.test(s.id)).map(s=>s.id):[],sources=selectContextRecords(candidates,{query,now:started,anchors,maxItems:20,maxBytes:14000,maxTextBytes:1200}),fresh=sources.filter(r=>accounted(room).sourceSeen?.[r.id]!==r.materialVersion),versions=Object.fromEntries(sources.map(r=>[r.id,r.materialVersion]));
   const growthSources=sources.some(s=>['owner','user'].includes(s.role))||Boolean(catchUpInfo&&readBody()?.publicSolitudeEvolution!==false);
   const growthPolicy=historical||!growthSources?null:readGrowth();
   const mayReflect=!historical&&growthSources&&(growthPolicy?growthPolicy.eligibility?.allowed===true:fresh.some(s=>['owner','user'].includes(s.role)));
   const personalityEvents=!historical&&!readOnly?readPersonalityEvents():null;
   const canLearn=()=>{
    const b=readBody()
    return settings.read().features?.growth===true&&!b.selfGrowth?.paused&&!b.selfGrowth?.corePersona?.locked&&!b.personality?.locked
   };
   const learning=!readOnly&&canLearn();
   const choice=readOnly?undefined:roomChoice(room,started,learning,settings.read().local.interests,readBody());
   if(learning){
    choice.views=eligibleViews(readViews())
    const live=new Set(room.diaries.filter(d=>!d.retracted&&!d.historical).map(d=>d.runId))
    choice.previous=choiceHistory(room.runs.filter(r=>live.has(r.id)&&r.activityReceipt&&r.activityReceipt===r.choiceLink?.receipt)
      .map(r=>({link:r.choiceLink,at:Date.parse(r.finishedAt),activity:r.activity})),choice.views,started)
   }
   const agreements=!historical&&canLearn()?readAgreements(started):null
   const ownerFresh=sources.some(s=>s.ownerPresence),context=fitRoomContext({agreements,choice,...(catchUpInfo?{solitudeCatchUp:{...catchUpInfo,note:'多日离线重连后的独处回顾（只读，不补演旧活动、不编造主人消息；有真实依据时可提出成长理解）'}}:{}),...(!readOnly&&!historical?{sceneBoundary:sceneBoundary(room,started),relationship:settings.read().features?.growth===true&&settings.read().features?.body!==false?relationshipText(readBody(),started):''}:{}),identity:identity(),date,now:iso(started),timezone:'Asia/Hong_Kong',historical,readOnly,persona:historical?'':String(readPersona()||'').slice(0,4000),growth:mayReflect?growthPolicy:null,interestActivities:settings.read().local.interests,activityTypes:activities,...personalityEvents?.unlocked&&Array.isArray(personalityEvents.events)&&personalityEvents.events.length?{personalityRoomEvents:{kind:personalityEvents.kind,label:personalityEvents.label,note:'仅作可选灵感，不强制执行；实际做完后再如实记录，未做不得编造；绝不受外观皮肤预览影响',events:personalityEvents.events}}:{},...!historical&&!readOnly?{body:{vitals:readBody().vitals,sleeping:isSleeping(readBody(),now())},mood:room.mood&&stamp(room.mood.at)>started-2*3600000&&!unsupportedOwnerClaim(room.mood.text,sources,identity().owner)?room.mood:null}:{},sources,newMaterialIds:fresh.map(s=>s.id),newExperienceIds:fresh.filter(s=>s.contextRole!=='historical-background').map(s=>s.id),ownerEvidence:ownerFresh?'有近期主人原话或界面交互，仍只采用明确发生的内容':'没有近期主人原话或到场证据；可以独自过日常，不把旧邀请、自述或旧亲密当作刚发生',rules:readOnly?'只回顾目标日期已有资料，activity必须为observe，不执行新活动、不改变身体、心情或闹钟。日记不是主人反馈；只有growth.eligibility.allowed且真实依据支持时，才可附带成长提案。安静的一天可以少写。':'只安排这位大肥鱼的虚构独处日常。历史背景和earlier-today是已经存在的资料，不是又发生一次；没有新聊天也能吃饭、休息或依兴趣创作。不要反复等待主人，不虚构主人在场或反馈。只引用sources中的编号。'});
  const run={id:requestId,fingerprint,kind,date,purpose,automatic,at:iso(started),status:'running',contextBudget:{version:1,contextBytes:contextBytes(context),sourceCount:sources.length,candidateCount:candidates.length,requestLimitBytes:48000},sourceIds:sources.map(r=>r.id),freshSourceIds:fresh.map(r=>r.id),sourceVersions:versions,provider:config.provider,model:config.model};
  reserve(run);room.runs.push(run);room.sourceSeen={...room.sourceSeen,...versions};room.sourceSeen=Object.fromEntries(Object.entries(room.sourceSeen).slice(-2000));
  for(const fact of readFacts(date))if(!room.receipts.some(r=>r.id===fact.id))room.receipts.push({id:fact.id,at:fact.at,kind:fact.kind,text:fact.text});room.receipts=room.receipts.slice(-1000);store.write(room);
  const controller=new AbortController();active=controller;const timeout=setTimeout(()=>controller.abort(Error('ROOM_MODEL_TIMEOUT')),45000);timeout.unref?.();
  try{
   const pending=Promise.resolve().then(()=>{controller.signal.throwIfAborted();return modelCall(getModel(),config,context,controller.signal)});
   const result=await new Promise((resolve,reject)=>{const abort=()=>reject(controller.signal.reason||Error('ROOM_CANCELLED'));if(controller.signal.aborted)return abort();controller.signal.addEventListener('abort',abort,{once:true});pending.then(resolve,reject).finally(()=>controller.signal.removeEventListener('abort',abort)).catch(()=>{})});controller.signal.throwIfAborted();
   const usageRoom=store.read(),usageRun=usageRoom.runs.find(r=>r.id===requestId);if(usageRun){usageRun.usage=result.usage;store.write(usageRoom)}
   const decision=checkedDecision(result.raw,new Set(sources.map(s=>s.id)),{historical,diaryOnly:readOnly});
   if(unsupportedOwnerClaim(decision.diary+' '+decision.mood,sources,identity().owner))throw Error('ROOM_OWNER_EVIDENCE_REQUIRED');
   if(closed||!settings.read().room.enabled||automatic&&!settings.read().room.autoEnabled||automatic&&purpose==='daily'&&settings.read().room.diaryEnabled===false||!readOnly&&isSleeping(readBody(),now()))throw Error('ROOM_CANCELLED_BY_CURRENT_STATE');
   if(!readOnly&&day(now())!==date)throw Error('ROOM_DATE_CHANGED');
   const validNow=new Map(sourcesFor(date,store.read(),historical||readOnly).map(r=>[r.id,r.materialVersion]));if(decision.sourceIds.some(id=>validNow.get(id)!==versions[id]))throw Error('ROOM_SOURCE_RETRACTED_DURING_CALL');
   const current=store.read(),r=current.runs.find(r=>r.id===requestId);if(!r||r.status!=='running')throw Error('ROOM_RUN_STATE_CHANGED');r.status='staged';r.decision=decision;r.usage=result.usage;store.write(current);
   let activityReceipt=null;if(decision.activity!=='observe'){const receipt=await commitActivity(decision.activity,'room-'+requestId,'room-model');activityReceipt=receipt.bodyEventId}
   const final=store.read(),done=final.runs.find(r=>r.id===requestId);done.status='completed';done.activity=decision.activity;done.activityReceipt=activityReceipt;if(decision.plan)done.plannedNext={text:decision.plan,at:iso(now()),completed:false};done.finishedAt=iso(now());done.durationMs=Math.max(0,now()-started);delete done.decision;
   const diary={id:'room-diary:'+requestId,runId:requestId,date,at:iso(now()),text:decision.diary,sourceIds:decision.sourceIds,sources:sources.filter(s=>decision.sourceIds.includes(s.id)),subjective:true,historical:date!==day(now()),retracted:false,entryKind:purpose==='daily'?'daily':purpose==='catchup'?'catchup':readOnly?'review':'activity',mode:'character-diary'};
   if(!readOnly)recordChoice(done,decision,choice,roomChoice(final,now(),learning,settings.read().local.interests,readBody()),learning&&canLearn(),ownerFresh);
   if(learning&&canLearn()&&decision.influencedBy&&activityReceipt==='local-life:room-'+requestId){
    const link=linkChoice(decision.influencedBy,choice.views,eligibleViews(readViews()),activityReceipt)
    if(link)done.choiceLink=link
   }
   if(agreements&&canLearn()&&decision.agreementHints){
    const currentRefs=readAgreements(now())?.review||[]
    const trusted=agreements.review.filter(r=>currentRefs.some(c=>c.id===r.id&&c.text===r.text))
    const saved=hints(decision.agreementHints,trusted)
    if(saved.length)done.agreementHints=saved
   }
   final.diaries.push(diary);if(!historical&&!readOnly){final.mood={text:decision.mood,at:iso(now()),runId:requestId,subjective:true};final.nextAt=iso(nextActivityAt(now(),decision.nextWakeMinutes,config))}
   if(!readOnly){final.backoffUntil=null;final.consecutiveFailures=0}store.write(final);
   const growthRefs=[...(decision.growth?.sourceIds||[]),...(decision.growth?.attemptSourceIds||[])];
   const invalidGrowth=decision.growth&&growthRefs.some(id=>!run.sourceIds.includes(id)&&!(catchUpInfo&&/^body-(absence|selfplay):/.test(id)));
   const mayGrow=mayReflect&&(catchUpInfo?true:decision.growth?.action!=='synthesize')&&!context.growth?.deferredByBudget&&!invalidGrowth&&decision.growth;
   try{done.growth=await onComplete(done,mayGrow?decision.growth:null)||{status:'none'};if(invalidGrowth)done.growth={status:'failed',reason:'成长引用不在本轮已提供的来源中'};else if(decision.growth&&!mayGrow)done.growth={status:'deferred',reason:'本轮没有新的合格成长依据或未满足反思门槛；不重复沉淀旧经历'}}catch(error){done.growth={status:'failed',reason:String(error.code||error.message).slice(0,300)}}
   const after=store.read(),saved=after.runs.find(r=>r.id===requestId);if(saved){saved.growth=done.growth;store.write(after)}return {ok:true,run:done,diary};
  }catch(error){
   const failed=store.read(),r=failed.runs.find(r=>r.id===requestId);if(r&&!['completed','interrupted'].includes(r.status)){r.status='failed';r.finishedAt=iso(now());r.error=String(error.code||error.message||error).slice(0,400);delete r.decision;if(!readOnly){failed.consecutiveFailures++;failed.backoffUntil=iso(now()+Math.min(360,5*2**Math.min(6,failed.consecutiveFailures-1))*60000)}store.write(failed)}throw error;
  }finally{clearTimeout(timeout);if(active===controller)active=null}
 }
 function saveDailyFallback(date,reason,historical=false){
  if(closed||!settings.read().room.enabled||!settings.read().room.autoEnabled||settings.read().room.diaryEnabled===false)return {skipped:'cancelled'};
  const room=store.read(),existing=dailyEntry(room,date);if(existing)return {ok:true,duplicate:true,diary:existing};if(room.diaries.length>=2000)throw Error('ROOM_CAPACITY_REACHED');
  const sources=sourcesFor(date,room,true),diary={id:'room-daily:'+date+':fallback',runId:null,date,at:iso(now()),text:fallbackDailyText(date,sources,reason),sourceIds:sources.filter(s=>/receipt$/.test(s.kind||'')||s.ownerPresence).map(s=>s.id).slice(-10),subjective:false,historical,retracted:false,entryKind:'daily',mode:'evidence-fallback',fallbackReason:String(reason).slice(0,400)};
  room.diaries.push(diary);store.write(room);return {ok:true,fallback:true,diary};
 }
 async function catchUpOffline({offlineHours:explicitHours=null,maxSteps=3}={}){
  if(closed||active)return {ok:false,skipped:'busy_or_closed',completedSteps:0};
  const room=store.read(),time=now(),config=settings.read().room,body=readBody();
  if(!config.enabled)return {ok:false,skipped:'room_disabled',completedSteps:0};
  if(!config.autoEnabled)return {ok:false,skipped:'automatic_disabled',completedSteps:0};
  if(config.catchUpOffline!==true)return {ok:false,skipped:'catchup_disabled',completedSteps:0};
  if(isSleeping(body,time))return {ok:false,skipped:'sleeping',completedSteps:0};
  const lastScan=stamp(room.lastAutoScanAt);
  const offlineHours=Number.isFinite(Number(explicitHours))&&Number(explicitHours)>0?Math.round(Number(explicitHours)):(Number.isFinite(lastScan)&&time>lastScan?Math.round((time-lastScan)/3600000):0);
  if(offlineHours<48)return {ok:false,skipped:'offline_too_short',offlineHours,completedSteps:0};
  const date=day(time),rows=accounted(room),usedToday=rows.runs.filter(r=>day(stamp(r.at))===date).length,diaryRes=diaryStatus(room,config,time).reserved;
  const budgetSlots=Math.max(0,config.maxDailyCalls-usedToday-diaryRes);
  const totalSteps=Math.min(Math.max(1,Math.min(3,Math.trunc(Number(maxSteps)||3))),Math.min(3,Math.max(1,Math.floor(offlineHours/48))),budgetSlots);
  if(totalSteps<=0)return {ok:false,skipped:'daily_budget',offlineHours,completedSteps:0};
  let completedSteps=0,stoppedReason=null;const runs=[];
  for(let step=1;step<=totalSteps;step++){
   if(closed)break;
   try{
    const res=await wake({requestId:`catchup-${date}-${offlineHours}h-${step}`,kind:'diary',date,automatic:true,catchUpInfo:{offlineHours,step,totalSteps}});
    if(res?.ok){completedSteps++;runs.push(res.run)}
   }catch(error){stoppedReason=String(error?.code||error?.message||error);break}
  }
  return {ok:completedSteps>0,completedSteps,totalSteps,offlineHours,stoppedReason,runs};
 }
 async function tickOnce(){
  if(closed||active)return {skipped:'busy_or_closed'};
  const room=store.read(),time=now(),config=settings.read().room;if(!config.enabled)return {skipped:'room_disabled'};if(!config.autoEnabled)return {skipped:'automatic_disabled'};
  const rows=accounted(room),last=rows.runs.at(-1);if(last&&stamp(last.at)>time||room.lastAutoScanAt&&stamp(room.lastAutoScanAt)>time)return {skipped:'clock_reversed'};
  const date=day(time),lastScan=stamp(room.lastAutoScanAt),offline=Number.isFinite(lastScan)&&time-lastScan>2*config.minGapMinutes*60000,offlineHours=Number.isFinite(lastScan)&&time>lastScan?Math.round((time-lastScan)/3600000):0;
  if(offline)room.nextAt=iso(nextActivityAt(time,config.minGapMinutes,config));room.lastAutoScanAt=iso(time);store.write(room);
  if(offline&&config.catchUpOffline===true&&offlineHours>=48){
   return catchUpOffline({offlineHours});
  }
  if(config.diaryEnabled!==false&&!dailyEntry(room,date)&&time>=diaryDue(date,config.diaryHour)){
   if(rows.runs.some(r=>dailyRun(r,config)&&(r.date||day(stamp(r.at)))===date))return saveDailyFallback(date,'定时日记请求已消耗，保留资料，不重复计费');
   const reason=gate(rows,config,readBody(),time,{automatic:true,kind:'diary',purpose:'daily'});
   if(reason){if(['daily_budget','quiet_hours','model_unconfigured'].includes(reason))return saveDailyFallback(date,reason);return {skipped:reason}}
   try{return await wake({requestId:'daily-'+date,kind:'diary',date,automatic:true})}catch(error){if(closed)throw error;return saveDailyFallback(date,error.code||error.message)}
  }
  if(config.diaryEnabled!==false){
   const missing=[...new Set(room.runs.map(r=>r.date||day(stamp(r.at))))].filter(d=>d<date&&Date.parse(date+'T00:00:00Z')-Date.parse(d+'T00:00:00Z')<=7*86400000&&!dailyEntry(room,d)).sort().at(-1);
   if(missing)return {...saveDailyFallback(missing,'离线或旧版漏写：只留存目标日期已记录资料，不补演旧活动',true),...offline?{skipped:'offline_rescheduled'}:{}};
  }
  const reason=gate(rows,config,readBody(),time,{automatic:true});if(reason)return {skipped:reason};
  if(offline)return {skipped:'offline_rescheduled'};
  const latest=store.read(),ceiling=nextActivityAt(time,Math.max(360,config.minGapMinutes),config);if(stamp(latest.nextAt)>ceiling){latest.lastScheduleAdjustment={at:iso(time),previousNextAt:latest.nextAt,nextAt:iso(ceiling),reason:'计划间隔过长，保留旧计划审计并按当前时钟重新安排'};latest.nextAt=iso(ceiling);store.write(latest)}
  if(stamp(latest.nextAt)>time)return {skipped:'not_due'};
  return wake({requestId:'auto-'+date+'-'+randomUUID(),kind:'activity',date,automatic:true});
 }
 async function tick(){if(ticking)return {skipped:'busy_or_closed'};ticking=true;try{return await tickOnce()}finally{ticking=false}}
 async function interact({action='note',message='',requestId}){
  requestId=text(requestId,120);const choices={knock:'打了个招呼',water:'递来一杯温水',snack:'带来一点零食',blanket:'帮忙披上毯子',note:'留下一句话'};if(!choices[action])throw Error('ROOM_INTERACTION_INVALID');if(action==='note')message=text(message,2000);
  const room=store.read(),fingerprint=hash([action,message]),old=room.interactions.find(x=>x.id===requestId);if(old){if(old.fingerprint!==fingerprint)throw Error('ROOM_REQUEST_CONFLICT');return {ok:true,duplicate:true,interaction:old}}if(!settings.read().room.enabled)throw Error('ROOM_DISABLED');if(room.interactions.length>=2000)throw Error('ROOM_CAPACITY_REACHED');
  const description='主人来到大肥鱼的生活角落，'+choices[action]+(message?'：'+message:'');const note=writeOwnerNote({text:description,requestId:'room-owner-'+requestId});let activityReceipt=null;
  if(['water','snack','blanket'].includes(action)&&!isSleeping(readBody(),now())){const result=await commitActivity(action==='blanket'?'rest':'eat','room-care-'+requestId,'owner-panel');activityReceipt=result.bodyEventId}
  const latest=store.read(),item={id:requestId,fingerprint,action,text:description,at:iso(now()),ownerSourceId:note.id,activityReceipt};latest.interactions.push(item);store.write(latest);return {ok:true,interaction:item};
 }
 function retractDiary({id,reason}){reason=text(reason,600);const room=store.read(),entry=room.diaries.find(d=>d.id===id);if(!entry)throw Error('ROOM_DIARY_NOT_FOUND');if(!entry.retracted){entry.retracted=true;entry.retraction={reason,at:iso(now())};store.write(room)}return {ok:true}}
 function evidence(){return store.read().diaries.filter(d=>!d.retracted&&!d.historical&&d.mode!=='evidence-fallback').slice(-12).map(d=>({id:d.id,role:'assistant',scope:'owner',kind:'body-room',text:d.text.slice(0,1200),at:d.at,sourceLabel:'房间生活手记 · 角色主观表达',fictional:true}))}
 function reconcile(body){const diaries=new Map(store.read().diaries.map(d=>[d.id,d]));for(const e of Object.values(body.selfGrowth?.evidence||{}))if(e.kind==='body-room'&&(!diaries.has(e.id)||diaries.get(e.id).retracted||diaries.get(e.id).mode==='evidence-fallback'))e.revoked=true;return body}
 function cancel(){active?.abort(Error('ROOM_CANCELLED'))}
 return {store,status,wake,tick,catchUpOffline,interact,retractDiary,evidence,reconcile,cancel,async close(){closed=true;cancel();await activeTask?.catch(()=>{})}};
}
