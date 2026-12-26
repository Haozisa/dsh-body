import test from 'node:test'
import assert from 'node:assert/strict'
import {roomChoice} from '../lib/room-choice.js'

test('相同活动不同体验、跨日形成、反例消退、撤回、无回执与受托排除',()=>{
 const room={runs:[],diaries:[]}
 let now=Date.UTC(2026,0,1)
 function add(id,extra){
   room.runs.push({id,status:'completed',kind:'activity',finishedAt:new Date(now).toISOString(),date:new Date(now).toISOString().slice(0,10),...extra})
   room.diaries.push({runId:id,mode:'character-diary',sourceIds:[]})
 }
 function vote(id,sign){
   add(id,{activity:'game',activityReceipt:'local-life:room-'+id,independent:true})
   now+=3600000
   add('vote'+id,{activity:'observe',appraisal:{source:id,sign}})
 }
 const view=()=>roomChoice(room,now,true).tendencies
 vote('a',1);vote('b',1)
 now+=4*86400000;vote('c',1)
 assert.deepEqual(view(),[])
 now+=4*86400000;vote('d',1)
 assert.deepEqual(view(),[{activity:'game',sign:1}])
 room.diaries[1].retracted=true
 assert.deepEqual(view(),[{activity:'game',sign:1}])
 room.diaries[1].retracted=false
 for(const [row,key,value] of [[room.diaries[5],'retracted',true],[room.runs[4],'independent',false],[room.runs[6],'activityReceipt','wrong']]){
   const old=row[key];row[key]=value;assert.deepEqual(view(),[]);row[key]=old
 }
 assert.deepEqual(roomChoice(room,now,false).tendencies,[])
 now+=86400000;vote('e',-1)
 assert.deepEqual(view(),[])
 for(const r of room.runs)if(r.appraisal)r.appraisal.sign=-1
 assert.deepEqual(view(),[{activity:'game',sign:-1}])
})

import {installPersonaOwner} from '../lib/persona-manager.js'
import {choiceText} from '../lib/room-choice.js'
test('独处偏好仅进入启用成长的授权私聊，关闭后消失',t=>{
 let prompt,enabled=true,reads=0
 const clean=[]
 const ctx={effect(fn){clean.push(fn())},systemPrompt:{section(){return ()=>{}},context(c){prompt=c.text;return ()=>{}}}}
 t.after(()=>clean.reverse().forEach(fn=>fn()))
 installPersonaOwner(ctx,{dynamic:()=>'已有性格'},{
  privateScope:c=>c.private,allowDynamic:()=>enabled,
  readChoices:()=>{reads++;return choiceText({tendencies:[{activity:'draw',sign:1}]})}
 })
 assert.equal(prompt({private:false}),'')
 assert.match(prompt({private:true}),/已有性格[\s\S]*喜欢画画/)
 enabled=false
 assert.equal(prompt({private:true}),'')
 assert.equal(reads,1)
})
