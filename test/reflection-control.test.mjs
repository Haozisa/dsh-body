import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {defaultState,saveState,loadState} from '../lib/store.js';
import {reflectionDecision,reserveReflection,completeReflection,reflectionView,recordReflectionRead,captureReflectionUsage,compactGrowthView,reflectionEvidence,reflectionDay,nativeGrowthMessages} from '../lib/reflection-control.js';
import {applyExperienceGrowth,experienceView} from '../lib/experience-growth.js';
const N=Date.parse('2026-12-11T14:00:00+08:00'),M=60000,H=60*M,owner={agent:{session:{id:'owner',header:{agentPreset:'qq-chat-v2-owner'}}}};
const e=(id,at,text='今天一起聊画画')=>({id:'qq-owner:'+id,originalMessageId:id,at:new Date(at).toISOString(),text,role:'owner',scope:'owner'});
function first(){return reserveReflection(defaultState(N),{action:'propose',requestId:'first',sourceIds:['qq-owner:initial']},{external:[e('initial',N-1)],context:owner,now:N}).state}
const messages=(n,at)=>Array.from({length:n},(_,i)=>e('new-'+i,at+i));
test('普通反思必须同时满足15条和90分钟，没有新经历不触发',()=>{
 const state=first();assert.equal(reflectionDecision(state,{external:messages(15,N+M),context:owner,now:N+30*M}).reason,'cooldown');
 assert.equal(reflectionDecision(state,{external:messages(14,N+M),context:owner,now:N+90*M}).reason,'insufficient');
 assert.equal(reflectionDecision(state,{external:messages(15,N+M),context:owner,now:N+90*M}).allowed,true);
 assert.equal(reflectionDecision(state,{external:[],context:owner,now:N+10*H}).reason,'no_new');
});
test('同一主人消息的多个记忆引用不重复计数，未来和助手话不算主人经历',()=>{
 const state=first(),a=e('same',N+M),external=[a,{...a,id:'xi:alias'},...messages(13,N+2*M),e('future',N+20*H),{...e('self',N+M),role:'assistant'}];
 assert.equal(reflectionDecision(state,{external,context:owner,now:N+2*H}).newMessages,14);
});
test('重要反馈需要真实新主人依据且写入时引用它，不能只声明紧急',()=>{
 const state=first(),critical=e('correction',N+20*M,'这件事没有发生，你记错了');
 assert.equal(reflectionDecision(state,{external:[critical],context:owner,now:N+22*M,sourceIds:[critical.id]}).reason,'important');
 assert.equal(reflectionDecision(state,{external:[critical],context:owner,now:N+22*M,sourceIds:['qq-owner:old']}).allowed,false);
 const r=reserveReflection(state,{action:'revise',requestId:'critical',sourceIds:[critical.id]},{external:[critical],context:owner,now:N+22*M});assert.ok(r.decision.allowed);
 assert.notEqual(reflectionDecision(r.state,{external:[critical],context:owner,now:N+23*M}).reason,'important');
});
test('单次窗口最多4步，重复依据不生成新理解，跨会话不借用窗口',()=>{
 let state=first();assert.equal(reflectionDecision(state,{context:owner,now:N+M,action:'propose',sourceIds:['qq-owner:initial']}).allowed,false);
 assert.equal(reflectionDecision(state,{context:{agent:{session:{id:'different'}}},now:N+M}).allowed,false);
 for(let i=0;i<3;i++){const r=reserveReflection(state,{action:'revise',requestId:'step-'+i},{context:owner,now:N+(i+1)*M});assert.ok(r.decision.allowed);state=r.state;}
 assert.equal(reflectionDecision(state,{context:owner,now:N+5*M}).reason,'run_limit');
 assert.equal(reflectionDecision(state,{context:owner,now:N+10*M}).reason,'cooldown');
});
test('首次有依据的反思允许初始化，空资料和暂停不会假装成长',()=>{
 const s=defaultState(N);assert.equal(reflectionDecision(s,{now:N}).allowed,false);assert.equal(reflectionDecision(s,{now:N,external:[e('a',N)]}).reason,'initial');
 s.selfGrowth={paused:true};assert.equal(reflectionDecision(s,{now:N,external:[e('a',N,'答应我以后提前说')]}).reason,'paused');
});
test('失败记录保留但不算沉淀，完成反思和实际沉淀分别统计间隔',()=>{
 let r=reserveReflection(defaultState(N),{action:'propose',requestId:'bad',sourceIds:['a']},{context:owner,now:N});let s=completeReflection(r.state,r.eventId,{now:N+100,error:Error('invalid')});assert.equal(reflectionView(s,{now:N+100}).lastSedimentAt,null);
 r=reserveReflection(s,{action:'consolidate',requestId:'solid'},{context:owner,now:N+M});s=completeReflection(r.state,r.eventId,{now:N+M+50,resultId:'growth-one'});
 r=reserveReflection(s,{action:'synthesize',requestId:'core'},{context:owner,now:N+2*M});s=completeReflection(r.state,r.eventId,{now:N+2*M+50,resultId:'core-v1'});
 assert.equal(reflectionView(s,{now:N+3*M}).lastSedimentGapMs,M);assert.equal(reflectionView(s,{now:N+3*M}).today.runs,1);assert.equal(s.growthReflection.records.filter(x=>x.kind==='failed').length,1);
});
function usageContext(){const session={id:'test-session',header:{agentPreset:'standard'},seq:10,snapshotEvents(){return[{seq:9,type:'assistant/message',data:{message:{content:[{type:'tool-call',id:'call-1',name:'body_growth_context'},{type:'tool-call',id:'call-2',name:'body_growth_review'}]},usage:{inputTokens:100,outputTokens:20,cacheReadTokens:80}}}]}};return{agent:{session},callId:'call-1'}}
test('用量取宿主真实步骤回执，同一步多工具不重复记账，缺失不当0token',()=>{
 const context=usageContext();assert.equal(captureReflectionUsage(context).inputTokens,100);let s=recordReflectionRead(defaultState(N),{context,now:N});
 s=recordReflectionRead(s,{context:{...context,callId:'call-2'},now:N+1});s=recordReflectionRead(s,{context:owner,now:N+2});const v=reflectionView(s,{now:N+3});assert.equal(v.today.inputTokens,100);assert.equal(v.today.outputTokens,20);assert.equal(v.today.reportedSteps,1);assert.equal(v.today.unreportedCalls,1);
 assert.equal(reflectionView(defaultState(N),{now:N}).today.inputTokens,null);assert.equal(captureReflectionUsage({...context,callId:'unrelated'}),null);
});
test('诊断有界且重启后保留，时间倒退不放行，香港跨日清晰',()=>{
 let state=first();for(let i=0;i<120;i++)state=recordReflectionRead(state,{now:N+i,context:owner});state=JSON.parse(JSON.stringify(state));assert.equal(state.growthReflection.records.length,100);assert.equal(reflectionView(state,{now:N+200}).records.length,30);assert.equal(reflectionDecision(state,{now:N-1}).reason,'clock');assert.equal(reflectionDay(Date.parse('2026-12-10T16:00:00Z')),'2026-12-11');
});
test('核心整合每日上限在底层执行，重试与暂停回退仍有效，次日可整合',()=>{
 const sources=[e('old',N-72*H),e('new',N-1)],args={action:'synthesize',requestId:'core-1',stageTitle:'坦诚分享',summary:'自然表达',personaText:'角色保持自己的兴趣与生活，在相处中更愿意直接表达自己的喜好与需要，也会结合实际反馈调整表达的时机，而不是只迎合对方。',reason:'跨日期的真实交流',sourceIds:sources.map(x=>x.id)};
 let s=applyExperienceGrowth(defaultState(N),args,{external:sources,now:N}).state;assert.equal(applyExperienceGrowth(s,args,{external:sources,now:N+1}).duplicate,true);
 assert.throws(()=>applyExperienceGrowth(s,{...args,requestId:'core-2'},{external:sources,now:N+H}),/DAILY_LIMIT/);
 s=applyExperienceGrowth(s,{action:'rollback_core',requestId:'rollback',targetVersion:0},{admin:true,now:N+H}).state;assert.throws(()=>applyExperienceGrowth(s,{...args,requestId:'core-3'},{external:sources,now:N+2*H}),/DAILY_LIMIT/);
 assert.equal(applyExperienceGrowth(s,{...args,requestId:'tomorrow'},{external:sources,now:N+24*H}).state.selfGrowth.corePersona.version,2);
});
test('模型只取得摘要，原始成长与来源不会被压缩回写',()=>{
 const state=defaultState(N),source=e('long',N-1,'原文'.repeat(1000)),r=applyExperienceGrowth(state,{action:'propose',requestId:'long',title:'理解',understanding:'理解'.repeat(200),behavior:'表达'.repeat(100),context:'闲聊',sourceIds:[source.id]},{external:[source],now:N});
 const full=experienceView(r.state,N),brief=compactGrowthView(full);assert.ok(JSON.stringify(brief).length<JSON.stringify(full).length);assert.equal(reflectionEvidence([source])[0].text.length,120);assert.equal(reflectionEvidence([source],{detailed:true})[0].text.length,1200);assert.ok(r.state.selfGrowth.evidence[source.id].text.length>120);
});
