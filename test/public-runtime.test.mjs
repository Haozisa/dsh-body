import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {apply} from '../lib/index.js';import {loadState,saveState} from '../lib/store.js';import {defaultPortrait} from '../lib/public-assets.js';
function fixture(t,character='demo'){const home=fs.mkdtempSync(path.join(os.tmpdir(),'dsh-public-runtime-')),routes=new Map(),tools=new Map(),sections=[],cleanup=[],F=home+'/body-public/'+character+'/runtime/surfcore/characters/'+character+'/body/state.json';t.mock.method(globalThis,'fetch',async()=>{throw Error('TEST_NO_NETWORK')});const host={connection:{requestRejection(){return null}},effect(fn){const f=fn();if(typeof f==='function')cleanup.push(f)},tools:{register(x){tools.set(x.name,x)}},webServer:{register(x){routes.set(x.path,x);return()=>{}}},systemPrompt:{section(x){sections.push(x);return()=>{}},context(x){sections.push(x);return()=>{}}}};const guardedHost=new Proxy(host,{set(){throw Error('HOST_SERVICE_WRITE_FORBIDDEN')}});const instance=apply(guardedHost,{home,character,displayName:'小海',ownerName:'阿晴',desktopPassive:true});
 const get=async route=>(await routes.get(route).handler(new Request('http://localhost'+route))).json(),post=async(route,data)=>(await routes.get(route).handler(new Request('http://localhost'+route,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}))).json();
 t.after(()=>{cleanup.reverse().forEach(f=>f());fs.rmSync(home,{recursive:true,force:true})});return {home,F,routes,tools,sections,post,get,instance,host};}
