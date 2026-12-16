import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {defaultState,migrate,saveState,loadState,readSessions} from '../lib/store.js'
import {advance,settle} from '../lib/engine.js'
import {syncLactation,advanceLactation,releaseMilk} from '../lib/lactation.js'
import {commitEvent,undoLatestEvent} from '../lib/events.js'
const now=Date.parse('2026-11-27T12:00:00+08:00'), H=3600000
const ready=()=>{const s=defaultState(now);s.body.lactation.active=true;s.unlockedItems=['milk_pump'];s.settings={quietStart:0,quietEnd:0};return s}

test('产乳6ml/h，满量封顶；涨奶严格等于储乳比例；敏感不改变产乳',()=>{
  const s=ready(), high=ready();s.body.breasts.sensitivity=10;high.body.breasts.sensitivity=100
  const a=advance(s,now,now+H),b=advance(high,now,now+H)
  assert.equal(a.body.lactation.milkVolume,6);assert.equal(b.body.lactation.milkVolume,6)
  assert.equal(a.body.breasts.fullness,5)
  const full=advance(s,now,now+24*H);assert.equal(full.body.lactation.milkVolume,120);assert.equal(full.body.breasts.fullness,100)
})
test('细碎轮询不改变乳量；暂停保留库存；休眠冻结产乳',()=>{
  let s=ready();const full=advance(s,now,now+H)
  for(let i=0;i<120;i++)s=advance(s,now+i*30000,now+(i+1)*30000)
  assert.ok(Math.abs(s.body.lactation.milkVolume-full.body.lactation.milkVolume)<1e-7)
  s.body.lactation.active=false;const before=s.body.lactation.milkVolume
  s=advance(s,now+H,now+2*H);assert.equal(s.body.lactation.milkVolume,before)
  s.body.lactation.active=true;s.rest.sleeping=true
  s=advance(s,now+2*H,now+3*H);assert.equal(s.body.lactation.milkVolume,before)
})
test('三种释放按速率、时长、敏感度计算且绝不超库存',()=>{
  for(const [action,expected] of [['mammary',10],['express',20],['feeding',15]]){
    const s=ready();s.body.lactation.milkVolume=120;s.body.breasts.sensitivity=50
    const r=releaseMilk(s,{action,durationMin:10},now)
    assert.equal(r.releasedMl,expected);assert.equal(s.body.breasts.fullness,(120-expected)/120*100)
  }
  const low=ready(),high=ready();low.body.lactation.milkVolume=high.body.lactation.milkVolume=100
  low.body.breasts.sensitivity=0;high.body.breasts.sensitivity=100
  assert.equal(releaseMilk(low,{durationMin:10},now).releasedMl,10)
  assert.equal(releaseMilk(high,{durationMin:10},now).releasedMl,30)
  high.body.lactation.milkVolume=2
  assert.equal(releaseMilk(high,{durationMin:10},now).releasedMl,2)
  assert.equal(high.body.breasts.fullness,0)
  assert.equal(releaseMilk(high,{durationMin:10},now).releasedMl,0)
  assert.throws(()=>releaseMilk(high,{durationMin:0},now),/INVALID_DURATION/)
})
test('跨日有效排乳缓慢成长，一天最多.25，上限12；空排不成长',()=>{
  const s=ready();s.body.breasts.sensitivity=50
  const perform=t=>{s.body.lactation.milkVolume=120;return releaseMilk(s,{durationMin:10},t)}
  perform(now);perform(now+H);assert.equal(s.body.lactation.productionRate,6)
  perform(now+24*H);perform(now+25*H);assert.equal(s.body.lactation.productionRate,6.25)
  s.body.lactation.milkVolume=0;releaseMilk(s,{durationMin:10},now+48*H)
  assert.equal(s.body.lactation.productionRate,6.25)
  for(let i=3;i<40;i++)perform(now+i*24*H)
  assert.equal(s.body.lactation.productionRate,12)
})
test('72小时未有效排乳后缓慢回落，最低6，不能靠切换开关或敏感度刷速率',()=>{
  const s=ready();s.body.lactation.productionRate=8;s.body.lactation.lastEffectiveReleaseAt=new Date(now).toISOString()
  advanceLactation(s,now,now+72*H);assert.equal(s.body.lactation.productionRate,8)
  advanceLactation(s,now+72*H,now+96*H);assert.equal(s.body.lactation.productionRate,7.8)
  advanceLactation(s,now+96*H,now+1000*H);assert.equal(s.body.lactation.productionRate,6)
})
test('旧版3.5速率迁移，保留开关/库存/容量；清除脱离库存的涨奶',()=>{
  const old=ready();old.body.lactation={active:true,milkVolume:24,capacity:120,productionRate:3.5};old.body.breasts.fullness=95
  const s=migrate(old,now);assert.equal(s.body.lactation.productionRate,6);assert.equal(s.body.lactation.milkVolume,24)
  assert.equal(s.body.breasts.fullness,20);assert.equal(s.body.lactation.active,true)
})
test('乳交走同一释放函数，其他亲密不会凭空排乳',()=>{
  const s=ready();s.body.breasts.sensitivity=50;s.body.lactation.milkVolume=80
  const a=settle(s,{kinds:['mammary'],durationMin:10},now)
  assert.equal(a.record.lactationRelease.releasedMl,10);assert.equal(a.state.body.lactation.milkVolume,70)
  const b=settle(s,{kinds:['vaginal'],durationMin:10},now)
  assert.equal(b.state.body.lactation.milkVolume,80)
})
test('独立榨乳持久化、重复不扣乳不成长、撤销恢复库存与成长且不污染性交次数',()=>{
  const root=fs.mkdtempSync(path.join(os.tmpdir(),'xi-milk-event-'))
  try{
    const F={state:path.join(root,'state.json'),sessions:path.join(root,'sessions.jsonl')},s=ready()
    s.body.lactation.milkVolume=80;s.body.breasts.sensitivity=50;saveState(F.state,s,now)
    const event={eventId:'milk-test',lactationOnly:true,milkAction:'express',milkDurationMin:10}
    const a=commitEvent(F,event,now)
    assert.equal(a.record.lactationRelease.releasedMl,20);assert.deepEqual(a.state.stats,s.stats)
    assert.equal(a.state.body.lactation.milkVolume,60);assert.equal(a.state.sceneOutbox?.length||0,0)
    assert.equal(commitEvent(F,event,now).duplicate,true)
    assert.equal(readSessions(F.sessions,20).length,1)
    const after=undoLatestEvent(F,'milk-test',now)
    assert.equal(after.body.lactation.milkVolume,80);assert.equal(after.body.lactation.totalReleasedMl,0)
  }finally{assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir())+path.sep));fs.rmSync(root,{recursive:true,force:true})}
})
