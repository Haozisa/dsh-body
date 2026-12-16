import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import vm from 'node:vm'
import {defaultState,saveState,loadState} from '../lib/store.js'
import {advance,settle,organLines,tightnessState,TIGHTNESS_RULES} from '../lib/engine.js'
import {commitEvent,undoLatestEvent,proposeEvent} from '../lib/events.js'
const H=3600000,now=Date.parse('2026-11-28T12:00:00+08:00')
const ready=()=>{const s=defaultState(now);s.settings={quietStart:0,quietEnd:0};s.body.cunt.tightness=90;return s}
test('只有明确阴道使用降低紧致度，非阴道类型及未知类型不扣值',()=>{
 for(const kind of ['oral','anal','mammary','handjob','selfplay','other','unknown'])assert.equal(settle(ready(),{kinds:[kind],intensity:5},now).state.body.cunt.tightness,90)
 const mixed=settle(ready(),{kinds:['vaginal','oral','vaginal'],intensity:3,orgasms:9},now)
 assert.ok(Math.abs(mixed.state.body.cunt.tightness-83.4)<1e-8)
 assert.equal(settle(ready(),{kinds:['vaginal'],intensity:3,orgasms:0},now).state.body.cunt.tightness,mixed.state.body.cunt.tightness)
 assert.equal(settle(ready(),{},now).state.body.cunt.tightness,90)
})
test('紧致度随时间恢复，睡眠也恢复；累计次数不降低恢复上限',()=>{
 const s=ready();s.body.cunt.tightness=70;s.stats.sessions=1000
 assert.ok(Math.abs(advance(s,now,now+H).body.cunt.tightness-70.9)<1e-7)
 s.rest.sleeping=true;const recovered=advance(s,now,now+H)
 assert.ok(Math.abs(recovered.body.cunt.tightness-70.9)<1e-7);assert.equal(recovered.desire,s.desire);assert.equal(recovered.loneliness,s.loneliness)
 s.body.cunt.tightness=99.5;assert.equal(advance(s,now,now+H).body.cunt.tightness,100)
 s.body.cunt.tightness=100;assert.equal(advance(s,now,now+24*H).body.cunt.tightness,100)
})
test('自然恢复不抬高低值到旧下限；分钟与小时推进一致',()=>{
 const s=ready();s.rest.sleeping=true;s.body.cunt.tightness=10
 const whole=advance(s,now,now+H);let minute=s
 for(let i=0;i<60;i++)minute=advance(minute,now+i*60000,now+(i+1)*60000)
 assert.ok(Math.abs(whole.body.cunt.tightness-10.9)<1e-8);assert.ok(Math.abs(whole.body.cunt.tightness-minute.body.cunt.tightness)<1e-8)
 const low=ready();low.body.cunt.tightness=2;assert.equal(settle(low,{kinds:['vaginal'],intensity:5},now).state.body.cunt.tightness,0)
})
test('四档标签仅看紧致度，身体提示词与档位相同',()=>{
 for(const [value,stage,label]of [[100,0,'很紧'],[88,0,'很紧'],[87.9,1,'较紧'],[78,1,'较紧'],[77.9,2,'较松'],[68,2,'较松'],[67.9,3,'很松'],[0,3,'很松']]){
  assert.equal(tightnessState(value).stage,stage);assert.equal(tightnessState(value).label,label)
  const s=ready();s.body.cunt.tightness=value;assert.ok(organLines(s,now)[0].includes(label))
 }
 assert.equal(TIGHTNESS_RULES.recoveryPerHour,0.9)
})
test('候选不扣值；确认幂等只扣一次；撤销恢复，历史补记不改当前瞬态',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'body-tightness-')),F={state:path.join(dir,'state.json'),sessions:path.join(dir,'sessions.jsonl')}
 try{
  saveState(F.state,ready(),now);proposeEvent(F,{kinds:['vaginal'],intensity:3},['message-v'],now);assert.equal(loadState(F.state,now).body.cunt.tightness,90)
  const event={eventId:'vaginal-once',kinds:['vaginal'],intensity:3,orgasms:2}
  const a=commitEvent(F,event,now);assert.ok(Math.abs(a.state.body.cunt.tightness-83.4)<1e-8)
  assert.equal(commitEvent(F,event,now).duplicate,true);assert.ok(Math.abs(loadState(F.state,now).body.cunt.tightness-83.4)<1e-8)
  undoLatestEvent(F,event.eventId,now);assert.equal(loadState(F.state,now).body.cunt.tightness,90)
  const old=commitEvent(F,{eventId:'historical-v',kinds:['vaginal'],intensity:5,occurredAt:new Date(now-H).toISOString()},now);assert.equal(old.state.body.cunt.tightness,90)
 }finally{assert.ok(path.resolve(dir).startsWith(path.resolve(os.tmpdir())+path.sep));fs.rmSync(dir,{recursive:true,force:true})}
})
function renderer(data){
 let plugin,view,index=0;const values=[]
 const React={Fragment:'fragment',createElement:(tag,props,...children)=>typeof tag==='function'?tag(props||{}):({tag,props:props||{},children:children.flat(Infinity)}),useState(initial){const i=index++;if(!(i in values))values[i]=i===0?data:initial==='overview'?'body_equip':typeof initial==='function'?initial():initial;return[values[i],next=>{values[i]=typeof next==='function'?next(values[i]):next}]},useRef:value=>({current:value}),useEffect(){}}
 const window={__ModuleLoader__:{load(config){plugin=config.factory(()=>React)}}}
 vm.runInNewContext(fs.readFileSync(new URL('../lib/client.bundle.js',import.meta.url),'utf8'),{window,console,Date,Math,Number,localStorage:{getItem:()=> 'light'}})
 plugin.apply({slots:{inject(_n,f){f()},register(meta,component){if(meta.name==='main')view=component}}})
 return()=>{index=0;return view()}
}
function nodes(tree){const all=[];const visit=n=>{if(!n||typeof n!=='object')return;all.push(n);n.children?.forEach(visit)};visit(tree);return all}
test('真实React视图的部位图片不受湿润度、敏感度和装备影响；预览不覆盖实时卡片',()=>{
 const data=ready(),render=renderer(data);data.equipment=['vibrator','butterfly'];
 for(const [tight,stage]of [[90,0],[83,1],[73,2],[50,3]])for(const wet of [0,100]){
  data.body.cunt.tightness=tight;data.body.cunt.wetness=wet;data.body.cunt.sensitivity=100-wet
  const all=nodes(render()),card=all.find(n=>n.props['data-organ']==='0'),contents=nodes(card)
  assert.ok(contents.some(n=>n.tag==='img'&&n.props.src==='/body/organ/cunt_stage'+stage+'.png'))
  assert.ok(contents.flatMap(n=>n.children).includes(tightnessState(tight).label))
 }
 data.body.cunt.tightness=90;let card=nodes(render()).find(n=>n.props['data-organ']==='0')
 const dots=nodes(card).filter(n=>n.tag==='button'&&String(n.props.className).includes('xi-organ-dot'));dots[3].props.onClick({stopPropagation(){}})
 card=nodes(render()).find(n=>n.props['data-organ']==='0');assert.ok(nodes(card).some(n=>n.tag==='img'&&n.props.src==='/body/organ/cunt_stage0.png'))
})
