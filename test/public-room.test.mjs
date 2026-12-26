import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {createPublicConfig} from '../lib/public-config.js';import {createPublicRoom,callRoomModel,roomGate,normalizeRoom} from '../lib/public-room.js';import {changeLife} from '../lib/local-companion.js';import {loadState} from '../lib/store.js';import {recordActivity} from '../lib/engine.js';import {stopAllRemote} from '../lib/toy-control.js';
const initial=Date.parse('2026-12-13T04:00:00Z');
function fixture(t,character='testfish'){
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'public-room-')),settings=createPublicConfig(home,character);settings.save({room:{provider:'test-provider',model:'test-model'}});let time=initial,body=loadState(home+'/body.json',time),calls=0,commits=0,behavior=null,lastPrompt=null;
 body.rest={sleeping:false};const options={home,character,settings,now:()=>time,readBody:()=>body,identity:()=>({name:character,owner:'测试用户'}),getModel:()=>({}),readSources:date=>[{id:'source:'+character,at:date+'T01:00:00Z',role:'owner',kind:'owner-self-report',text:'我喜欢慢慢画画。'}],writeOwnerNote:input=>({id:'note:'+input.requestId}),commitActivity:async(activity,id,actor)=>{const result=changeLife(body,{action:'activity',activity,requestId:id},{now:time,actor,recordActivity,stopAllRemote});body=result.state;if(!result.duplicate)commits++;return {bodyEventId:body.publicLife.records.find(r=>r.bodyEventId==='local-life:'+id).bodyEventId}},modelCall:async(_llm,_config,prompt,signal)=>{calls++;lastPrompt=prompt;if(behavior)return behavior(prompt,signal);return {raw:JSON.stringify({activity:'draw',mood:'安静专注',diary:'我选择练习一幅小画，想慢慢画好。',sourceIds:['source:'+character],nextWakeMinutes:240}),usage:{inputTokens:110,outputTokens:70}}}};
 const room=createPublicRoom(options);t.after(()=>{room.close();fs.rmSync(home,{recursive:true,force:true})});return {home,room,options,settings,body:()=>body,calls:()=>calls,commits:()=>commits,advance:ms=>time+=ms,behavior:fn=>behavior=fn,lastPrompt:()=>lastPrompt,setBody:next=>body=next};
}
test('通用房间两个不同角色独立结算、引用、目录与回执；重试不会重复调用模型',async t=>{const a=fixture(t,'coral'),b=fixture(t,'pearl');const r=await a.room.wake({requestId:'one'});assert.equal(r.run.status,'completed');assert.equal(a.commits(),1);assert.equal(a.room.status().activityVerified,true);assert.equal(a.room.status().diaryVerified,true);assert.equal(a.room.status().mood.subjective,true);assert.equal((await a.room.wake({requestId:'one'})).duplicate,true);assert.equal(a.calls(),1);assert.equal(a.commits(),1);assert.equal(b.room.status().usedToday,0);assert.equal(b.room.status().diaries.length,0);assert.notEqual(a.room.store.file,b.room.store.file);await assert.rejects(()=>a.room.wake({requestId:'one',kind:'diary'}),/CONFLICT/)});
test('模型编造来源或输出未知活动不会结算；失败也占预算并进入退避',async t=>{const f=fixture(t);f.behavior(()=>({raw:JSON.stringify({activity:'draw',mood:'安静',diary:'引用了不存在的事件',sourceIds:['foreign-private-message'],nextWakeMinutes:30}),usage:null}));await assert.rejects(()=>f.room.wake({requestId:'bad'}),/SOURCE_INVALID/);assert.equal(f.commits(),0);assert.equal(f.room.status().diaries.length,0);assert.equal(f.room.store.read().runs.length,1);assert.equal(f.room.status().gate,'failure_backoff');assert.equal(f.room.status().runs[0].usage,null)});
test('休眠不调用模型；思考中进入休眠会放弃结果与身体结算',async t=>{const f=fixture(t);f.setBody({...f.body(),rest:{sleeping:true}});await assert.rejects(()=>f.room.wake({requestId:'asleep'}),/sleeping/);assert.equal(f.calls(),0);f.setBody({...f.body(),rest:{sleeping:false}});f.behavior(()=>{f.setBody({...f.body(),rest:{sleeping:true}});return {raw:JSON.stringify({activity:'draw',mood:'安静',diary:'想画画',sourceIds:[],nextWakeMinutes:30}),usage:null}});await assert.rejects(()=>f.room.wake({requestId:'sleep-midway'}),/CURRENT_STATE/);assert.equal(f.commits(),0)});
test('关闭自动生活没有后台请求；开启后遵守间隔和共享每日额度',async t=>{const f=fixture(t);assert.equal((await f.room.tick()).skipped,'automatic_disabled');assert.equal(f.calls(),0);f.settings.save({room:{autoEnabled:true,quietStart:0,quietEnd:0,minGapMinutes:30,maxDailyCalls:2}});await f.room.tick();assert.equal(f.calls(),1);assert.equal((await f.room.tick()).skipped,'diary_reserved');for(let i=0;i<12;i++){f.advance(20*60000);await f.room.tick()}assert.equal(f.calls(),1);assert.equal(f.room.status().dailyDiary.reserved,1);await assert.rejects(()=>f.room.wake({requestId:'over-budget'}),/diary_reserved/);f.settings.save({room:{diaryEnabled:false}});await f.room.wake({requestId:'without-reservation'});assert.equal(f.calls(),2)});
test('长时间离线只重新安排下一次，不补演旧活动；时钟倒退不放行',async t=>{const f=fixture(t);f.settings.save({room:{autoEnabled:true,quietStart:0,quietEnd:0}});await f.room.tick();const r=f.room.store.read();r.lastAutoScanAt=new Date(initial).toISOString();f.room.store.write(r);f.advance(3*86400000);assert.equal((await f.room.tick()).skipped,'offline_rescheduled');assert.equal(f.calls(),1);f.advance(-5*86400000);assert.equal((await f.room.tick()).skipped,'clock_reversed');assert.equal(f.calls(),1)});
test('香港安静时段与跨日额度按同一时区计算',t=>{const f=fixture(t);const c=normalizeRoom({provider:'p',model:'m',autoEnabled:true});assert.equal(roomGate(f.room.store.read(),c,{...f.body(),settings:{quietStart:0,quietEnd:0}},Date.parse('2026-12-13T18:00:00Z'),{automatic:true}),'quiet_hours');assert.equal(roomGate(f.room.store.read(),c,f.body(),Date.parse('2026-12-13T04:00:00Z'),{automatic:true}),null);assert.throws(()=>normalizeRoom({maxDailyCalls:0}));assert.throws(()=>normalizeRoom({unknown:true}))});
test('历史日记只给目标日期证据，不给今天身体或心情，不执行活动',async t=>{const f=fixture(t),before=structuredClone(f.body());f.behavior(prompt=>{assert.equal(prompt.date,'2026-12-10');assert.equal('body'in prompt,false);assert.equal('mood'in prompt,false);assert.ok(prompt.sources.every(s=>s.at.startsWith('2026-12-10')));return {raw:JSON.stringify({activity:'observe',mood:'回顾',diary:'这是根据目标日期原话写下的主观回顾。',sourceIds:['source:testfish'],nextWakeMinutes:30}),usage:null}});const r=await f.room.wake({requestId:'old-diary',kind:'diary',date:'2026-12-10'});assert.equal(r.diary.historical,true);assert.deepEqual(f.body(),before);assert.equal(f.room.status().mood,null);assert.equal(f.room.evidence().length,0)});
test('服务重启不重放未提交的决定；已入身体账的崩溃恢复只保存回执',async t=>{const f=fixture(t),r=f.room.store.read();r.runs.push({id:'not-applied',at:new Date(initial).toISOString(),status:'staged',decision:{activity:'draw'}});f.room.store.write(r);const restarted=createPublicRoom(f.options);assert.equal(restarted.store.read().runs[0].status,'interrupted');assert.equal(f.commits(),0);const applied=await f.options.commitActivity('draw','room-applied','room-model'),s=restarted.store.read();s.runs.push({id:'applied',at:new Date(initial).toISOString(),status:'running'});restarted.store.write(s);const again=createPublicRoom(f.options);assert.equal(again.store.read().runs.at(-1).status,'completed');assert.equal(again.store.read().runs.at(-1).activityReceipt,applied.bodyEventId);assert.equal(f.commits(),1);restarted.close();again.close()});
test('模型请求中禁用房间会阻止落账；同时请求不会启动第二轮',async t=>{const f=fixture(t);let resolve;f.behavior(()=>new Promise(r=>{resolve=r}));const pending=f.room.wake({requestId:'pending'});await assert.rejects(()=>f.room.wake({requestId:'other'}),/busy/);f.settings.save({room:{enabled:false}});resolve({raw:JSON.stringify({activity:'draw',mood:'平静',diary:'本轮不应落账',sourceIds:[],nextWakeMinutes:30}),usage:null});await assert.rejects(()=>pending,/CURRENT_STATE/);assert.equal(f.calls(),1);assert.equal(f.commits(),0)});
test('房间纸条和照顾互动幂等、无模型调用；手记撤销停用对应成长依据',async t=>{const f=fixture(t);await f.room.interact({action:'water',requestId:'water'});await f.room.interact({action:'water',requestId:'water'});assert.equal(f.commits(),1);assert.equal(f.calls(),0);assert.equal(f.room.status().interactions.length,1);await f.room.wake({requestId:'diary'});const source=f.room.evidence()[0],body={selfGrowth:{evidence:{[source.id]:source}}};f.room.retractDiary({id:source.id,reason:'这次理解有误'});f.room.reconcile(body);assert.equal(body.selfGrowth.evidence[source.id].revoked,true);assert.equal(f.room.evidence().length,0)});
test('真实SDK流式协议拼装完整文本与宿主用量；未提供用量时保留未知',async()=>{let request;const llm={prepareCall:async config=>({config,async*stream(options){request=options;yield {type:'text-delta',index:0,text:'partial'};yield {type:'block-end',index:0,block:{type:'text',text:'{"activity":"observe"}'}};yield {type:'usage',usage:{inputTokens:10,outputTokens:5}}}})};const result=await callRoomModel(llm,{provider:'p',model:'m',maxOutputTokens:500},{date:'2026-12-13'},new AbortController().signal);assert.equal(result.raw,'{"activity":"observe"}');assert.equal(result.usage.inputTokens,10);assert.equal(request.tools,undefined);assert.equal(request.purpose,'body-public-room')});

