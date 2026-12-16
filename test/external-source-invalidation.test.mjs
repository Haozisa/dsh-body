import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {createPublicConfig} from '../lib/public-config.js';import {createLocalExperiences} from '../lib/local-companion.js';import {createCompanionBrain} from '../lib/companion-brain.js';
import {loadState} from '../lib/store.js';import {applyExperienceGrowth,experienceProjection} from '../lib/experience-growth.js';import {createBodyPersona} from '../lib/persona-manager.js';import {apply} from '../lib/index.js';
const T=Date.UTC(2026,11,14,6),sourceId='external-memory:companion:library:promise:v1',understanding='慢慢分享画画的过程让我自在。';
function fixture(t){
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-external-invalid-')),settings=createPublicConfig(home,'companion',{features:{persona:true,memory:true,growth:true}}),local=createLocalExperiences(home,'companion',settings);let mode='valid',state=loadState(home+'/state.json',T);
 const source={id:sourceId,character:'companion',scope:'owner',kind:'external-memory',role:'owner',at:new Date(T-86400000).toISOString(),text:'我们约好慢慢分享画画过程。',external:true,revoked:false};
 const brain=createCompanionBrain({character:'companion',settings,local,readBody:()=>state,readExternal:()=>mode==='offline'?[]:[{...source,revoked:mode==='revoked'}],now:()=>T});
 const proposed=applyExperienceGrowth(state,{action:'propose',requestId:'first',title:'慢慢分享',understanding,behavior:'合适的时候分享小画',context:'日常',sourceIds:[sourceId]},{external:brain.evidence(),now:T});state=proposed.state;
 t.after(()=>{assert.ok(path.resolve(home).startsWith(path.resolve(os.tmpdir())+path.sep));fs.rmSync(home,{recursive:true,force:true})});
 return {home,settings,brain,id:proposed.id,state:()=>state,mode:value=>mode=value};
}
test('新成长保留外部来源类型；旧qq-message外部编号断线后也必须暂停，恢复可重新核验',t=>{
 const f=fixture(t);assert.equal(f.state().selfGrowth.evidence[sourceId].kind,'external-memory');f.state().selfGrowth.evidence[sourceId].kind='qq-message';f.mode('offline');f.brain.reconcile(f.state());assert.equal(f.state().selfGrowth.evidence[sourceId].verificationAvailable,false);assert.equal(experienceProjection(f.state(),{privateScope:true,now:T}).entries.length,0);f.mode('valid');f.brain.reconcile(f.state());assert.equal(experienceProjection(f.state(),{privateScope:true,now:T}).entries.length,1);
});
test('来源撤销或断线后查询采用状态立即失效，纯读取不改原始成长账本',t=>{
 const f=fixture(t),before=structuredClone(f.state());assert.deepEqual(f.brain.status().adoptedEntries,[f.id]);for(const mode of ['revoked','offline']){f.mode(mode);assert.equal(f.brain.status().adoptedEntries.length,0);assert.equal(f.brain.status().links[0].sources[0].valid,false);assert.deepEqual(f.state(),before)}
});
test('缺少当前来源时不能用旧缓存发起新成长，撤销后仍不能靠缓存绕过',t=>{
 const f=fixture(t);for(const mode of ['offline','revoked']){f.mode(mode);assert.throws(()=>applyExperienceGrowth(f.state(),{action:'propose',requestId:'again-'+mode,title:'另一次理解',understanding:'不应采用的旧认识',behavior:'测试',context:'日常',sourceIds:[sourceId]},{external:f.brain.evidence(),now:T}),/GROWTH_SOURCE_INVALID/)}
});
test('实际人设投影每次核验来源，旧快照不被覆盖；恢复来源后可用，关闭外接时停用',t=>{
 const f=fixture(t),root=path.join(f.home,'surfcore/characters/companion/body');fs.mkdirSync(root,{recursive:true});const file=root+'/state.json';fs.writeFileSync(file,JSON.stringify(f.state()));const before=fs.readFileSync(file,'utf8'),manager=createBodyPersona({home:f.home,character:'companion',projectState:state=>f.brain.projectState(state)});
 assert.match(manager.dynamic({privateScope:true}),/慢慢分享画画/);for(const mode of ['offline','revoked']){f.mode(mode);assert.doesNotMatch(manager.dynamic({privateScope:true}),/慢慢分享画画/);assert.equal(fs.readFileSync(file,'utf8'),before)}f.mode('valid');assert.match(manager.dynamic({privateScope:true}),/慢慢分享画画/);
});
test('核心性格的来源断线后停止采用，恢复同一有效来源可恢复，旧审计记录仍保留',t=>{
 const f=fixture(t),g=f.state().selfGrowth;g.entries[0].stage='established';g.corePersona={version:1,locked:false,history:[],active:{version:1,stageTitle:'愿意分享',summary:'测试',personaText:'我愿意慢慢分享画画的过程。',at:new Date(T).toISOString(),sourceIds:[sourceId],sourceEntryIds:[f.id],sourceEntryVersions:{[f.id]:g.entries[0].version}}};assert.equal(f.brain.status().coreApplied,true);f.mode('offline');assert.equal(f.brain.status().coreApplied,false);assert.equal(g.corePersona.active.suspended,undefined);f.mode('valid');assert.equal(f.brain.status().coreApplied,true);
});

