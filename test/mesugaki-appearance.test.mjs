import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import http from 'node:http';
import {defaultState,saveState,loadState} from '../lib/store.js';
import {applyExperienceGrowth,experienceView,corePersonaProjection} from '../lib/experience-growth.js';
import {projectUiAppearance,assertUiTheme} from '../lib/ui-appearance.js';
import {createBodyPersona} from '../lib/persona-manager.js';
const DAY=86400000;
function fixture({theme='mesugaki',now=Date.now()}={}){
 const external=[{id:'owner-a',role:'owner',scope:'owner',kind:'host-message',at:new Date(now-5*DAY).toISOString(),text:'我们多次讨论了彼此的相处方式。'},{id:'owner-b',role:'owner',scope:'owner',kind:'host-message',at:new Date(now-DAY).toISOString(),text:'今天再次明确表达了对这种相处方式的想法。'}];
 const input={action:'synthesize',requestId:'synthesis',uiTheme:theme,stageTitle:'根据经历形成的阶段',summary:'经历沉淀后的挑衅反差气质。',personaText:'汐从持续相处的独立经历中形成了温柔包容的表达方式，更愿意耐心倾听、主动关心对方的日常并给予适当安抚，同时仍保留原本的身份、记忆连续性以及对当前情境的判断。',reason:'跨时间经历支持这一阶段。',sourceIds:external.map(e=>e.id)};
 const kind=theme==='default'?'ordinary':theme;input.personalityAssessment={kind,stage:'dominant',reason:'本次核心人格体现了这种持续气质。'};const earlier=now-24*3600000;let state=applyExperienceGrowth(defaultState(now-6*DAY),{...input,requestId:'first'},{external,now:earlier}).state;const fresh={id:'owner-c',role:'owner',scope:'owner',kind:'host-message',at:new Date(now-3600000).toISOString(),text:'另一日期的独立新经历确认了相处方式。'};external.push(fresh);state=applyExperienceGrowth(state,{...input,sourceIds:[external[0].id,fresh.id]},{external,now}).state;return {now,external,input,state};
}
const admin=(state,input,now=Date.now())=>applyExperienceGrowth(state,{requestId:'admin-'+input.action+'-'+Math.random(),...input},{now,admin:true}).state;
test('专属外观由显式核心版本选择；短时数值和雌小鬼挑衅反差关键词不触发',()=>{
 const f=fixture(),v=experienceView(f.state,f.now);assert.equal(v.activeUiTheme,'mesugaki');assert.equal(v.uiAppearance.source,'core');assert.equal(v.uiAppearance.lockedNight,true);assert.equal(v.uiAppearance.lockedDay,false);assert.equal(v.corePersona.active.personalityAssessment.kind,'mesugaki');
 const s=structuredClone(f.state);s.selfGrowth.corePersona.history=[];s.selfGrowth.corePersona.active.formationBasis=[];delete s.selfGrowth.corePersona.active.personalityAssessment;s.selfGrowth.corePersona.active.stageTitle='雌小鬼挑衅反差雌小鬼挑衅反差';s.desire=100;s.loneliness=100;s.tendency=100;assert.equal(experienceView(s,f.now).activeUiTheme,'default');
});
test('主题字段仍须满足核心演变的跨时间证据门槛',()=>{
 const f=fixture(),recent=f.external.map((e,i)=>({...e,at:new Date(f.now-(i+1)*60000).toISOString()}));assert.throws(()=>applyExperienceGrowth(defaultState(f.now),f.input,{external:recent,now:f.now}),/GROWTH_CORE_NOT_READY/);
});
test('白名单拒绝无效主题；旧版本未填写字段时兼容普通外观',()=>{
 const f=fixture();assert.throws(()=>applyExperienceGrowth(defaultState(f.now),{...f.input,uiTheme:'../../bad'},{external:f.external,now:f.now}),/GROWTH_UI_THEME_INVALID/);
 const input={...f.input,personalityAssessment:undefined};delete input.uiTheme;const s=applyExperienceGrowth(defaultState(f.now),input,{external:f.external,now:f.now}).state;assert.equal(s.selfGrowth.corePersona.active.personalityAssessment,null);assert.equal(experienceView(s,f.now).activeUiTheme,'default');
 assert.equal(assertUiTheme('mesugaki'),'mesugaki');assert.throws(()=>assertUiTheme('unknown-theme'),/GROWTH_UI_THEME_INVALID/);
});
test('暂停、回退 v0、挂起核心与依据撤销立即解除夜间锁定',()=>{
 const f=fixture();assert.equal(experienceView(admin(f.state,{action:'pause'},f.now),f.now).activeUiTheme,'default');
 assert.equal(experienceView(admin(f.state,{action:'rollback_core',targetVersion:0},f.now),f.now).activeUiTheme,'default');
 const suspended=structuredClone(f.state);suspended.selfGrowth.corePersona.active.suspended=true;assert.equal(experienceView(suspended,f.now).activeUiTheme,'default');
 const revoked=structuredClone(f.state);revoked.selfGrowth.evidence['owner-a'].revoked=true;assert.equal(experienceView(revoked,f.now).activeUiTheme,'default');
});
test('记忆核验过期时主题与实际注入同步回退，不显示失效人格外观',()=>{
 const f=fixture(),s=structuredClone(f.state);s.selfGrowth.evidence['owner-a']={...s.selfGrowth.evidence['owner-a'],kind:'memory',verificationAvailable:true,verifiedAt:new Date(f.now-6*60000).toISOString()};
 assert.equal(corePersonaProjection(s,{privateScope:true,now:f.now}).active,false);assert.equal(experienceView(s,f.now).activeUiTheme,'default');
});
test('主人预览和恢复只改外观；模型不能使用管理覆盖动作',()=>{
 const f=fixture({theme:'default'}),before=structuredClone(f.state.selfGrowth.corePersona);
 assert.throws(()=>applyExperienceGrowth(f.state,{action:'set_ui_theme',theme:'mesugaki',requestId:'forbidden'},{now:f.now}),/GROWTH_ADMIN_REQUIRED/);
 let s=admin(f.state,{action:'set_ui_theme',theme:'mesugaki'},f.now);assert.equal(experienceView(s,f.now).uiAppearance.source,'owner-preview');assert.equal(experienceView(s,f.now).activeUiTheme,'mesugaki');assert.deepEqual(s.selfGrowth.corePersona,before);
 s=admin(s,{action:'set_ui_theme',theme:'default'},f.now);assert.equal(experienceView(s,f.now).activeUiTheme,'default');assert.deepEqual(s.selfGrowth.corePersona,before);
 s=admin(s,{action:'set_ui_theme',theme:'auto'},f.now);assert.equal(experienceView(s,f.now).activeUiTheme,'default');
 assert.throws(()=>admin(s,{action:'set_ui_theme',theme:'wat'},f.now),/GROWTH_UI_THEME_INVALID/);
});
test('覆盖请求幂等；恢复自动跟随与历史版本回退保留各自外观',()=>{
 const f=fixture(),input={action:'set_ui_theme',theme:'default',requestId:'recover-once'},a=applyExperienceGrowth(f.state,input,{now:f.now,admin:true}),b=applyExperienceGrowth(a.state,input,{now:f.now,admin:true});assert.equal(b.duplicate,true);assert.equal(b.state.selfGrowth.timeline.length,a.state.selfGrowth.timeline.length);
 let s=admin(a.state,{action:'set_ui_theme',theme:'auto'},f.now);assert.equal(experienceView(s,f.now).activeUiTheme,'mesugaki');s=admin(s,{action:'rollback_core',targetVersion:0},f.now);assert.equal(experienceView(s,f.now).activeUiTheme,'default');s=admin(s,{action:'rollback_core',targetVersion:2},f.now);assert.equal(experienceView(s,f.now).activeUiTheme,'mesugaki');
});
test('手动预览也不越过暂停、v0 或失效核心保护',()=>{
 const f=fixture({theme:'default'});for(const s of [defaultState(f.now),admin(f.state,{action:'pause'},f.now),admin(f.state,{action:'rollback_core',targetVersion:0},f.now)])assert.equal(experienceView(admin(s,{action:'set_ui_theme',theme:'mesugaki'},f.now),f.now).activeUiTheme,'default');
});
test('主题投影是只读的；公开投影不泄露私人外观或阶段',()=>{
 const f=fixture(),before=JSON.stringify(f.state);experienceView(f.state,f.now);assert.equal(JSON.stringify(f.state),before);assert.deepEqual(projectUiAppearance({growth:f.state.selfGrowth,coreActive:true}),{active:'default',requested:'default',override:'auto',source:'base',reason:'public-scope',lockedNight:false});
});

