import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';
import {createRoomHome,roomName} from '../lib/public-room-home.js';
import {createPublicConfig} from '../lib/public-config.js';
function fixture(t,{legacy=false}={}){
 const home=fs.mkdtempSync(path.join(os.tmpdir(),'body-home-')),character='demo',cwd=home+'/body-public/demo/runtime/surfcore/characters/demo/body/room',presetId='body-public-demo';fs.mkdirSync(cwd,{recursive:true});
 const settings=createPublicConfig(home,character),rows=new Map(),workspace={workspaceId:'own-workspace',path:cwd,title:'room',sessionIds:[]},counts={workspaces:0,sessions:0,renames:0};let exists=false,renameFailure=false;
 class ApiSessionNotFound extends Error{}
 const workspaces={async create(){counts.workspaces++;exists=true;return {workspace:structuredClone(workspace),created:counts.workspaces===1}},async rename({title}){workspace.title=title;return {workspace}}};
 const sessions={async inspect(id){if(!rows.has(id))throw new ApiSessionNotFound();return structuredClone(rows.get(id))},async create({sessionId,agentPreset}){assert.ok(!rows.has(sessionId));counts.sessions++;rows.set(sessionId,{meta:{id:sessionId,cwd,agentPreset},events:[]});workspace.sessionIds.push(sessionId);return {sessionId}},async rename({sessionId,title}){if(renameFailure)throw Error('TITLE_STORAGE_TEMPORARY_FAILURE');counts.renames++;rows.get(sessionId).title=title;rows.get(sessionId).events.push({type:'title',title});return {title}}};
 const registry={archivedSessionIds:[],get:()=>({attachSession:async id=>workspace.sessionIds.push(id)})};
 const make=()=>createRoomHome({home,character,cwd,presetId,settings,service:name=>({workspaceController:workspaces,sessionController:sessions,workspaceRegistry:registry})[name]});
 if(legacy){const id='body-public-demo-legacy';rows.set(id,{meta:{id,cwd,agentPreset:presetId},events:[{type:'user/message',text:'保留原话'}]});workspace.sessionIds.push(id)}
 const f={home,cwd,registry,settings,make,rows,workspace,counts,get exists(){return exists},failRename(value){renameFailure=value}};t.after(()=>fs.rmSync(home,{recursive:true,force:true}));return f;
}
test('启用自动建窝，30次并发、重启及反复启用共用一个会话',async t=>{const f=fixture(t),a=f.make();const results=await Promise.all(Array.from({length:30},()=>a.ensure()));assert.equal(f.counts.sessions,1);assert.equal(new Set(results.map(r=>r.sessionId)).size,1);assert.equal(f.workspace.title,'大肥鱼的小窝');assert.equal(results[0].sessionTitle,'大肥鱼 · 大肥鱼的小窝');a.close();assert.equal((await f.make().ensure()).sessionId,results[0].sessionId);f.settings.save({room:{enabled:false}});assert.equal((await f.make().ensure()).status,'disabled');f.settings.save({room:{enabled:true}});await f.make().ensure();assert.equal(f.counts.sessions,1)});
test('角色改名与自定义窝名更新原有标题，清空恢复跟随，存档规则兼容',async t=>{const f=fixture(t),a=f.make(),first=await a.ensure();f.settings.save({displayName:'小海'});const renamed=await a.ensure();assert.equal(renamed.sessionId,first.sessionId);assert.equal(renamed.title,'小海的小窝');f.settings.save({room:{name:' 月光屋 '}});assert.equal((await a.ensure()).workspaceTitle,'月光屋');f.settings.save({room:{name:''}});assert.equal((await a.ensure()).title,'小海的小窝');assert.equal(f.counts.sessions,1);assert.throws(()=>f.settings.save({room:{name:'x'.repeat(61)}}));assert.throws(()=>f.settings.save({room:{name:'<script>'}}));assert.equal(roomName({displayName:'大肥鱼',room:{}}),'大肥鱼的小窝')});
test('旧版专属会话优先复用且保留全部对话，不碰同名其他预设会话',async t=>{const f=fixture(t,{legacy:true});const result=await f.make().ensure();assert.equal(result.sessionId,'body-public-demo-legacy');assert.equal(f.counts.sessions,0);assert.equal(f.rows.get(result.sessionId).events[0].text,'保留原话')});
test('标题写入失败后重试复用已创建会话，未完成绑定与宿主重启不导致重复',async t=>{const f=fixture(t),a=f.make();f.failRename(true);await assert.rejects(a.ensure(),/TEMPORARY_FAILURE/);assert.equal(f.counts.sessions,1);a.close();f.failRename(false);const result=await f.make().ensure();assert.equal(result.status,'ready');assert.equal(f.counts.sessions,1)});
test('查询失败保留错误且不创建第二个会话，损坏绑定不覆盖',async t=>{const f=fixture(t);await f.make().ensure();const file=f.home+'/body-public/demo/room-home.json';fs.writeFileSync(file,'bad');const before=f.counts.sessions;await assert.rejects(f.make().ensure());assert.equal(f.counts.sessions,before);assert.equal(fs.readFileSync(file,'utf8'),'bad')});
test('关闭小窝不创建宿主对象；停用保留原会话，不调用模型',async t=>{const f=fixture(t);f.settings.save({room:{enabled:false}});assert.equal((await f.make().ensure()).status,'disabled');assert.equal(f.exists,false);assert.equal(f.counts.sessions,0)});
test('固定会话标识被其他角色占用时拒绝，不改外部会话',async t=>{const f=fixture(t);f.rows.set('body-public-demo-home',{meta:{id:'body-public-demo-home',cwd:f.cwd,agentPreset:'private-xi'},events:[]});await assert.rejects(f.make().ensure(),/SESSION_ID_CONFLICT/);assert.equal(f.counts.sessions,0);assert.deepEqual(f.rows.get('body-public-demo-home').events,[])});
test('归档会话复用但保持归档，不生成新会话',async t=>{const f=fixture(t),a=f.make(),first=await a.ensure();f.workspace.sessionIds=[];const b=createRoomHome({home:f.home,character:'demo',cwd:f.cwd,presetId:'body-public-demo',settings:f.settings,service:name=>name==='workspaceRegistry'?{archivedSessionIds:[first.sessionId]}:name==='workspaceController'?{create:async()=>({workspace:f.workspace}),rename:async()=>{}}:{inspect:async id=>f.rows.get(id),create:async()=>{throw Error('MUST_NOT_CREATE')},rename:async()=>{}}});assert.equal((await b.ensure()).archived,true);assert.equal(f.counts.sessions,1)});
test('兼容0.2.2-rc.5及0.3.0-rc.2：无sessionController.inspect时回退sessionQuery.readSession',async t=>{const f=fixture(t),stored=new Map();const makeCompat=()=>createRoomHome({home:f.home,character:'demo',cwd:f.cwd,presetId:'body-public-demo',settings:f.settings,service:name=>name==='workspaceController'?{create:async()=>({workspace:f.workspace}),rename:async({title})=>{f.workspace.title=title}}:name==='sessionController'?{create:async({sessionId,agentPreset})=>{stored.set(sessionId,{cwd:f.cwd,agentPreset});f.workspace.sessionIds.push(sessionId);f.counts.sessions++;return {sessionId}},rename:async({title})=>({title})}:name==='sessionQuery'?{readSession:async id=>{if(!stored.has(id)){const e=Error('not found');e.code='SESSION_QUERY_SESSION_NOT_FOUND';throw e}return {session:stored.get(id),inheritedEventCount:0,events:[]}}}:undefined});const r1=await makeCompat().ensure();assert.equal(r1.status,'ready');assert.equal(r1.reused,false);const r2=await makeCompat().ensure();assert.equal(r2.status,'ready');assert.equal(r2.reused,true);assert.equal(r2.sessionId,r1.sessionId);assert.equal(f.counts.sessions,1)});

test('小窝在旧工作区切换到 v3 后沿用会话，目录无法核实不创建',async t=>{
 const f=fixture(t),original=await f.make().ensure()
 delete f.workspace.path
 f.workspace.defaultEnvironmentId='main'
 f.registry.environments={mainDirectory:id=>id==='main'?f.cwd:null}
 assert.equal((await f.make().ensure()).sessionId,original.sessionId)
 for(const value of [f.home,null]){
  f.registry.environments.mainDirectory=()=>value
  await assert.rejects(f.make().ensure(),/BODY_HOME_WORKSPACE_MISMATCH/)
 }
 assert.equal(f.counts.sessions,1)
})