test('恢复早期生活存档不会清掉本日已消耗的模型额度',async t=>{const f=fixture(t);f.settings.save({room:{maxDailyCalls:1}});const prior=f.room.store.read();await f.room.wake({requestId:'used-before-restore'});f.room.store.write(prior);assert.equal(f.room.status().usedToday,1);await assert.rejects(()=>f.room.wake({requestId:'after-restore'}),/daily_budget/);assert.equal(f.calls(),1)});

test('身体按时钟休眠也阻止房间花费模型预算，不能只看手动休眠标记',async t=>{
 const f=fixture(t);f.settings.save({room:{autoEnabled:true,quietStart:0,quietEnd:0}});f.advance(12*3600000);
 assert.equal(f.room.status().sleeping,true);assert.equal((await f.room.tick()).skipped,'sleeping');await assert.rejects(()=>f.room.wake({requestId:'scheduled-sleep'}),/sleeping/);assert.equal(f.calls(),0);assert.equal(f.room.status().usedToday,0);
 await f.room.interact({action:'water',requestId:'sleep-care'});assert.equal(f.commits(),0);assert.equal(f.room.status().interactions.length,1);
});

test('模型请求跨入身体休眠时段后不结算、不创建日记，已发生请求仍计预算',async t=>{
 const f=fixture(t);f.advance(11.5*3600000);f.behavior(()=>{f.advance(3600000);return {raw:JSON.stringify({activity:'draw',mood:'平静',diary:'不应结算',sourceIds:[],nextWakeMinutes:240}),usage:null}});
 await assert.rejects(()=>f.room.wake({requestId:'cross-sleep'}),/CURRENT_STATE/);assert.equal(f.commits(),0);assert.equal(f.room.status().diaries.length,0);assert.equal(f.room.store.read().runs.length,1);
});