function pluginFixture(t){
 t.mock.timers.enable({apis:['Date'],now:T});const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-source-loop-')),services=new Map(),routes=new Map(),prompts=[],cleanup=[],calls=[];let mode='valid',afterModel=()=>{};
 const adapter={version:2,id:'library-a',character:'companion',capabilities:{write:true,idempotent:true},write:async e=>({status:'accepted',eventId:e.eventId,ref:e.eventId}),snapshot(){if(mode==='offline')throw Error('OFFLINE');if(mode==='deleted')return [];return[{id:'promise',character:'companion',scope:'owner',role:'owner',at:new Date(T-86400000).toISOString(),text:mode==='edited'?'外部来源：这次是已修订的新版本。':'外部来源：我们约好慢慢分享画画。',kind:'owner-self-report',revoked:mode==='revoked'}]}};services.set('bodyMemoryAdapter',adapter);
 const host={get:n=>services.get(n),provide:(n,v)=>services.set(n,v),connection:{requestRejection:()=>null},on:()=>()=>{},effect(fn){const off=fn();if(typeof off==='function')cleanup.push(off)},tools:{register(){}},webServer:{register:r=>routes.set(r.path,r)},systemPrompt:{section(p){prompts.push(p);return()=>{}},context(p){prompts.push(p);return()=>{}}},llm:{prepareCall:async config=>({config,async*stream(request){const p=JSON.parse(request.messages[0].content[0].text);calls.push(p);afterModel(p);const source=p.sources.find(s=>s.text.startsWith('外部来源：'));yield{type:'block-end',index:0,block:{type:'text',text:JSON.stringify({activity:'draw',mood:'平静',diary:'我练习画了一朵小花。',sourceIds:source?[source.id]:[],nextWakeMinutes:240,...(source?{growth:{action:'propose',title:'实际外部联动认识',understanding,behavior:'分享小画',context:'日常',sourceIds:[source.id]}}:{})})}};yield{type:'finish',reason:{kind:'stop'}}}})}};
 apply(host,{home,character:'companion',features:{memory:true,persona:true,growth:true},room:{provider:'fixture',model:'fixture',maxDailyCalls:6}});t.after(()=>{cleanup.reverse().forEach(fn=>fn());assert.ok(path.resolve(home).startsWith(path.resolve(os.tmpdir())+path.sep));fs.rmSync(home,{recursive:true,force:true})});const request=async(route,body,allowError=false)=>{const r=await routes.get(route).handler(new Request('http://localhost'+route,body?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)}:{}));const j=await r.json();if(!allowError)assert.notEqual(j.ok,false,j.error);return j};
 return {request,calls,adapter,services,afterModel:fn=>afterModel=fn,mode:value=>mode=value,prompt:()=>prompts.find(p=>p.name==='body-public-persona').text({agent:{session:{id:'owned',header:{agentPreset:'body-public-companion'}}}})};
}
for(const condition of ['revoked','offline','deleted','edited','switch-provider','wrong-character','disabled'])test('真实插件链：'+condition+'后不经身体操作，提示词、面板及下一轮房间立即停用旧认识',async t=>{
 const f=pluginFixture(t),first=await f.request('/body/public/room-wake',{requestId:'one'});assert.equal(first.run.growth.status,'applied');assert.match(f.prompt(),/慢慢分享画画的过程让我自在/);if(condition==='switch-provider'){f.adapter.id='library-b'}else if(condition==='wrong-character'){f.adapter.character='other'}else if(condition==='disabled'){await f.request('/body/public/settings',{features:{memory:false}})}else f.mode(condition);
 assert.doesNotMatch(f.prompt(),/慢慢分享画画的过程让我自在/);assert.equal((await f.request('/body/public/brain')).brain.adoptedEntries.length,0);await f.request('/body/public/room-wake',{requestId:'two'});assert.doesNotMatch(f.calls[1].persona,/慢慢分享画画的过程让我自在/);assert.ok(!f.calls[1].sources.some(s=>s.id===first.run.growth.sourceIds[0]));
});

test('模型请求途中外部来源撤销，不结算活动、不落日记，预算仍计入已发生请求',async t=>{
 const f=pluginFixture(t),before=await f.request('/body/public/export');f.afterModel(()=>f.mode('revoked'));const result=await f.request('/body/public/room-wake',{requestId:'withdraw-mid-call'},true);assert.equal(result.ok,false);assert.match(result.error,/SOURCE_RETRACTED_DURING_CALL/);const after=await f.request('/body/public/export');assert.equal(after.state.activityLog.length,before.state.activityLog.length);const room=(await f.request('/body/public/room')).room;assert.equal(room.usedToday,1);assert.equal(room.diaries.length,0);
});
