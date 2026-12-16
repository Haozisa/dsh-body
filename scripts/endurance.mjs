import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import assert from 'node:assert/strict';import {pathToFileURL} from 'node:url';
import {createPublicConfig} from '../lib/public-config.js';import {createPublicRoom} from '../lib/public-room.js';
import {createLocalExperiences,changeLife} from '../lib/local-companion.js';import {createCompanionBrain} from '../lib/companion-brain.js';
import {createMemoryWriter} from '../lib/memory-writeback.js';import {memorySnapshot} from '../lib/memory-snapshot.js';
import {applyExperienceGrowth,experienceProjection} from '../lib/experience-growth.js';
import {loadState} from '../lib/store.js';import {recordActivity} from '../lib/engine.js';import {stopAllRemote} from '../lib/toy-control.js';

// Virtual time, synthetic evidence, deterministic model fixture; no account or network.
export async function runEndurance(){
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-endurance-')),character='endurance',settings=createPublicConfig(home,character),start=Date.parse('2026-10-01T00:00:00Z'),halfHour=1800000;
 let time=start,calls=0,commits=0,restarts=0,failures=0,growthApplied=0,growthDeferred=0,revoked=false,room,brain,writer,mode='success';
 let body=loadState(home+'/body.json',time);body.rest={sleeping:false};
 const local=createLocalExperiences(home,character,settings),seed=local.note({text:'我们约好慢慢练画小花，不必急于画好。',requestId:'seed'},time);
 settings.save({features:{memory:true,persona:true},memoryWrite:{body:true,room:true,growth:true},room:{provider:'fixture',model:'fixture',autoEnabled:true,quietStart:1,quietEnd:9,maxDailyCalls:2,minGapMinutes:240}});
 const externalFile=path.join(home,'external-memory.json');fs.writeFileSync(externalFile,'{}');
 const adapter={version:2,id:'file-backed-fixture',character,capabilities:{write:true,idempotent:true},async write(event){const db=JSON.parse(fs.readFileSync(externalFile));if(db[event.eventId])assert.deepEqual(db[event.eventId],event);else db[event.eventId]=event;fs.writeFileSync(externalFile,JSON.stringify(db));return {status:'accepted',eventId:event.eventId,ref:'file:'+event.eventId}}};
 const options={home,character,settings,now:()=>time,readBody:()=>body,identity:()=>({name:'测试大肥鱼',owner:'测试用户'}),getModel:()=>({}),readSources:date=>brain.sources().filter(s=>s.at?.startsWith(date)),readMemories:()=>brain.memories(),readPersona:()=>experienceProjection(body,{privateScope:true,now:time}).text,readGrowth:()=>null,
  commitActivity:async(activity,id,actor)=>{const result=changeLife(body,{action:'activity',activity,requestId:id},{now:time,actor,recordActivity,stopAllRemote});body=result.state;if(!result.duplicate)commits++;return {bodyEventId:'local-life:'+id}},
  modelCall:async(_llm,_config,prompt)=>{calls++;assert.ok(!revoked||!prompt.sources.some(s=>s.id===seed.id));if(mode==='failure'){failures++;throw Error('SIMULATED_NETWORK_FAILURE')};const source=prompt.sources.find(s=>s.id===seed.id),decision={activity:prompt.rules.includes('activity必须为observe')?'observe':'draw',mood:'平静地练习',diary:'今天慢慢练习画一朵小花。',sourceIds:source?[source.id]:[],nextWakeMinutes:240,...(source?{growth:{action:'propose',requestId:'growth-'+calls,title:'慢慢分享过程',understanding:'分享练习的过程让我更自在。',behavior:'有机会时分享一幅小画',context:'日常交流',sourceIds:[source.id]}}:{})};return {raw:JSON.stringify(decision),usage:{inputTokens:180,outputTokens:80}}},
  onComplete:async(run,draft)=>{if(!draft)return {status:'none'};try{const result=applyExperienceGrowth(body,{...draft,requestId:'room-growth-'+run.id},{now:time,external:brain.evidence()});body=result.state;growthApplied++;return {status:'applied',id:result.id}}catch(error){growthDeferred++;return {status:'deferred',reason:String(error.message)}}}};
 const boot=()=>{room=createPublicRoom(options);brain=createCompanionBrain({character,settings,local,readBody:()=>body,readRoom:()=>room.store.read(),now:()=>time});writer=createMemoryWriter({home,character,settings,now:()=>time,snapshot:()=>memorySnapshot({body,brain,room:room.store.read(),now:time}),getAdapter:()=>adapter});writer.scan()};
 const stop=()=>{room?.close();writer?.close()};const skipped={};let offlineRescheduled=false,rollbackBlocked=false;
 try{
  boot();
  for(let step=0;step<30*48;step++){
   time=start+step*halfHour;const day=Math.floor(step/48);
   if(day>=10&&day<13)continue; // Three days offline: no catch-up model runs.
   mode=day===8?'failure':'success';
   if(step===7*48||step===14*48||step===21*48||step===28*48){stop();body=structuredClone(body);boot();restarts++}
   if(step===16*48){const prior=time;time-=7*86400000;assert.equal((await room.tick()).skipped,'clock_reversed');time=prior;rollbackBlocked=true}
   if(step===18*48){local.retract({id:seed.id,reason:'测试撤销'},time);brain.reconcile(body);revoked=true;assert.equal(brain.search({sourceId:seed.id}).records.length,0);assert.doesNotMatch(experienceProjection(body,{privateScope:true,now:time}).text,/分享练习的过程让我更自在/)}
   body.rest={sleeping:day===5};
   const before=calls;let result;try{result=await room.tick()}catch(error){assert.match(error.message,/SIMULATED_NETWORK_FAILURE/)}
   if(result?.skipped){skipped[result.skipped]=(skipped[result.skipped]||0)+1;if(result.skipped==='offline_rescheduled')offlineRescheduled=true}
   if(step===13*48){assert.equal(calls,before,'resume must not replay offline activities');assert.ok(Date.parse(room.status().nextAt)>time,'offline plan must be rescheduled even during quiet hours');offlineRescheduled=true}
   assert.ok(calls-before<=1,'tick must not replay offline backlog');assert.ok(room.status().usedToday<=2,'daily budget exceeded');
   if(result?.run){const replay=await room.wake({requestId:result.run.id,automatic:true,kind:result.run.kind,date:result.run.date});assert.equal(replay.duplicate,true);assert.equal(calls-before,1)}
   writer.scan();await writer.flush();
  }
  const disk=JSON.parse(fs.readFileSync(externalFile)),events=Object.values(disk),runs=room.store.read().runs;
  assert.ok(calls>=35&&calls<=60);assert.ok(commits>10);assert.ok(growthApplied>0);assert.ok(failures>0);assert.ok(restarts===4&&offlineRescheduled&&rollbackBlocked,JSON.stringify({restarts,offlineRescheduled,rollbackBlocked}));
  const daily=room.store.read().diaries.filter(d=>d.entryKind==='daily'),fallbacks=daily.filter(d=>d.mode==='evidence-fallback');assert.ok(daily.length>=26);for(const d of fallbacks)assert.ok(!events.some(e=>e.sourceId===d.id),'system fallback must not be written as character memory');
  assert.ok(events.some(e=>e.category==='room'));assert.ok(events.some(e=>e.category==='growth'));assert.ok(events.some(e=>e.category==='growth'&&e.operation==='retract'));
  assert.equal(new Set(runs.map(r=>r.id)).size,runs.length);assert.equal(new Set(events.map(e=>e.eventId)).size,events.length);
  return {passed:true,clock:'virtual',simulatedDays:30,realElapsedDays:0,paidModelCalls:0,qqMessagesSent:0,modelFixtureCalls:calls,dailyDiaryEntries:daily.length,systemFallbackEntries:fallbacks.length,bodyCommits:commits,restarts,simulatedFailedCalls:failures,growthApplied,growthDeferred,sourceRevocationPropagated:true,externalFileReceipts:events.length,offlineRescheduled,clockRollbackBlocked:rollbackBlocked,skipped};
 }finally{stop();fs.rmSync(home,{recursive:true,force:true})}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){try{console.log(JSON.stringify(await runEndurance(),null,2))}catch(error){console.error(error);process.exitCode=1}}