test('ACP 截断回执不登记活动、日记或成长，重复请求不重复扣账',async t=>{
 const a=fixture(t);
 a.behavior(()=>({raw:'无法继续。<truncated 17283 bytes>'}));
 await assert.rejects(a.room.wake({requestId:'truncated'}));
 assert.equal(a.room.status().diaries.length,0);
 assert.equal(a.commits(),0);
 assert.equal(a.room.status().usedToday,1);
 assert.equal(a.room.store.read().runs.at(-1).status,'failed');
 await a.room.wake({requestId:'truncated'}).catch(()=>{});
 assert.equal(a.calls(),1);
});

test('兴趣选择跨重启、改主意、撤回和成长开关；不额外调用模型',async t=>{
 const f=fixture(t)
 f.settings.save({features:{growth:true}})
 f.options.readSources=()=>[]
 const room=createPublicRoom(f.options)
 t.after(()=>room.close())
 const decide=(activity,extra={})=>f.behavior(()=>({raw:JSON.stringify({activity,sourceIds:[],mood:'安静',diary:'独处了一会。',nextWakeMinutes:120,...extra})}))
 decide('draw',{initiative:'self',revisit:'again'})
 await room.wake({requestId:'one'})
 f.advance(7200000)
 const next=createPublicRoom(f.options)
 t.after(()=>next.close())
 decide('observe',{revisit:'drop',appraisal:{source:'one',sign:1}})
 await next.wake({requestId:'two'})
 assert.equal(f.lastPrompt().choice.revisit,'draw')
 assert.equal(f.lastPrompt().choice.review.id,'one')
 assert.deepEqual(next.store.read().runs.at(-1).appraisal,{source:'one',sign:1})
 f.advance(22*3600000)
 decide('observe',{appraisal:{source:'one',sign:1}})
 await next.wake({requestId:'three'})
 assert.equal(f.lastPrompt().choice.revisit,undefined)
 assert.equal(f.lastPrompt().choice.review,undefined)
 assert.equal(next.store.read().runs.at(-1).appraisal,undefined)
 next.retractDiary({id:'room-diary:two',reason:'撤回'})
 f.settings.save({features:{growth:false}})
 f.advance(7200000)
 await next.wake({requestId:'four'})
 assert.equal(f.lastPrompt().choice.review,undefined)
 assert.equal(f.calls(),4)
 assert.equal(f.commits(),1)
})

