import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {apply} from '../lib/index.js'
import {roomView,sceneView} from '../lib/tool-views.js'

function collect(view,data,detail){
  let offset=0,rows=[]
  do {
    const result=JSON.parse(view(data,{detail,offset,limit:10}))
    rows.push(...result.items)
    assert(result.nextOffset===null || result.nextOffset>offset)
    offset=result.nextOffset
  }while(offset!==null)
  return rows
}
test('长历史只按需读取，活动 ID、原始快照与每一页都可核对',()=>{
  const intents=Array.from({length:500},(_,n)=>({id:'id'+n,summary:'测试记录😀'.repeat(20)}))
  intents[45].summary='超长单条'.repeat(900)
  const s={revision:5,active:{id:'id499'},scene:{kind:'idle'},counts:{activity:2},intents,pending:[],tasks:{first:{at:1},second:{at:2}}}
  intents.at(-1).opportunityId='live'
  const saved=structuredClone(s),summary=sceneView(s)
  assert(Buffer.byteLength(summary)<3000)
  assert.equal(JSON.parse(summary).active.opportunityId,'live')
  assert.deepEqual(collect(sceneView,s,'intents'),[...intents].reverse())
  assert.deepEqual(collect(sceneView,s,'tasks').map(r=>r.id),['second','first'])
  assert.deepEqual(JSON.parse(sceneView(s,{detail:'full'})),saved)
  assert.deepEqual(s,saved)
})
test('房间沿用最新在前的顺序，默认不带日记原文，完整模式保留原始回执',()=>{
  const room={diaries:[{text:'最新'},{text:'先前'}],receipts:[{id:'one'}],remainingToday:2,dailyDiary:{status:'saved'}}
  const brief=JSON.parse(roomView(room))
  assert.equal(brief.remainingToday,2);assert.equal(brief.diaries,undefined)
  assert.deepEqual(collect(roomView,room,'diaries'),room.diaries)
  assert.deepEqual(JSON.parse(roomView(room,{detail:'full'})),room)
})
test('注册工具保留旧身体详情、统计及私聊范围，外部小窝开启后可分类查询',async t=>{
  const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-views-')),tools=new Map(),cleanup=[]
  t.after(()=>{cleanup.reverse().forEach(fn=>fn());fs.rmSync(home,{recursive:true,force:true})})
  const character='demo',runtime=path.join(home,'body-public',character,'runtime')
  apply({bodyRoomAdapter:{version:1,character,home:runtime,roomDir:home},
    effect(fn){const close=fn();if(typeof close==='function')cleanup.push(close)},
    tools:{register(tool){tools.set(tool.name,tool)}},webServer:{register(){return ()=>{}}},
    systemPrompt:{section(){return ()=>{}},context(){return ()=>{}}}
  },{home,character,desktopPassive:true,features:{room:true},adapters:{roomRoot:home}})
  const context={agent:{session:{id:'ordinary-private',header:{agentPreset:'body-public-demo'}}}}
  const call=(tool,detail)=>tools.get(tool).execute({detail},context)
  const summary=await call('body_status'),brief=await call('body_status','brief'),full=await call('body_status','full')
  assert(summary.length<brief.length);assert.match(full,/人生记录/);assert.match(brief,/近期体感/)
  const scene=JSON.parse(await call('body_scene_status','full'))
  assert.deepEqual(JSON.parse(await call('body_scene_status','intents')).items,scene.intents.slice(-4).reverse())
  for(const name of ['body_scene_status','body_room_status','body_status']){
    await assert.rejects(()=>tools.get(name).execute({detail:'full'},{agent:{session:{header:{agentPreset:'standard'}}}}),/PRIVATE_SCOPE/)
  }
})