import {createPublicAssets,PORTRAIT_KEYS} from '../lib/public-assets.js';
import {createHash} from 'node:crypto';
test('公开版五阶随包素材按主题返回，用户主题与默认上传仍优先；新槽位可迁移',async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mesu-assets-')),assets=createPublicAssets(dir,'coral'),sha=b=>createHash('sha256').update(b).digest('hex');
 try{for(const phase of ['calm','stirring','yearning','heat','overflow']){const key='mesugaki/'+phase;assert.ok(PORTRAIT_KEYS.includes(key));const response=assets.response('/body/portrait/'+key+'.png',{displayName:'珊瑚'});assert.equal(response.headers.get('content-type'),'image/png');assert.equal(sha(Buffer.from(await response.arrayBuffer())),sha(fs.readFileSync(new URL('../assets/portraits/'+key+'.png',import.meta.url))))}
 const png=fs.readFileSync(new URL('../assets/portraits/mesugaki/heat.png',import.meta.url));assets.upload({key:'default/calm',base64:png.toString('base64')});assert.equal(sha(Buffer.from(await assets.response('/body/portrait/mesugaki/calm.png',{}).arrayBuffer())),sha(png));
 const custom=fs.readFileSync(new URL('../assets/portraits/mesugaki/overflow.png',import.meta.url));assets.upload({key:'mesugaki/calm',base64:custom.toString('base64')});assert.equal(sha(Buffer.from(await assets.response('/body/portrait/mesugaki/calm.png',{}).arrayBuffer())),sha(custom));assert.throws(()=>assets.upload({key:'../bad',base64:custom.toString('base64')}),/未知/);
 }finally{fs.rmSync(dir,{recursive:true,force:true})}
});
