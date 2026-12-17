import test from 'node:test'
import assert from 'node:assert/strict'
import {defaultState,migrate} from '../lib/store.js'
import {advance,advancePersonalityBlend} from '../lib/engine.js'
import {syncRelationship} from '../lib/relationship-sync.js'
import {distance,relationshipText,sceneBoundary,ownerEvent,latestContact} from '../lib/relationship.js'
import {collectRoomSources} from '../lib/room-autonomy.js'
import {createPublicRuntime} from '../lib/public-runtime.js'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

const now=Date.parse('2026-07-11T15:00:00+08:00'),H=3600000
function old(archetype='natural_sweet'){
 const s=defaultState(now)
 s.lastOwnerContactAt=new Date(now-235*H).toISOString()
 s.personality.archetype=archetype
 s.personality.traitWeights.soft_dependent=45
 s.publicFeatures={body:true,growth:true}
 return s
}
test('升级只补偿一次，保留账本、自定义轴、存档扩展及原始来源',()=>{
 const s=old();s.customData={item:123}
 const original=structuredClone(s)
 const next=syncRelationship(s,now,0,null)
 assert.ok(next.personality.traitWeights.soft_dependent<45)
 const restored=migrate(structuredClone(next),now)
 assert.deepEqual(syncRelationship(restored,now+H,0,null).personality,next.personality)
 delete next.relationshipClock
 next.personality.traitWeights=original.personality.traitWeights
 assert.deepEqual(next,original)
})
test('四类性格有不同倾向，不把等待解释成怨恨',()=>{
 const texts=new Set()
 for(const [style,key] of Object.entries({natural_sweet:'soft_dependent',tsundere:'tsundere',scheming:'gentle_scheming',estranged:'estranged_thorn'})){
  const s=old(style),a=advance(s,now-3*H,now)
  assert.ok(a.personality.traitWeights[key]>=8)
  assert.equal(a.personality.axes.resentment,0)
  texts.add(relationshipText(a,now))
 }
 assert.equal(texts.size,4)
})
test('锁定、暂停、无记录和未来记录不触发补偿',()=>{
 for(const patch of [{personality:{locked:true}},{selfGrowth:{paused:true}},{publicFeatures:{growth:false}},{publicFeatures:{body:false}},{lastOwnerContactAt:null},{lastOwnerContactAt:new Date(now+H).toISOString()}]){
  const s={...old(),...patch},original=structuredClone(s)
  assert.equal(distance(s,now),0)
  assert.deepEqual(syncRelationship(s,now,0,null),original)
 }
 assert.equal(distance({...old(),contactPolicy:{contactHold:{at:now-H}}},now),0)
})
test('重逢后逐步恢复，解释与普通问候区分，不重复结算',()=>{
 const s=syncRelationship(old('tsundere'),now,0,null)
 const live={at:now,repair:false}
 syncRelationship(s,now,0,live)
 assert.match(relationshipText(s,now),/重新联系/)
 const before=structuredClone(s)
 assert.deepEqual(syncRelationship(s,now,now,live),before)
 assert.ok(s.personality.traitWeights.tsundere>15)
 assert.ok(advancePersonalityBlend(s,4,now+4*H).traitWeights.tsundere<s.personality.traitWeights.tsundere)
 syncRelationship(s,now+1,0,{at:now+1,repair:true})
 assert.match(relationshipText(s,now+1),/安慰/)
 assert.equal(relationshipText(s,now+25*H),'')
})
const event=text=>({type:'user/message',time:now,data:{source:{kind:'user'},id:'m1',content:[{type:'text',text}]}})
test('授权原生会话，不依赖轻量经历保存；其他预设与唤醒提示不算主人',t=>{
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'contacts-')),listeners={}
 const runtime=createPublicRuntime({systemPrompt:{},tools:{},webServer:{},on(k,fn){listeners[k]=fn},effect(){},get(){}},{home,character:'demo'})
 runtime.settings.save({local:{experiences:false},features:{growth:true,body:true}})
 t.mock.method(Date,'now',()=>now)
 assert.equal(runtime.settings.read().local.experiences,false)
 const send=(agentPreset,text)=>listeners['session/event']({id:'test',header:{agentPreset}},event(text))
 send('other','抱抱')
 send('body-public-demo','【房间唤醒】提醒')
 assert.equal(runtime.contacts(now).live,null)
 send('body-public-demo','抱抱你')
 assert.deepEqual(runtime.contacts(now).live,{at:now,repair:true})
 assert.equal(ownerEvent({...event('你好'),time:now+1},now),undefined)
})
test('QQ 与原生经历按最新有效时间合并，外部记忆及已撤回记录不作为新联系',()=>{
 const r={at:now-H,role:'owner',scope:'owner',source:'bridge-private',text:'hello'}
 const data=[r,{...r,source:'native-private',at:now-2*H},...[{revoked:true},{external:true},{source:'owner-note'},{role:'assistant'},{scope:'group'}].map(p=>({...r,at:now,...p}))]
 assert.equal(latestContact(data,now,()=>true),now-H)
 assert.equal(latestContact(data,now,x=>x.source==='native-private'),now-2*H)
})
test('跨天按已完成活动分段，失败重试、日记不能缩短间隔，短暂跨午夜不拆分',()=>{
 const r={kind:'activity',finishedAt:now-16*H,status:'completed'}
 assert.match(sceneBoundary({runs:[r,{...r,status:'failed',finishedAt:now-H},{...r,kind:'diary',finishedAt:now-H}]},now),/960分钟/)
 assert.equal(sceneBoundary({runs:[{...r,finishedAt:now-15*H-60000}]},now-15*H+60000),'')
})
test('首次见到的旧动作也只作背景，日记仍可回顾',()=>{
 const opts={room:{},body:{},time:now,date:'2026-07-11',sources:[{id:'old',at:now-4*H,text:'在阳台浇花',role:'owner',kind:'host-message'}]}
 const [source]=collectRoomSources(opts)
 assert.equal(source.contextRole,'earlier-today')
 assert.equal(source.ownerPresence,false)
 assert.equal(collectRoomSources({...opts,readOnly:true})[0].contextRole,'new-material')
})
