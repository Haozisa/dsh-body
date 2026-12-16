import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {apply} from '../lib/index.js';import {createPublicConfig} from '../lib/public-config.js';import {createLocalExperiences} from '../lib/local-companion.js';import {loadState,saveState} from '../lib/store.js';
test('公开版宿主全部Body动态层：100轮各5步，未变资料不产生重复正文，工作会话不注入',async t=>{
 let now=Date.parse('2026-12-16T12:00:00+08:00');t.mock.method(Date,'now',()=>now);t.mock.method(globalThis,'fetch',async()=>{throw Error('TEST_NETWORK_FORBIDDEN')});
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-assembled-context-')),character='fixture',sections=[],contexts=[],cleanup=[];
 const host={effect(fn){const off=fn();if(typeof off==='function')cleanup.push(off)},tools:{register(){}},webServer:{register(){return()=>{}}},systemPrompt:{section(spec){sections.push(spec);return()=>{}},context(spec){contexts.push(spec);return()=>{}}}};
 apply(host,{home,character,desktopPassive:true});
 t.after(async()=>{for(const off of cleanup.reverse())await off();fs.rmSync(home,{recursive:true,force:true})});
 const settings=createPublicConfig(home,character);settings.save({features:{persona:true,growth:true}});
 const local=createLocalExperiences(home,character,settings);local.note({text:'我喜欢安静地一起画画。',requestId:'preference'},now-60000);
 const file=path.join(home,'body-public',character,'runtime/surfcore/characters',character,'body/state.json'),body=loadState(file,now);body.settings={...body.settings,quietStart:0,quietEnd:0};body.rest.sleeping=false;saveState(file,body,now);
 const context={agent:{session:{id:'test-chat',header:{agentPreset:'body-public-fixture'}}}},work={agent:{session:{id:'work',header:{agentPreset:'standard'}}}};
 const render=(spec,ctx)=>typeof spec.text==='function'?spec.text(ctx):spec.text;
 const seen=new Set(),perSection=new Map();for(let i=0;i<500;i++){
  const rows=contexts.map(s=>({name:s.name,text:String(render(s,context)||'')}));seen.add(JSON.stringify(rows));for(const row of rows){if(!perSection.has(row.name))perSection.set(row.name,new Set());perSection.get(row.name).add(row.text)}now+=1000;
 }
 assert.equal(seen.size,1,'At least one assembled Body context section changed with time alone');
 for(const spec of [...sections,...contexts])assert.equal(render(spec,work)||'','');
 const summary={steps:500,distinctDynamicSnapshots:seen.size,staticSections:sections.map(s=>({name:s.name,characters:String(render(s,context)||'').length})),dynamicSections:contexts.map(s=>({name:s.name,characters:String(render(s,context)||'').length,distinct:perSection.get(s.name).size})),paidCalls:0};
 if(process.env.BODY_ASSEMBLED_REPORT)fs.writeFileSync(process.env.BODY_ASSEMBLED_REPORT,JSON.stringify(summary,null,2));
});
