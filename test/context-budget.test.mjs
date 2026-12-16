import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {selectContextRecords,contextBytes,clipContextText,fitRoomContext,assertRequestBudget} from '../lib/context-budget.js';
import {createPublicRoom,callRoomModel} from '../lib/public-room.js';import {createPublicConfig} from '../lib/public-config.js';import {defaultState} from '../lib/store.js';
const now=Date.parse('2026-12-16T12:00:00+08:00');
test('相关旧记忆、近期变化、成长引用优先；原始记录不变且投递只带必要字段',()=>{
 const rows=Array.from({length:240},(_,i)=>({id:'r'+i,at:now-(300-i)*60000,role:'assistant',text:'无关背景'.repeat(400),unusedPrivateField:'PRIVATE_SECRET'}));
 rows[0]={...rows[0],text:'星轨水彩教程：我喜欢慢慢练习星轨水彩。',at:now-7*86400000};rows[1]={...rows[1],text:'已经形成的习惯所引用的旧原话'};rows.push({id:'fresh',at:now-1000,role:'owner',contextRole:'new-material',ownerPresence:true,text:'这次想画星轨水彩。'});
 rows.push({id:'revoked',at:now,text:'星轨水彩',revoked:true},{id:'future',at:now+1000,text:'星轨水彩'});
 const raw=JSON.stringify(rows),selected=selectContextRecords(rows,{query:'星轨水彩',now,anchors:['r1'],maxItems:8,maxBytes:6000,maxTextBytes:800});
 assert.ok(selected.some(r=>r.id==='r0'));assert.ok(selected.some(r=>r.id==='r1'));assert.ok(selected.some(r=>r.id==='fresh'));
 assert.ok(!selected.some(r=>['revoked','future'].includes(r.id)));assert.ok(contextBytes(selected)<=6000);assert.equal(JSON.stringify(rows),raw);assert.doesNotMatch(JSON.stringify(selected),/PRIVATE_SECRET/);
});
test('多字节、emoji和JSON转义计入预算；不切坏Unicode；超量请求在调用模型前拒绝',async()=>{
 const text='汐😀\\"\n'.repeat(1000),clipped=clipContextText(text,700);assert.ok(contextBytes(clipped)<=700);assert.ok(!clipped.includes('\uFFFD'));assert.ok(!/[\uD800-\uDBFF]$/.test(clipped));
 assert.throws(()=>assertRequestBudget({system:'固定',messages:[{role:'user',content:[{type:'text',text}]}]},500),/BODY_REQUEST_LIMIT_EXCEEDED/);
 let prepared=0;await assert.rejects(()=>callRoomModel({prepareCall(){prepared++;throw Error('MUST_NOT_PREPARE')}},{},{sources:[],unexpected:'过'.repeat(50000)},new AbortController().signal),/BODY_CONTEXT_LIMIT_EXCEEDED/);assert.equal(prepared,0);
});
test('冗长成长schema去掉文案仍保留约束，过大成长暂缓而不覆盖原记录',()=>{
 const input={sources:[],persona:'人'.repeat(10000),growth:{eligibility:{allowed:true},parameters:{type:'object',properties:{action:{type:'string',enum:['propose'],description:'说明'.repeat(10000)}},required:['action'],additionalProperties:false}}};
 const raw=JSON.stringify(input),result=fitRoomContext(input);assert.equal(result.growth.parameters.properties.action.type,'string');assert.deepEqual(result.growth.parameters.required,['action']);assert.equal(result.growth.parameters.additionalProperties,false);assert.equal(result.growth.parameters.properties.action.description,undefined);assert.ok(contextBytes(result.persona)<=12000);assert.equal(JSON.stringify(input),raw);
 const huge=fitRoomContext({sources:[],growth:{current:'旧'.repeat(30000),eligibility:{allowed:true}}});assert.equal(huge.growth.eligibility.allowed,false);assert.equal(huge.growth.deferredByBudget,true);const core='身份与隐私边界。'.repeat(400);assert.equal(fitRoomContext({sources:[],persona:core}).persona,core);
});
test('完整房间请求遵守48KB：遗漏来源不标已读、不准引用，预算暂缓不偷偷执行成长',async t=>{
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'room-budget-integration-')),settings=createPublicConfig(home,'fixture');settings.save({room:{provider:'fake',model:'fake',quietStart:0,quietEnd:0,maxDailyCalls:12}});
 const body=defaultState(now);body.settings={quietStart:0,quietEnd:0};body.rest.sleeping=false;
 const sources=Array.from({length:200},(_,i)=>({id:'source:'+i,at:now-i*1000,role:'owner',kind:'owner-note',text:'新增绘画记录'.repeat(500),unusedPrivateField:'DO_NOT_SEND'})),original=JSON.stringify(sources),packets=[],growthCalls=[];let invalid=false;
 const llm={
  async prepareCall(config){
   return {config,
    async run(request){
     packets.push(request);const context=JSON.parse(request.messages[0].content[0].text);
     assert.ok(contextBytes({system:request.system,messages:request.messages})<=48000);
     assert.ok(context.sources.length<=20);assert.doesNotMatch(JSON.stringify(context),/DO_NOT_SEND/);
     assert.equal(context.growth.deferredByBudget,true);
     const omitted=sources.find(s=>!context.sources.some(p=>p.id===s.id));
     return {text:JSON.stringify({activity:'observe',mood:'平静',diary:'只回顾已提供的绘画资料。',sourceIds:[invalid?omitted.id:context.sources[0].id],nextWakeMinutes:30,growth:{action:'propose',sourceIds:[context.sources[0].id]}})};
    }
   };
  }
 };
 const room=createPublicRoom({home,character:'fixture',settings,now:()=>now,readBody:()=>body,identity:()=>({name:'虚构角色',owner:'测试用户'}),getModel:()=>llm,readSources:()=>sources,readPersona:()=>'身份'.repeat(20000),readGrowth:()=>({eligibility:{allowed:true},current:'成长'.repeat(30000)}),onComplete:(_r,draft)=>{if(draft)growthCalls.push(draft);return {status:'none'}},commitActivity:()=>{throw Error('NO_ACTIVITY')},writeOwnerNote:()=>{throw Error('NO_NOTE')}});
 t.after(async()=>{await room.close();fs.rmSync(home,{recursive:true,force:true})});
 await room.wake({requestId:'one'});const prompt=JSON.parse(packets[0].messages[0].content[0].text),ledger=JSON.parse(fs.readFileSync(path.join(home,'body-public/fixture/room-budget.json'),'utf8'));
 assert.deepEqual(Object.keys(ledger.sourceSeen).sort(),prompt.sources.map(s=>s.id).sort());assert.equal(growthCalls.length,0);assert.equal(JSON.stringify(sources),original);assert.equal(room.store.read().runs[0].contextBudget.candidateCount,200);
 invalid=true;await assert.rejects(()=>room.wake({requestId:'invalid-ref'}),/ROOM_SOURCE_INVALID/);assert.equal(room.store.read().diaries.length,1);
});