test('小窝日常模式仅注入专属预设，保留角色与关系且不影响工作会话',async t=>{const f=fixture(t),mode=f.sections.find(x=>x.name==='body-public-room-mode'),context=preset=>({agent:{session:{id:'scene-test',header:{agentPreset:preset}}}});assert.ok(mode);const text=mode.text(context('body-public-demo'));assert.match(text,/默认自然聊天/);assert.match(text,/保留已有角色卡、关系设定/);assert.match(text,/不要自行设定恋人、亲属或服从关系/);assert.match(text,/小海/);assert.equal(mode.text(context('standard')),'');assert.equal(mode.text(context('body-public-other')),'');assert.equal(mode.text(context('qq-chat-v2-group')),'');await f.post('/body/public/settings',{displayName:'澪',ownerName:'朋友'});const renamed=mode.text(context('body-public-demo'));assert.match(renamed,/澪/);assert.match(renamed,/朋友/);assert.ok(!renamed.includes('小海'))});
test('小窝日常模式读取实时预设，切回工作模式立即停止注入',t=>{const f=fixture(t),mode=f.sections.find(x=>x.name==='body-public-room-mode'),events=[],session={id:'preset-selection',header:{agentPreset:'body-public-demo'},get seq(){return events.length},snapshotEvents:(from=0,to=events.length)=>events.slice(from,to)},context={agent:{session}};assert.match(mode.text(context),/默认自然聊天/);events.push({type:'agent-preset/selected',data:{agentPreset:'standard'}});assert.equal(mode.text(context),'');events.push({type:'agent-preset/selected',data:{agentPreset:'body-public-demo'}});assert.match(mode.text(context),/默认自然聊天/)});
test('关闭身体和人设成长不关闭小窝场景，不产生强制人设接管',async t=>{const f=fixture(t);await f.post('/body/public/settings',{features:{body:false,growth:false,persona:false},local:{experiences:false}});const context={agent:{session:{id:'daily-only',header:{agentPreset:'body-public-demo'}}}};assert.match(f.sections.find(x=>x.name==='body-public-room-mode').text(context),/功能关闭时仍可正常聊天/);assert.ok(f.sections.filter(x=>/identity|persona/.test(x.name)).every(x=>x.text(context)===''))});
test('日常预设编辑保存后实时生效，基础人设不依赖成长，场景可单独关闭',async t=>{
 const f=fixture(t);await f.post('/body/public/settings',{features:{growth:false}});let m=await f.get('/body/public/daily-preset');assert.equal(m.personaEnabled,false);let r=await f.post('/body/public/daily-preset-save',{expectedRevision:m.revision,expectedPersonaRevision:m.personaRevision,personaEnabled:true,personaText:'喜欢画画，和对方是互相尊重的老朋友。',dailyPreset:{enabled:true,interaction:'先聊日常，使用短句；保留字面量{{example}}。'}});assert.equal(r.ok,true);assert.equal(r.profile.features.growth,false);assert.equal(r.profile.features.persona,true);const ctx={agent:{session:{header:{agentPreset:'body-public-demo'}}}},identity=f.sections.find(x=>x.name==='body-public-identity'),dynamic=f.sections.find(x=>x.name==='body-public-persona'),scene=f.sections.find(x=>x.name==='body-public-room-mode');assert.match(identity.text(ctx),/喜欢画画/);assert.equal(dynamic.text(ctx),'');assert.match(scene.text(ctx),/使用短句/);assert.match(scene.text(ctx),/\{\{example\}\}/);assert.match(r.preview.identity,/喜欢画画/);assert.equal(r.preview.growth,'');m=await f.get('/body/public/daily-preset');r=await f.post('/body/public/daily-preset-save',{expectedRevision:m.revision,expectedPersonaRevision:m.personaRevision,personaEnabled:true,personaText:m.personaText,dailyPreset:{...m.dailyPreset,enabled:false}});assert.equal(r.ok,true);assert.equal(scene.text(ctx),'');assert.match(identity.text(ctx),/喜欢画画/);assert.equal(scene.text({agent:{session:{header:{agentPreset:'qq-chat-v2-group'}}}}),'');
});
test('日常编辑拒绝旧配置和旧人设版本，失败不改写人设',async t=>{
 const f=fixture(t),m=await f.get('/body/public/daily-preset'),payload={expectedRevision:m.revision,expectedPersonaRevision:m.personaRevision,personaEnabled:true,personaText:'旧编辑页的内容',dailyPreset:m.dailyPreset};await f.post('/body/public/settings',{ownerName:'朋友'});let r=await f.post('/body/public/daily-preset-save',payload);assert.equal(r.ok,false);assert.match(r.error,/CONFLICT/);const next=await f.get('/body/public/daily-preset');assert.equal(next.personaText,m.personaText);const file=path.join(f.home,'body-public/demo/runtime/surfcore/characters/demo/persona.md');fs.writeFileSync(file,'另一个编辑器的新设定');r=await f.post('/body/public/daily-preset-save',{...payload,expectedRevision:next.revision});assert.equal(r.ok,false);assert.match(r.error,/PERSONA_CONFLICT/);assert.equal(fs.readFileSync(file,'utf8'),'另一个编辑器的新设定');
});
test('日常预设编辑使用实际full人设层，迁移恢复相处方式和人设',async t=>{
 const f=fixture(t),root=path.join(f.home,'body-public/demo/runtime/surfcore/characters/demo');fs.writeFileSync(root+'/persona.full.md','正在使用的完整人设');let m=await f.get('/body/public/daily-preset');assert.equal(m.personaLayer,'full');assert.equal(m.personaText,'正在使用的完整人设');let r=await f.post('/body/public/daily-preset-save',{expectedRevision:m.revision,expectedPersonaRevision:m.personaRevision,personaEnabled:true,personaText:'新的完整人设，喜欢散步。',dailyPreset:{enabled:true,interaction:'见面先聊今天发生的事。'}});assert.equal(r.ok,true);assert.match(fs.readFileSync(root+'/persona.full.md','utf8'),/喜欢散步/);const snapshots=fs.readdirSync(root+'/body/persona-snapshots');assert.ok(snapshots.some(x=>x.endsWith('persona.full.md')));const save=await f.get('/body/public/export');assert.equal(save.settings.dailyPreset.interaction,'见面先聊今天发生的事。');await f.post('/body/public/settings',{dailyPreset:{interaction:'暂时改动'}});assert.equal((await f.post('/body/public/restore',{save})).ok,true);m=await f.get('/body/public/daily-preset');assert.equal(m.dailyPreset.interaction,'见面先聊今天发生的事。');assert.match(m.personaText,/喜欢散步/);assert.match(m.preview.identity,/喜欢散步/);
});
test('日常预设读写必须登录，非法内容不会改配置',async t=>{
 const f=fixture(t),m=await f.get('/body/public/daily-preset'),bad=await f.post('/body/public/daily-preset-save',{expectedRevision:m.revision,expectedPersonaRevision:m.personaRevision,personaEnabled:true,personaText:'x'.repeat(65537),dailyPreset:m.dailyPreset});assert.equal(bad.ok,false);assert.equal((await f.get('/body/public/daily-preset')).revision,m.revision);f.host.connection.requestRejection=()=>403;assert.equal((await f.routes.get('/body/public/daily-preset').handler(new Request('http://localhost/body/public/daily-preset'))).status,403);assert.equal((await f.post('/body/public/daily-preset-save',{})).code,'BODY_HOST_AUTH_REQUIRED');
});
test('全新安装无QQ/房间/记忆可启动，独立目录与配置生效',async t=>{const f=fixture(t),s=await f.get('/body/state.json');assert.equal(s.publicProfile.displayName,'小海');assert.equal(s.publicProfile.ownerName,'阿晴');assert.equal(s.publicProfile.dependencies.qq.available,false);assert.equal(s.publicProfile.features.persona,false);assert.ok(fs.existsSync(f.F));assert.equal(fs.existsSync(f.home+'/surfcore/characters/xi'),false);assert.ok(s.shopCatalog.length>=31);const privateContext={agent:{session:{header:{agentPreset:'standard'}}}};assert.ok(f.sections.filter(x=>/identity|persona/.test(x.name)).every(x=>x.text(privateContext)===''));assert.ok(f.tools.has('body_status'));await assert.rejects(()=>f.tools.get('body_status').execute({}, {agent:{session:{header:{agentPreset:'qq-chat-v2-group'}}}}),/PRIVATE_SCOPE/)});
test('原生会话切到非私人预设后，旧创建头不继续提供Body数据',async t=>{const f=fixture(t),events=[],session={id:'native-private',header:{agentPreset:'body-public-demo'},get seq(){return events.length},snapshotEvents:(from=0,to=events.length)=>events.slice(from,to)},context={agent:{session}};assert.ok(await f.tools.get('body_status').execute({},context));events.push({type:'agent-preset/selected',data:{agentPreset:'qq-chat-v2-group'}});await assert.rejects(()=>f.tools.get('body_status').execute({},context),/PRIVATE_SCOPE/)});
test('宿主未提供世界服务时不误判所有原生私聊为外部世界',async t=>{const f=fixture(t);f.host.get=name=>undefined;Object.defineProperty(f.host,'dshWorldProfile',{get(){throw Error('UNDECLARED_OPTIONAL_SERVICE')}});assert.ok(await f.tools.get('body_status').execute({}, {agent:{session:{id:'ordinary-private',header:{agentPreset:'body-public-demo'}}}}))});
test('功能开关后端拦截且停止实际计算，日常模式仍推进体力',async t=>{const f=fixture(t);let r=await f.post('/body/public/settings',{preset:'daily',displayName:'团子',ownerName:'饲养员',configured:true,expectedRevision:0});assert.equal(r.ok,true);assert.equal(r.state.publicProfile.displayName,'团子');assert.equal(r.state.publicProfile.effectiveFeatures.body,false);assert.equal((await f.post('/body/shop/buy',{id:'butterfly',transactionId:'no'})).code,'BODY_FEATURE_DISABLED');assert.equal((await f.post('/body/remote/command',{action:'start',catalogId:'vibrator'})).code,'BODY_FEATURE_DISABLED');const state=loadState(f.F);state.desire=31;state.body.lactation.active=true;state.body.lactation.milkVolume=10;state.updatedAt=new Date(Date.now()-3600000).toISOString();saveState(f.F,state,Date.parse(state.updatedAt));await f.get('/body/state.json');const after=loadState(f.F);assert.equal(after.desire,31);assert.equal(after.body.lactation.milkVolume,10);assert.equal(after.publicFeatures.body,false);assert.ok(after.vitals)});
test('关闭玩具立即停机，持有物品和购买历史保留',async t=>{const f=fixture(t);let state=loadState(f.F);state.wallet={balance:10000,earnedTotal:10000,spentTotal:0};state.settings={quietStart:0,quietEnd:0};saveState(f.F,state);let r=await f.post('/body/shop/buy',{id:'butterfly',mode:'together',transactionId:'buy'});assert.equal(r.ok,true);assert.equal((await f.post('/body/equip',{id:'butterfly',equipped:true})).ok,true);assert.equal((await f.post('/body/remote/command',{action:'start',catalogId:'butterfly',commandId:'start',level:30})).ok,true);r=await f.post('/body/public/settings',{features:{toys:false}});assert.equal(r.ok,true);const after=loadState(f.F);assert.ok(!Object.values(after.deviceRuntime).some(x=>x.enabled));assert.ok(after.unlockedItems.includes('butterfly'));assert.ok(after.shopTransactions.length)});
test('存档导出/备份/恢复与非法导入，恢复不会重放外部待办',async t=>{const f=fixture(t);const before=loadState(f.F),invalid=await f.post('/body/public/restore',{save:{format:'wrong'}});assert.equal(invalid.ok,false);assert.deepEqual(loadState(f.F).stats,before.stats);const save=await f.get('/body/public/export');assert.equal(save.format,'dsh-body-save');assert.equal((await f.post('/body/public/backup',{})).ok,true);const rows=await f.get('/body/public/backups');assert.ok(rows.backups.length);const restored=await f.post('/body/public/restore',{save});assert.equal(restored.ok,true);assert.equal(restored.externalMessagesReplayed,false);assert.ok(!Object.values(loadState(f.F).deviceRuntime).some(x=>x.enabled));assert.ok(loadState(f.F).rest.sleeping);assert.equal((await f.post('/body/public/restore',{id:'../../secret'})).ok,false)});
test('立绘与器官图默认返回随包素材，无用户图片也可显示，上传校验拒绝脚本/路径',async t=>{const f=fixture(t);assert.match(defaultPortrait('<script>'),/&lt;script&gt;/);let r=await f.routes.get('/body/portrait/calm.png').handler(new Request('http://localhost/body/portrait/calm.png'));assert.equal(r.status,200);assert.match(r.headers.get('content-type'),/image\/png/);let o=await f.routes.get('/body/organ/cunt_stage0.png').handler(new Request('http://localhost/body/organ/cunt_stage0.png'));assert.equal(o.status,200);assert.match(o.headers.get('content-type'),/image\/png/);let sh=await f.routes.get('/body/portrait/shopkeeper.png').handler(new Request('http://localhost/body/portrait/shopkeeper.png'));assert.equal(sh.status,200);assert.match(sh.headers.get('content-type'),/image\/png/);assert.equal((await f.post('/body/public/portrait',{key:'../../escape',base64:'YWJj'})).ok,false);assert.equal((await f.post('/body/public/portrait',{key:'default/calm',base64:Buffer.from('<svg><script/>').toString('base64')})).ok,false)});
test('用户上传立绘按主题读取，覆盖后缓存版本变化',async t=>{
 const f=fixture(t),before=(await f.get('/body/public/config')).profile;
 const image=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aA2cAAAAASUVORK5CYII=','base64');
 const upload=await f.post('/body/public/portrait',{key:'yandere/calm',base64:image.toString('base64')});
 assert.equal(upload.ok,true);
 const after=(await f.get('/body/public/config')).profile;
 assert.ok(after.images.includes('yandere/calm'));assert.notEqual(after.assetRevision,before.assetRevision);
 const route='/body/portrait/yandere/calm.png',response=await f.routes.get(route).handler(new Request('http://localhost'+route));
 assert.equal(response.headers.get('content-type'),'image/png');assert.deepEqual(Buffer.from(await response.arrayBuffer()),image);
});
test('人设接管需明确开启，改名后注入随配置更新，关闭后注入为空',async t=>{const f=fixture(t),context={agent:{session:{header:{agentPreset:'body-public-demo'}}}};let r=await f.post('/body/public/settings',{features:{persona:true},displayName:'团子',ownerName:'饲养员'});assert.equal(r.ok,true);let identity=f.sections.filter(x=>x.name.includes('identity')).map(x=>x.text(context)).join('\n');assert.match(identity,/你是团子/);assert.match(identity,/饲养员/);r=await f.post('/body/public/settings',{displayName:'小星'});assert.equal(r.ok,true);identity=f.sections.filter(x=>x.name.includes('identity')).map(x=>x.text(context)).join('\n');assert.match(identity,/你是小星/);assert.ok(!identity.includes('你是团子'));await f.post('/body/public/settings',{features:{persona:false}});assert.ok(f.sections.filter(x=>/identity|persona/.test(x.name)).every(x=>x.text(context)===''))});
test('独立宿主模型工具与面板共用泌乳事务，无QQ也能记录，关闭泌乳即拦截',async t=>{const f=fixture(t);let s=loadState(f.F);s.settings={quietStart:0,quietEnd:0};s.body.lactation={...s.body.lactation,active:true,milkVolume:80};s.body.breasts.sensitivity=50;saveState(f.F,s);const context={agent:{session:{header:{agentPreset:'body-public-demo'}}}},tool=f.tools.get('body_record');const r=await tool.execute({eventId:'standalone-milk',lactationOnly:true,milkAction:'hand',milkDurationMin:10},context);assert.ok(r);const after=loadState(f.F);assert.ok(after.body.lactation.milkVolume<80);const amount=after.body.lactation.totalReleasedMl;await tool.execute({eventId:'standalone-milk',lactationOnly:true,milkAction:'hand',milkDurationMin:10},context);assert.equal(loadState(f.F).body.lactation.totalReleasedMl,amount);await f.post('/body/public/settings',{features:{lactation:false}});await assert.rejects(()=>tool.execute({eventId:'disabled-milk',lactationOnly:true,milkAction:'hand',milkDurationMin:10},context),/功能已关闭/)});
test('首次本地点数只赠送一次，已移除每日领取接口，保留钱包历史',async t=>{const f=fixture(t);assert.equal(loadState(f.F).wallet.balance,1000);await f.get('/body/state.json');assert.equal(loadState(f.F).wallet.balance,1000);assert.equal(f.routes.has('/body/public/coins'),false);const state=loadState(f.F);state.wallet.balance=4321;state.walletRewards.push({id:'daily-game-points-historical',amount:1000,source:'local-game-reward',at:new Date().toISOString()});saveState(f.F,state);await f.get('/body/state.json');const after=loadState(f.F);assert.equal(after.wallet.balance,4321);assert.ok(after.walletRewards.some(r=>r.id==='daily-game-points-historical'));assert.equal(after.walletRewards.filter(x=>x.id==='public-welcome-v1').length,1)});

