import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {createPublicConfig} from '../lib/public-config.js';
import {createPublicRoom} from '../lib/public-room.js';
import {defaultState} from '../lib/store.js';
const measures=[];
for(const [label,count,chars] of [['empty',0,0],['typical',8,120],['saturated-sources',60,1200]]){
 test('自主小窝请求独立且不叠加旧日记：'+label,async t=>{
  const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-request-size-')),character='fixture',settings=createPublicConfig(home,character);
  let now=Date.parse('2026-12-16T12:00:00+08:00'),round=0;
  settings.save({room:{provider:'fake',model:'fake',quietStart:0,quietEnd:0,maxDailyCalls:12,minGapMinutes:30,diaryEnabled:false}});
  const body=defaultState(now);body.rest.sleeping=false;body.settings={...body.settings,quietStart:0,quietEnd:0};
  const requests=[],rows=Array.from({length:count},(_,i)=>({id:'source:'+i,at:now-1000,role:'owner',kind:'owner-note',text:'虚'.repeat(chars)}));
  const llm={async prepareCall(config){return {config,async run(request){
   assert.equal(request.messages.length,1);assert.equal(request.messages[0].role,'user');
   const prompt=JSON.parse(request.messages[0].content[0].text);
   assert.ok(prompt.sources.length<=60);assert.ok(prompt.sources.every(s=>s.text.length<=1200));
   assert.doesNotMatch(JSON.stringify(prompt),/DIARY_PREVIOUS_ROUND_/);
   requests.push({bytes:Buffer.byteLength(JSON.stringify({system:request.system,messages:request.messages})),promptCharacters:request.messages[0].content[0].text.length,messages:request.messages.length,sources:prompt.sources.length});
   return {text:JSON.stringify({activity:'observe',mood:'平静',diary:'DIARY_PREVIOUS_ROUND_'+round,sourceIds:prompt.sources.slice(0,1).map(s=>s.id),nextWakeMinutes:30})};
  }}}};
  const room=createPublicRoom({home,character,settings,now:()=>now,readBody:()=>body,identity:()=>({name:'测试角色',owner:'测试用户'}),readPersona:()=>label==='saturated-sources'?'风'.repeat(4000):'喜欢安静地绘画。',getModel:()=>llm,readSources:()=>rows,writeOwnerNote:()=>{throw Error('UNEXPECTED_NOTE')},commitActivity:()=>{throw Error('UNEXPECTED_ACTIVITY')}});
  t.after(async()=>{await room.close();fs.rmSync(home,{recursive:true,force:true})});
  for(round=0;round<8;round++){await room.wake({requestId:'wake-'+round});now+=31*60000;}
  assert.equal(requests.length,8);assert.equal(room.store.read().diaries.length,8);
  const sizes=requests.map(r=>r.bytes);assert.ok(Math.max(...sizes)-Math.min(...sizes)<3000,'Requests must not accumulate prior request/diary text');
  measures.push({label,turns:8,requests,minBytes:Math.min(...sizes),maxBytes:Math.max(...sizes)});
 });
}
test.after(()=>{const file=process.env.BODY_REQUEST_REPORT;if(file)fs.writeFileSync(file,JSON.stringify({synthetic:true,paidCalls:0,measures},null,2))});
