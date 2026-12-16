import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createPublicRoom} from '../lib/public-room.js';
import {createPublicConfig} from '../lib/public-config.js';
import {loadState} from '../lib/store.js';
import {changeLife} from '../lib/local-companion.js';
import {recordActivity} from '../lib/engine.js';
import {stopAllRemote} from '../lib/toy-control.js';
import {roomDay,diaryDue,collectRoomSources} from '../lib/room-autonomy.js';
import {mergeBudget} from '../lib/migration-content.js';
import {createCompanionBrain} from '../lib/companion-brain.js';
import {createLocalExperiences} from '../lib/local-companion.js';
import {memorySnapshot} from '../lib/memory-snapshot.js';
import {createMemoryWriter} from '../lib/memory-writeback.js';

function fixture(t,{at='2026-12-15T12:00:00+08:00',room={}}={}){
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-room-autonomy-')),character='coral',settings=createPublicConfig(home,character);let time=Date.parse(at),body=loadState(home+'/body.json',time),calls=0,commits=0,behavior=null,sources=[],memories=[];
 body.rest={sleeping:false};body.settings={...body.settings,quietStart:0,quietEnd:0};settings.save({room:{provider:'fixture',model:'fixture',autoEnabled:true,quietStart:1,quietEnd:9,...room}});
 const requests=[],growth=[];
 const options={home,character,settings,now:()=>time,readBody:()=>body,identity:()=>({name:'珊瑚',owner:'小林'}),readSources:date=>sources.filter(s=>roomDay(Date.parse(s.at))===date),readMemories:()=>memories,writeOwnerNote:input=>({id:'note:'+input.requestId}),getModel:()=>({}),readGrowth:()=>({eligibility:{allowed:true}}),onComplete:(_run,draft)=>{growth.push(draft);return {status:draft?'applied':'none'}},commitActivity:async(activity,id,actor)=>{const result=changeLife(body,{action:'activity',activity,requestId:id},{now:time,actor,recordActivity,stopAllRemote});body=result.state;if(!result.duplicate)commits++;return {bodyEventId:body.publicLife.records.find(r=>r.bodyEventId==='local-life:'+id).bodyEventId}},modelCall:async(_llm,_config,prompt,signal)=>{calls++;requests.push(prompt);if(behavior)return behavior(prompt,signal);return {raw:JSON.stringify({activity:prompt.readOnly?'observe':'draw',mood:'平静',diary:prompt.readOnly?'今天独自在小窝里安排日常，没有新的共同互动。':'我选择独自练习一幅画。',sourceIds:prompt.sources.slice(0,2).map(s=>s.id),nextWakeMinutes:240}),usage:{inputTokens:100,outputTokens:80}}}};
 const service=createPublicRoom(options),instances=[service];t.after(async()=>{for(const room of instances)await room.close();fs.rmSync(home,{recursive:true,force:true})});
 return {home,settings,options,room:service,requests,growth,now:()=>time,calls:()=>calls,commits:()=>commits,body:()=>body,setBody:value=>body=value,at:value=>time=Date.parse(value),advance:ms=>time+=ms,behavior:fn=>behavior=fn,sources:rows=>sources=rows,memories:rows=>memories=rows,restart(){const next=createPublicRoom(options);instances.push(next);return next}};
}