test('完整迁移通过面板接口恢复设置与图片，实际运行设备停机，完整性检查无写入',async t=>{const f=fixture(t),png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aA2cAAAAASUVORK5CYII=','base64');await f.post('/body/public/settings',{displayName:'迁移伙伴',ui:{theme:'dark',motion:'off',sfx:'muted'}});await f.post('/body/public/portrait',{key:'default/calm',base64:png.toString('base64')});let state=loadState(f.F);state.wallet.balance=10000;state.settings={quietStart:0,quietEnd:0};saveState(f.F,state);assert.equal((await f.post('/body/shop/buy',{id:'butterfly',mode:'together',transactionId:'migration-buy'})).ok,true);assert.equal((await f.post('/body/equip',{id:'butterfly',equipped:true})).ok,true);assert.equal((await f.post('/body/remote/command',{action:'start',catalogId:'butterfly',commandId:'migration-start',level:30})).ok,true);assert.ok(Object.values(loadState(f.F).deviceRuntime).some(r=>r.enabled));const save=await f.get('/body/public/export');assert.equal(save.version,2);const before=fs.readFileSync(f.F);const checked=await f.post('/body/public/migration-check',{save});assert.equal(checked.ok,true);assert.equal(checked.migration.portraitSlots,1);assert.deepEqual(fs.readFileSync(f.F),before);await f.post('/body/public/settings',{displayName:'临时名字',ui:{theme:'light'}});const restored=await f.post('/body/public/restore',{save});assert.equal(restored.ok,true);assert.equal(restored.settingsRestored,true);assert.equal(restored.state.publicProfile.displayName,'迁移伙伴');assert.equal(restored.state.publicProfile.ui.theme,'dark');assert.ok(Object.values(loadState(f.F).deviceRuntime).every(r=>!r.enabled));assert.equal(loadState(f.F).rest.sleeping,true);assert.ok((await f.get('/body/public/config')).profile.images.includes('default/calm'))});
test('关闭泌乳不能借商店使用开启，关闭身体不能借审核入口入账',async t=>{const f=fixture(t);await f.post('/body/public/settings',{features:{lactation:false}});let r=await f.post('/body/shop/use',{id:'lactation_elixir',transactionId:'bypass'});assert.equal(r.code,'BODY_FEATURE_DISABLED');await f.post('/body/public/settings',{preset:'daily'});r=await f.post('/body/events/review',{id:'missing',decision:'confirm'});assert.equal(r.code,'BODY_FEATURE_DISABLED');r=await f.post('/body/mouth/clear',{action:'swallow'});assert.equal(r.code,'BODY_FEATURE_DISABLED');r=await f.post('/body/room-interact',{action:'note',text:'no-adapter'});assert.equal(r.code,'BODY_FEATURE_DISABLED')});

test('真实宿主认证拒绝未登录读写，缺少认证服务时关闭接口',async t=>{
 const f=fixture(t),before=fs.readFileSync(f.F,'utf8');f.host.connection.requestRejection=()=>403;
 for(const route of ['/body/state.json','/body/public/export','/body/public/config']){const response=await f.routes.get(route).handler(new Request('http://localhost'+route));assert.equal(response.status,403)}
 const rejected=await f.post('/body/public/settings',{displayName:'未授权修改'});assert.equal(rejected.code,'BODY_HOST_AUTH_REQUIRED');assert.equal(fs.readFileSync(f.F,'utf8'),before);
 delete f.host.connection;const response=await f.routes.get('/body/state.json').handler(new Request('http://localhost/body/state.json'));assert.equal(response.status,503);
});
test('关闭记忆联动后不会访问同进程的其他记忆核心，原生私聊仍有成长来源',async t=>{
 const f=fixture(t),key=Symbol.for('dsh-xi-core'),prior=globalThis[key];await f.post('/body/public/settings',{features:{growth:true}});globalThis[key]={mode:'full',roleId:'different-role',client:{},access(){throw Error('OTHER_CORE_MUST_NOT_BE_ACCESSED')}};
 try{const now=new Date().toISOString(),context={agent:{session:{id:'public-owner',header:{agentPreset:'body-public-demo'},seq:1,snapshotEvents(){return[{type:'user/message',time:now,data:{id:'native-owner-message',source:{kind:'user'},content:[{type:'text',text:'我们约定慢慢练习画画。'}]}}]}}}};
 const result=JSON.parse(await f.tools.get('body_growth_context').execute({},context));assert.ok(result.availableEvidence.some(e=>e.role==='owner'));assert.equal(result.memoryError,null);
 }finally{if(prior)globalThis[key]=prior;else delete globalThis[key]}
});

// Drive the same shipped handlers as the panel, with real isolated Body routes.
function shopPanel(t) {
  const f=fixture(t), state=loadState(f.F)
  state.wallet={balance:10000,earnedTotal:10000,spentTotal:0}
  saveState(f.F,state)
  const source=fs.readFileSync(new URL('../lib/client.bundle.js',import.meta.url),'utf8')
  const section=(from,to)=>source.slice(source.indexOf(from),source.indexOf(to,source.indexOf(from)))
  const slot=()=>{const pair=[null,v=>pair[0]=v];return pair}
  const calls=[], context={window:globalThis,s:{applyState(){}},shopMode:slot(),shopVisitId:slot(),
    shopOpen:slot(),shopBusy:slot(),actionNotice:slot(),actionError:slot(),
    confirmedVisit:{current:null},shopLock:{current:false},preferenceQueue:{current:Promise.resolve()},
    pendingActions:{current:{}},retryIds:{current:{}},
    fetch:async(path,options)=>{
      const input=JSON.parse(options.body)
      calls.push({path,input})
      return Response.json(await f.post(path,input))
    }}
  const handlers=Function(...Object.keys(context),
    section('function newClientId(','function clearDraft(')+
    section('function bodyAction(','async function clearOral(')+
    ';return {openShopVisit,closeShopModal,bodyAction}')(...Object.values(context))
  return {...context,...handlers,f,calls}
}
test('商店并发开店只确认一个会话，连点购买只扣一次，关闭成功',async t=>{
  const h=shopPanel(t)
  await Promise.all([h.openShopVisit('solo'),h.openShopVisit('solo')])
  assert.equal(h.calls.length,1)
  assert.equal(h.shopVisitId[0],h.calls[0].input.visitId)
  const item=(await h.f.get('/body/state.json')).shopCatalog.find(x=>x.kind==='consumable')
  const buy=()=>h.bodyAction('shop/buy',{id:item.id,mode:'solo',visitId:h.shopVisitId[0]})
  await Promise.all([buy(),buy()])
  assert.equal(h.calls.length,2)
  assert.equal(loadState(h.f.F).wallet.balance,10000-item.price)
  await h.closeShopModal()
  assert.equal(h.actionError[0],'')
  assert.equal(h.confirmedVisit.current,null)
})
test('无效会话不扣款，重新选择同一模式可恢复',async t=>{
  const h=shopPanel(t)
  await h.openShopVisit('solo')
  const visitId=h.shopVisitId[0]
  await h.f.post('/body/shop/visit',{action:'cancel',visitId})
  await h.bodyAction('shop/buy',{id:'milk_tea',mode:'solo',visitId})
  assert.match(h.actionError[0],/失效/)
  assert.equal(loadState(h.f.F).wallet.balance,10000)
  assert.ok(await h.openShopVisit('solo'))
  assert.notEqual(h.shopVisitId[0],visitId)
})
test('连续修改偏好按顺序提交，不丢失最后一次选择',async t=>{
  const h=shopPanel(t)
  const result=await Promise.all([12,32,46].map(intimacyTendency=>h.bodyAction('preferences',{intimacyTendency})))
  assert.ok(result.every(x=>x?.ok))
  assert.deepEqual(h.calls.map(x=>x.input.intimacyTendency),[12,32,46])
})
test('购买已入账但回执超时，关店重开后重试不能二次扣款',async t=>{
  const h=shopPanel(t)
  await h.openShopVisit('solo')
  const buy=()=>h.bodyAction('shop/buy',{id:'milk_tea',mode:'solo',visitId:h.shopVisitId[0]})
  const post=h.f.post
  h.f.post=async(...args)=>{
    const result=await post(...args)
    h.f.post=post
    assert.ok(result.ok)
    throw new DOMException('丢失回执','TimeoutError')
  }
  await buy()
  assert.equal(loadState(h.f.F).wallet.balance,9910)
  await h.closeShopModal()
  await h.openShopVisit('solo')
  const retry=await buy()
  assert.equal(loadState(h.f.F).wallet.balance,9910)
  assert.ok(retry.duplicate)
  await buy()
  assert.equal(loadState(h.f.F).wallet.balance,9820)
})