test('成长认识影响活动只关联有效版本与回执，不把角色选择当成反馈',async t=>{
 const f=fixture(t)
 f.settings.save({features:{growth:true}})
 const entry={id:'growth-a',version:1,stage:'tentative',injected:true,context:'独处',behavior:'画画'}
 f.options.readViews=()=>({entries:[entry]})
 const room=createPublicRoom(f.options)
 t.after(()=>room.close())
 let i=0
 f.behavior(prompt=>{
  if(i++)entry.version++
  return {raw:JSON.stringify({activity:'draw',sourceIds:[],mood:'开心',diary:'画了几笔。',nextWakeMinutes:90,influencedBy:'growth-a'})}
 })
 const a=await room.wake({requestId:'act1'})
 assert.equal(a.run.choiceLink.receipt,a.run.activityReceipt)
 f.advance(7200000)
 const b=await room.wake({requestId:'act2'})
 assert.equal(f.lastPrompt().choice.previous.length,1)
 assert.equal(b.run.choiceLink,undefined)
 assert.equal(f.body().selfGrowth?.entries?.length||0,0)
})

test('没有偏好打分也能跨周回想；单次受挫不等于长期反感，撤回后不再引用',async t=>{
 const f=fixture(t)
 f.settings.save({features:{growth:true}})
 f.options.readSources=()=>[]
 const room=createPublicRoom(f.options)
 t.after(()=>room.close())
 let time=0
 async function choose(day,activity,extra={}){
  f.advance((day-time)*86400000)
  time=day
  f.behavior(()=>({raw:JSON.stringify({activity,sourceIds:[],initiative:'self',mood:'有点好奇',
   diary:'今天第'+day+'天，换了个角度观察。',nextWakeMinutes:180,...extra})}))
  await room.wake({requestId:'activity-'+day})
  return f.lastPrompt().choice
 }
 await choose(0,'draw',{revisit:'again'})
 const a=await choose(2,'draw',{appraisal:{source:'activity-0',sign:0,summary:'上次没画好，还想试试'}})
 assert.equal(a.review.feeling,'有点好奇')
 assert.match(a.review.event,/第0天/)
 const b=await choose(7,'draw')
 assert.equal(b.experience.patterns[0].earlier.reflection,'上次没画好，还想试试')
 assert.equal(b.experience.patterns[0].stage,'resumed')
 const c=await choose(8,'observe')
 assert.equal(c.experience.patterns[0].stage,'recurring')
 assert.deepEqual(c.tendencies,[])
 room.retractDiary({id:'room-diary:activity-2',reason:'记录失效'})
 const d=await choose(9,'observe')
 assert.equal(d.experience.patterns[0].days,2)
 assert.doesNotMatch(JSON.stringify(d),/上次没画好/)
 assert.equal(f.calls(),5)
})