test('系统补记仅供诊断，不参与记忆召回、性格证据或外部写回',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'}),events=[];
 f.settings.save({features:{memory:true},memoryWrite:{room:true,growth:true}});
 const local=createLocalExperiences(f.home,'coral',f.settings),brain=createCompanionBrain({character:'coral',settings:f.settings,local,readBody:f.body,readRoom:()=>f.room.store.read(),now:f.now});
 const writer=createMemoryWriter({home:f.home,character:'coral',settings:f.settings,now:f.now,snapshot:()=>memorySnapshot({body:f.body(),brain,room:f.room.store.read(),now:f.now()}),getAdapter:()=>({version:2,id:'fallback-test',character:'coral',capabilities:{write:true,idempotent:true},async write(event){events.push(event);return {status:'accepted',eventId:event.eventId,ref:'fixture:'+event.eventId}}})});
 t.after(()=>writer.close());f.behavior(()=>{throw Error('fixture offline')});const result=await f.room.tick();assert.equal(result.fallback,true);
 assert.equal(f.room.status().diaries[0].id,result.diary.id);assert.equal(brain.search({sourceId:result.diary.id}).total,0);assert.equal(brain.sourceChecks().check(result.diary.id).valid,false);assert.ok(!brain.evidence().some(r=>r.id===result.diary.id));assert.ok(!memorySnapshot({body:f.body(),brain,room:f.room.store.read(),now:f.now()}).some(r=>r.id===result.diary.id));
 writer.scan();await writer.flush();assert.equal(events.length,0);
});
test('白天手记不会抵掉晚间日记，最后一个请求预留给定时回顾',async t=>{
 const f=fixture(t);await f.room.tick();assert.equal(f.calls(),1);assert.equal(f.room.status().dailyDiary.status,'scheduled');assert.equal(f.room.status().diaries[0].entryKind,'activity');
 f.at('2026-12-15T16:00:00+08:00');assert.equal((await f.room.tick()).skipped,'diary_reserved');assert.equal(f.calls(),1);
 f.at('2026-12-15T22:00:00+08:00');await f.room.tick();assert.equal(f.calls(),2);assert.equal(f.commits(),1);assert.equal(f.room.status().dailyDiary.status,'saved');assert.equal(f.room.status().usedToday,2);
 await f.room.tick();assert.equal(f.calls(),2);
});
test('临近日记时的活动不拖延日记，无主人依据的回顾不改身体、心情、计划或性格',async t=>{
 const f=fixture(t,{at:'2026-12-15T21:50:00+08:00',room:{maxDailyCalls:3,minGapMinutes:240}});await f.room.tick();const body=structuredClone(f.body()),next=f.room.status().nextAt,mood=f.room.status().mood;
 f.at('2026-12-15T22:00:00+08:00');await f.room.tick();assert.equal(f.calls(),2);assert.deepEqual(f.body(),body);assert.deepEqual(f.room.status().mood,mood);assert.equal(f.room.status().nextAt,next);assert.equal(f.growth.at(-1),null);assert.equal(f.requests.at(-1).body,undefined);assert.equal(f.requests.at(-1).growth,null);
});
test('身体休眠不妨碍只读日记，禁止为写日记新增身体活动',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'});f.setBody({...f.body(),rest:{sleeping:true}});const body=structuredClone(f.body());await f.room.tick();assert.equal(f.calls(),1);assert.equal(f.commits(),0);assert.deepEqual(f.body(),body);assert.equal(f.room.status().sleeping,true);assert.equal(f.room.status().dailyDiary.status,'saved');
});
test('旧版白天用完总预算后按时留存资料，不超支、不冒充角色自写日记',async t=>{
 const f=fixture(t,{room:{autoEnabled:false}});await f.room.wake({requestId:'old-a'});await f.room.wake({requestId:'old-b'});f.settings.save({room:{autoEnabled:true}});f.at('2026-12-15T22:00:00+08:00');const result=await f.room.tick();assert.equal(result.fallback,true);assert.equal(f.calls(),2);assert.equal(f.commits(),2);assert.equal(f.room.status().dailyDiary.status,'evidence-fallback');assert.match(result.diary.text,/未生成角色自写日记/);assert.ok(!f.room.evidence().some(e=>e.id===result.diary.id));
});
test('模型失败只消耗已预留的一次请求，重启和恢复旧存档不重复计费',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'}),before=f.room.store.read();f.behavior(()=>{throw Error('fixture offline')});const result=await f.room.tick();assert.equal(result.fallback,true);assert.equal(f.calls(),1);assert.equal(f.commits(),0);assert.equal(f.room.status().usedToday,1);
 f.room.store.write(before);const next=f.restart();await next.tick();assert.equal(f.calls(),1);assert.equal(next.status().dailyDiary.status,'evidence-fallback');assert.equal(next.store.read().diaries.length,1);
});
test('安静时段只保存资料，自动关闭或日记关闭时不偷偷调用模型',async t=>{
 const f=fixture(t,{at:'2026-12-15T02:00:00+08:00',room:{diaryHour:2}});const result=await f.room.tick();assert.equal(result.fallback,true);assert.equal(f.calls(),0);assert.equal(result.diary.fallbackReason,'quiet_hours');
 f.at('2026-12-16T02:00:00+08:00');f.settings.save({room:{autoEnabled:false}});await f.room.tick();assert.equal(f.room.store.read().diaries.length,1);f.settings.save({room:{autoEnabled:true,diaryEnabled:false}});await f.room.tick();assert.equal(f.calls(),0);assert.equal(f.room.store.read().diaries.length,1);
});
test('每日只允许一次请求时保留日记，关闭定时日记后仍能使用原活动额度',async t=>{
 const f=fixture(t,{room:{maxDailyCalls:1}});assert.equal((await f.room.tick()).skipped,'diary_reserved');assert.equal(f.calls(),0);f.at('2026-12-15T22:00:00+08:00');await f.room.tick();assert.equal(f.calls(),1);assert.equal(f.commits(),0);
});
test('白天不重放已消费的资料，旧记忆只作背景，自写日记不循环喂回',async t=>{
 const f=fixture(t,{room:{diaryEnabled:false,maxDailyCalls:4,minGapMinutes:30}}),current={id:'new-owner',role:'owner',kind:'owner-self-report',at:new Date(f.now()-60000).toISOString(),text:'我喜欢慢慢画画。'};f.sources([current]);f.memories([{id:'old-memory',at:'2026-12-01T02:00:00Z',kind:'memory',role:'owner',text:'以前一起看海。'},{id:'old-diary',at:'2026-12-01T02:00:00Z',kind:'memory',role:'assistant',text:'又重复一遍旧生活。',sourceIds:['room-diary:old']}]);
 await f.room.tick();assert.ok(f.requests[0].newExperienceIds.includes('new-owner'));assert.ok(!f.requests[0].newExperienceIds.includes('old-memory'));assert.ok(!f.requests[0].sources.some(s=>s.id==='old-diary'));
 f.advance(4*3600000);await f.room.wake({requestId:'second-cycle'});assert.ok(!f.requests[1].newExperienceIds.includes('new-owner'));assert.equal(f.requests[1].sources.find(s=>s.id==='new-owner').contextRole,'earlier-today');assert.equal(f.requests[1].sources.find(s=>s.id==='old-memory').contextRole,'historical-background');
});
test('没有新主人证据时不能声称自定义名称的主人来过，明确的回忆仍可保留',async t=>{
 const f=fixture(t,{room:{diaryEnabled:false,maxDailyCalls:4,minGapMinutes:30}});f.memories([{id:'history',at:'2026-12-01T02:00:00Z',kind:'memory',role:'owner',text:'过去小林陪我画画。'}]);f.behavior(prompt=>({raw:JSON.stringify({activity:'draw',mood:'开心',diary:'小林陪我画画。',sourceIds:['history'],nextWakeMinutes:30}),usage:null}));await assert.rejects(()=>f.room.wake({requestId:'unproven'}),/ROOM_OWNER_EVIDENCE_REQUIRED/);assert.equal(f.commits(),0);
 f.advance(6*60000);f.behavior(()=>({raw:JSON.stringify({activity:'draw',mood:'平静',diary:'想起以前小林陪我画画，今天我自己练习。',sourceIds:['history'],nextWakeMinutes:30}),usage:null}));await f.room.wake({requestId:'past-is-past'});assert.equal(f.commits(),1);
});
test('日记可以引用当天较早的主人原话，但不会把它标成刚到的新消息',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'});f.sources([{id:'morning',at:'2026-12-15T09:00:00+08:00',role:'owner',kind:'owner-self-report',text:'今天练习完我夸了她。'}]);f.behavior(prompt=>({raw:JSON.stringify({activity:'observe',mood:'开心',diary:'小林今天说了鼓励的话，我把它记下来。',sourceIds:['morning'],nextWakeMinutes:240}),usage:null}));await f.room.tick();assert.equal(f.room.status().dailyDiary.status,'saved');assert.equal(f.requests[0].sources[0].originalTime,'2026-12-15T09:00:00+08:00');assert.equal(f.commits(),0);
});
test('同编号来源在请求途中改变也不得结算，日记失败留存重新核验后的资料',async t=>{
 const f=fixture(t);let source={id:'same-id',at:new Date(f.now()-1000).toISOString(),role:'owner',kind:'owner-self-report',text:'最初原话'};f.sources([source]);f.behavior(()=>{source={...source,text:'修订后的原话'};f.sources([source]);return {raw:JSON.stringify({activity:'draw',mood:'平静',diary:'不该结算',sourceIds:['same-id'],nextWakeMinutes:30}),usage:null}});await assert.rejects(()=>f.room.wake({requestId:'changed-during-call'}),/SOURCE_RETRACTED/);assert.equal(f.commits(),0);
});
test('未满足反思门槛时不重复发起成长，回顾不会绕过成长准入',async t=>{
 const f=fixture(t,{room:{diaryEnabled:false,maxDailyCalls:4}});f.sources([{id:'original',at:new Date(f.now()-1000).toISOString(),role:'owner',kind:'owner-self-report',text:'新原话'}]);f.behavior(prompt=>({raw:JSON.stringify({activity:prompt.readOnly?'observe':'draw',mood:'平静',diary:'我继续自己的练习。',sourceIds:['original'],nextWakeMinutes:240,growth:{action:'propose',sourceIds:['original']}}),usage:null}));await f.room.wake({requestId:'growth-once'});assert.ok(f.growth[0]);f.options.readGrowth=()=>({eligibility:{allowed:false,reason:'no_new'}});f.room.close();const service=f.restart();f.advance(4*3600000);await service.wake({requestId:'no-old-growth'});assert.equal(f.growth[1],null);
 f.at('2026-12-15T22:00:00+08:00');await service.wake({requestId:'review-only',kind:'diary'});assert.equal(f.growth[2],null);
});
test('旧的超长活动计划会校正，离线只补资料、不补演活动',async t=>{
 const f=fixture(t,{room:{diaryEnabled:false}});const state=f.room.store.read();state.nextAt=new Date(f.now()+24*3600000).toISOString();f.room.store.write(state);assert.equal((await f.room.tick()).skipped,'not_due');assert.ok(Date.parse(f.room.store.read().nextAt)<=f.now()+6*3600000);assert.equal(f.calls(),0);
 await f.room.wake({requestId:'before-offline'});f.advance(3*86400000);f.settings.save({room:{diaryEnabled:true}});const result=await f.room.tick();assert.equal(result.diary.historical,true);assert.equal(result.fallback,true);assert.equal(f.calls(),1);assert.equal(f.commits(),1);assert.ok(Date.parse(f.room.status().nextAt)>f.now());
});
test('跨午夜完成的日记仍属于目标日期，不能写成第二天的新经历',async t=>{
 const f=fixture(t,{at:'2026-12-15T23:59:50+08:00',room:{quietStart:0,quietEnd:0}});f.behavior(prompt=>{assert.equal(prompt.date,'2026-12-15');f.advance(20000);return {raw:JSON.stringify({activity:'observe',mood:'平静',diary:'回顾指定日期的独处。',sourceIds:[],nextWakeMinutes:240}),usage:null}});await f.room.tick();const diary=f.room.store.read().diaries[0];assert.equal(diary.date,'2026-12-15');assert.equal(diary.historical,true);assert.equal(f.commits(),0);
});
test('关闭日记或房间时，正在进行的日记不写入，也不偷偷生成系统留存',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'});let finish;f.behavior(()=>new Promise(resolve=>{finish=resolve}));const running=f.room.tick();await f.room.tick();assert.equal(f.calls(),1);f.settings.save({room:{diaryEnabled:false}});finish({raw:JSON.stringify({activity:'observe',mood:'平静',diary:'不会保存',sourceIds:[],nextWakeMinutes:30}),usage:null});await running;assert.equal(f.room.store.read().diaries.length,0);assert.equal(f.commits(),0);
});
test('撤销的定时日记不因后台扫描自动重写或再次花费额度',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'});await f.room.tick();const id=f.room.status().dailyDiary.id;f.room.retractDiary({id,reason:'不采用这篇日记'});await f.room.tick();assert.equal(f.calls(),1);assert.equal(f.room.status().dailyDiary.status,'retracted');
});
test('恢复旧房间状态不会把旧来源再次标成新增，完整迁移保留日记用途与已消费游标',async t=>{
 const f=fixture(t,{room:{diaryEnabled:false,maxDailyCalls:4}}),prior=f.room.store.read();f.sources([{id:'once',role:'owner',kind:'owner-self-report',at:new Date(f.now()-1000).toISOString(),text:'这条原话只处理一次'}]);await f.room.wake({requestId:'first'});f.room.store.write(prior);f.advance(4*3600000);await f.room.wake({requestId:'after-old-save'});assert.ok(!f.requests[1].newMaterialIds.includes('once'));
 const current={version:1,character:'coral',attempts:[{id:'daily-2026-12-15',at:'2026-12-15T14:00:00Z',kind:'diary',date:'2026-12-15',purpose:'daily'}],sourceSeen:{once:'a'.repeat(64)}};
 const merged=mergeBudget({version:1,character:'coral',attempts:[]},current,'coral',prior);assert.equal(merged.attempts[0].purpose,'daily');assert.equal(merged.attempts[0].date,'2026-12-15');assert.equal(merged.sourceSeen.once,'a'.repeat(64));
});
test('供应商忽略取消信号时停用仍能收尾，不接受迟到结果或生成假日记',async t=>{
 const f=fixture(t,{at:'2026-12-15T22:00:00+08:00'});let entered;const started=new Promise(r=>entered=r);f.behavior(()=>{entered();return new Promise(()=>{})});const running=f.room.tick();await started;await f.room.close();await assert.rejects(running);assert.equal(f.room.store.read().diaries.length,0);assert.equal(f.commits(),0);
});
test('三十天无人聊天仍能独处生活、每天保存定时日记，预算和身体回执不重复',async t=>{
 const f=fixture(t,{at:'2026-12-01T00:00:00+08:00',room:{maxDailyCalls:3,minGapMinutes:60,quietStart:23,quietEnd:9}});
 for(let hour=0;hour<30*24;hour++){await f.room.tick();f.advance(3600000)}
 const state=f.room.store.read(),diaries=state.diaries.filter(d=>d.entryKind==='daily');assert.equal(diaries.length,30);assert.equal(new Set(diaries.map(d=>d.date)).size,30);assert.ok(diaries.every(d=>d.mode==='character-diary'));assert.equal(f.calls(),90);assert.equal(f.commits(),60);assert.equal(state.interactions.length,0);
 const budget=JSON.parse(fs.readFileSync(path.join(f.home,'body-public/coral/room-budget.json'),'utf8'));const counts={};for(const attempt of budget.attempts){const date=roomDay(Date.parse(attempt.at));counts[date]=(counts[date]||0)+1}assert.ok(Object.values(counts).every(count=>count<=3));
});
