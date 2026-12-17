import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {createPublicRuntime} from '../lib/public-runtime.js'

test('外接 QQ 只记录主人私聊，关闭经历时不落盘正文',t=>{
 const now=Date.now()
 t.mock.method(Date,'now',()=>now)
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'bridge34-'))
 const sample={id:'m1',at:now-1000,channel:'private',role:'owner',text:'你好'}
 const adapter={id:'bridge',character:'demo',version:1,capabilities:['private-history'],status(){return {available:true,capabilities:this.capabilities}},snapshot(){return [sample,...[{role:'assistant'},{revoked:true},{channel:'group'}].map((x,i)=>({...sample,...x,id:'a'+i,at:now}))]}}
 const host={systemPrompt:{},tools:{},webServer:{},effect(){},get(k){if(k==='bodyChatAdapter')return adapter}}
 const runtime=createPublicRuntime(host,{home,character:'demo'})
 runtime.settings.save({qq:{enabled:true,mode:'external'},features:{qq:true,growth:true,body:true},local:{experiences:false}})
 runtime.syncChat()
 assert.deepEqual(runtime.contacts(now).live,{at:now-1000,repair:false})
 assert.equal(runtime.local.read().records.length,0)
})
