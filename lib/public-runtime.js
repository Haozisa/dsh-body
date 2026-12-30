import {agreementContext} from './agreements-view.js'
import {ownerEvent,latestContact} from './relationship.js'
import {externalMemory} from './external-memory.js';
import {roomName,workspaceDirectory} from './public-room-home.js';
import {createLocalExperiences} from './local-companion.js';
import fs from 'node:fs';import path from 'node:path';import {homedir} from 'node:os';import {createHash} from 'node:crypto';import {createPublicConfig,validateCharacter,dependencyStatus,effectiveFeatures,toolFeature,routeFeature,FEATURE_LABELS,PRESETS} from './public-config.js';import {createPublicAssets} from './public-assets.js';import {createPublicData} from './public-data.js';
import {createExperienceObservations,buildPublicExperience} from './public-experience.js';
import {recordSessionEventUsage} from './usage-rewards.js';
const PLUGIN_VERSION=JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url),'utf8')).version;
function nativeReply(response,res){if(!res?.end)return response;res.writeHead?.(response.status,Object.fromEntries(response.headers));return response.arrayBuffer().then(b=>res.end(Buffer.from(b)))}
const json=(value,status=200)=>new Response(JSON.stringify(value),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}});
export function createPublicRuntime(host,config={}){
 const baseHome=path.resolve(config.home||process.env.DSH_HOME||path.join(homedir(),'.dsh')),character=validateCharacter(config.character||'companion'),runtimeHome=path.join(baseHome,'body-public',character,'runtime'),settings=createPublicConfig(baseHome,character,config),assets=createPublicAssets(baseHome,character),data=createPublicData({baseHome,runtimeHome,character,settingsFile:settings.file,settings});data.recoverRestore();
 const memoryLink=externalMemory({settings,character,service:name=>{try{return host.get?host.get(name):host[name]}catch{return null}}});
 const local=createLocalExperiences(baseHome,character,settings);
 const observations=createExperienceObservations(baseHome,character);
 let brainService=null;let roomService=null;let roomHome=null;let currentConfig=config;const dependencies=()=>dependencyStatus({home:baseHome,character,config:currentConfig,host,profile:settings.read(),memoryStatus:memoryLink.describe()}),features=()=>effectiveFeatures(settings.read(),dependencies());
 let chatError=null, liveContact=null, cachedContact=null;
 function markContact(event){
  const evidence=ownerEvent(event,Date.now())
  if(evidence&&Date.now()-evidence.at<120000&&evidence.at>(liveContact?.at||0))liveContact=evidence
 }
 function contacts(now){
  const live=liveContact&&now>=liveContact.at&&now-liveContact.at<120000?liveContact:null
  let history=0
  if(settings.read().local.experiences){
   const bridge=feature('qq')||worldStatus()?.available===true
   const allowedPresets=activePresetSet(),allowedSessions=boundSessionSet()
   try{
    const stat=fs.statSync(local.file,{throwIfNoEntry:false})
    const key=stat&&[stat.mtimeMs,stat.size,stat.ino,bridge,[...allowedPresets].join(','),[...allowedSessions].join(',')].join(':')
    if(key&&key!==cachedContact?.key){
      const at=latestContact(local.read().records,now,r=>r.source==='native-private'?(allowedPresets.has(r.preset)||allowedSessions.has(r.sourceSessionId)):bridge)
      cachedContact={key,at}
    }
    if(key)history=cachedContact.at
   }catch{/* A missing or unreadable history is never evidence of absence. */}
  }
  return {live,history}
 }
 function syncChat(){if(settings.read().qq.mode!=='external')return {imported:0};if(settings.read().world.enabled&&settings.read().world.ownerQQ)return {imported:0,provider:'dsh-world'};if(!feature('qq')||!settings.read().local.experiences&&!feature('growth'))return {imported:0};let adapter;try{adapter=host.get?.('bodyChatAdapter')||host.bodyChatAdapter}catch{}if(adapter?.version!==1||adapter.character!==character||!adapter.capabilities?.includes('private-history'))return {imported:0};let count=0;try{for(const record of adapter.snapshot()){if(!record||record.channel!=='private'||!['owner','assistant'].includes(record.role)||typeof record.id!=='string')continue;const assistant=record.role==='assistant',message={id:record.id,source:{kind:assistant?'model':'user'},content:[{type:'text',text:record.text}]};if(record.revoked||record.retracted)continue;if(!assistant)markContact({type:"user/message",time:record.at,data:message});if(local.capture({id:adapter.id,header:{agentPreset:presetId}},{type:assistant?'assistant/message':'user/message',time:record.at,data:assistant?{message}:message},Date.now(),[presetId],{bridge:true}))count++}chatError=null}catch(error){chatError=String(error.message).slice(0,200)}return {imported:count,error:chatError}}
 function captureWorld(session,event){if(!worldScope({agent:{session}}))return false;markContact(event);const added=local.capture(session,event,Date.now(),[session.header.agentPreset],{bridge:true});if(added)observe('memoryWrite',{provider:'dsh-world'});if(added&&event.type==='assistant/message')observe('model',{provider:'dsh-world'});return added}
 function experience(){let roomAdapter;try{roomAdapter=host.get?.('bodyRoomAdapter')||host.bodyRoomAdapter}catch{}return buildPublicExperience({profile:settings.read(),deps:dependencies(),character,config,observations:observations.read(),core:globalThis[Symbol.for('dsh-xi-core')],roomAdapter,builtinRoom:roomService?.status(),builtinBrain:brainService?.status(),worldStatus:worldStatus(),local:local.status()})}
 function observe(kind,details={}){const key=kind.startsWith('memory')?'memory':kind;observations.record(kind,experience().fingerprints[key],details)}
 function feature(name){return !name||features()[name]===true}
 function assertFeature(name){if(!feature(name))throw Object.assign(Error('该功能已关闭或缺少联动：'+(FEATURE_LABELS[name]||name)),{code:'BODY_FEATURE_DISABLED'})}
 function view(){memoryLink.status();const profile=settings.read(),images=assets.read().images;return {...profile,pluginVersion:PLUGIN_VERSION,uiPersisted:settings.hasUi(),character,featureLabels:FEATURE_LABELS,presets:PRESETS,effectiveFeatures:features(),dependencies:dependencies(),experience:experience(),images:Object.keys(images),assetRevision:createHash('sha256').update(JSON.stringify(images)).digest('hex').slice(0,16),worldStatus:worldStatus(),roomName:profile.world.enabled?(worldStatus().home?.workspaceTitle||'dsh-world的小窝'):roomName(profile),roomHome:roomHome?.status()||null,roomStatus:roomService?{...roomService.status(),home:roomHome?.status()||null}:null,brainStatus:brainService?.status()||null,privatePresets:[...activePresetSet()],boundSessions:[...boundSessionSet()],privacy:{localStorage:true,externalCalls:features().autoReview||features().outreach,personaOwnership:profile.features.persona===true}}}
 const toolDefinitions=new Map();
 const presetSelections=new WeakMap();
 const resolvePreset=context=>{const session=context?.agent?.session;if(!session)return undefined;const end=Number(session.seq)||0;let state=presetSelections.get(session);if(!state||state.next>end)state={next:0,preset:session.header?.agentPreset};if(typeof session.snapshotEvents==='function')for(let from=state.next;from<end;from+=128)for(const event of session.snapshotEvents(from,Math.min(end,from+128)))if(event.type==='agent-preset/selected')state.preset=event.data.agentPreset;state.next=end;presetSelections.set(session,state);return state.preset};
 const presetId='body-public-'+character;const presetSet=new Set([...(config.contextPresets||[]),presetId]);
 const boundSessionSet=()=>new Set(settings.read().bindings?.sessions||[]);
 const activePresetSet=()=>new Set([...presetSet,...(settings.read().bindings?.presets||[])]);
 const isBoundSession=session=>Boolean(session?.id&&boundSessionSet().has(String(session.id)));
 const worldAdapter=()=>{try{const a=host.get?.('bodyWorldAdapter')||host.bodyWorldAdapter;return a?.version===1&&a.character===character?a:null}catch{return null}};
 const worldStatus=()=>worldAdapter()?.status()||{installed:false,enabled:settings.read().world.enabled,available:false,provider:'dsh-world',worlds:[],reason:'可选兼容包尚未安装或启用',capabilities:[]};
 const worldScope=context=>settings.read().world.enabled&&worldAdapter()?.authorize(context)===true;
 const insideRegisteredWorld=session=>{if(!session)return false;try{const worlds=typeof host.get==='function'?host.get('dshWorldProfile'):host.dshWorldProfile;for(const room of worlds?.rooms?.values()||[]){if(room.authorize(session)!==undefined)return true;if(session.header?.cwd&&path.resolve(session.header.cwd).toLowerCase()===path.resolve(room.path).toLowerCase())return true}}catch{return true}return false};
 const nativeScope=context=>{const session=context?.agent?.session;if(!session||session.id==='body-public-'+character+'-qq')return false;if(insideRegisteredWorld(session))return false;return isBoundSession(session)||activePresetSet().has(resolvePreset(context))};
 const bridgeScope=context=>{if(settings.read().qq.mode!=='external')return false;if(settings.read().world.enabled&&settings.read().world.ownerQQ)return false;if(!settings.read().features.qq)return false;try{const adapter=host.get?.('bodyChatAdapter')||host.bodyChatAdapter;return adapter?.character===character&&adapter.version===1&&typeof adapter.authorize==='function'&&adapter.authorize(context)}catch{return false}};
 const privateScope=context=>nativeScope(context)||bridgeScope(context)||worldScope(context);
 // Cordis contexts are proxies: inheriting one forwards assignments into the
 // host service registry. Keep overrides on our own object and bind host APIs.
 const overrides=Object.create(null),ctx=new Proxy(overrides,{get(target,key){if(Object.hasOwn(target,key))return target[key];const value=Reflect.get(host,key,host);return typeof value==='function'?value.bind(host):value},has(target,key){return Object.hasOwn(target,key)||key in host}});ctx.effect=fn=>host.effect(fn);
 ctx.tools={register(tool){const flag=toolFeature(tool.name);const wrapped={...tool,description:tool.description.replaceAll('汐',settings.read().displayName),async execute(args,context){if(!privateScope(context))throw Error('BODY_PRIVATE_SCOPE_REQUIRED：仅配置的私人会话可以访问 Body');assertFeature(flag);if(tool.name==='body_activity'&&['tease','self_play'].includes(args?.activity))assertFeature('body');if(tool.name==='body_record'&&args?.milkAction)assertFeature('lactation');return tool.execute.call(this,args,context)}};toolDefinitions.set(wrapped.name,wrapped);return host.tools.register(wrapped)}};
 function prompt(spec){const featureName=spec.name==='body-public-room-mode'||spec.name?.includes('memory')?null:spec.name?.includes('identity')||spec.name?.includes('persona')?'persona':'body';return {...spec,text(context){if(!privateScope(context)||!feature(featureName)||featureName==='persona'&&worldScope(context))return '';const value=typeof spec.text==='function'?spec.text(context):spec.text;if(featureName==='persona'&&value)observe('persona',{preset:resolvePreset(context)});if(!bridgeScope(context))return value;const rendered=String(value||''),replaceTools=text=>text.replace(/\bbody_[a-z_]+\b/g,name=>toolDefinitions.has(name)?'mcp__snowluma__'+name:name);if(spec.name?.includes('memory')){const split=rendered.indexOf('\n');return split<0?replaceTools(rendered):replaceTools(rendered.slice(0,split))+rendered.slice(split)}return replaceTools(rendered)}}}
 ctx.systemPrompt={section:spec=>host.systemPrompt.section(prompt(spec)),...(host.systemPrompt.context?{context:spec=>host.systemPrompt.context(prompt(spec))}:{})};
 function authorize(req,peer){if(peer&&!peer.signal?.aborted)return null;let connection;try{connection=host.get?.('connection')||host.connection}catch{}if(typeof connection?.requestRejection==='function'){const denied=connection.requestRejection(req);return denied===undefined||denied===null||denied===false?null:typeof denied==='number'?denied:403}let auth;try{auth=host.get?.('connection.authentication')||connection?.authentication}catch{}if(typeof auth?.authenticate==='function'){const result=auth.authenticate(req);return result?.peer&&!result.peer.signal?.aborted?null:typeof result?.rejection==='number'?result.rejection:401}return 503}
 ctx.webServer={register(spec){const old=spec.handler;return host.webServer.register({auth:'required',...spec,handler:async(req,res,peer)=>{const denied=authorize(req,peer);if(denied)return nativeReply(json({ok:false,code:'BODY_HOST_AUTH_REQUIRED',error:'请从已登录的 DSH 界面使用 Body'},denied),res);const route=new URL(req.url||spec.path,'http://localhost').pathname,flag=routeFeature(route);if((req.method||'GET')!=='GET'&&!feature(flag))return nativeReply(json({ok:false,code:'BODY_FEATURE_DISABLED',error:'该功能已关闭或联动未配置：'+FEATURE_LABELS[flag]}),res);if(/\/(portrait|organ|scene)\//.test(route))return nativeReply(assets.response(route,settings.read()),res);return old(req,res,peer)}})}};
 function initializeState(s){if(!s.publicEditionVersion){s.publicEditionVersion=1;s.wallet={...s.wallet,balance:Number(s.wallet?.balance||0)+1000,earnedTotal:Number(s.wallet?.earnedTotal||0)+1000};s.walletRewards=[...(s.walletRewards||[]),{id:'public-welcome-v1',amount:1000,source:'local-game-reward',at:new Date().toISOString()}]}s.publicFeatures=features();s.publicSolitudeEvolution=settings.read().local.solitudeEvolution!==false;s.publicProfile={character,displayName:settings.read().displayName,ownerName:settings.read().ownerName};return s}
 function basePersona(){const profile=settings.read(),dir=path.join(runtimeHome,'surfcore','characters',character);fs.mkdirSync(dir,{recursive:true});const file=path.join(dir,'persona.md');if(!fs.existsSync(file))fs.writeFileSync(file,`# Body 基础人设\n\n你是一位年龄在18岁以上的成年虚构角色。你的名字和对用户的称呼以身份底座为准。你有自己的兴趣、判断和生活。身体状态与共同经历以已核验记录为准，不能凭状态编造经历。\n`)}
 function ensurePersona(){if(feature('persona'))basePersona()}
 function captureNative(session,event,preset=resolvePreset({agent:{session}})){if(!nativeScope({agent:{session}}))return false;const allowedPresets=activePresetSet();const allowPreset=isBoundSession(session)?[preset||session?.header?.agentPreset||'standard']:[...allowedPresets];return local.capture({id:session.id,header:{...session.header,agentPreset:preset||session?.header?.agentPreset||'standard'}},event,Date.now(),allowPreset)}
 function captureHistory(session){if(!nativeScope({agent:{session}})||!settings.read().local.experiences||typeof session.snapshotEvents!=='function')return 0;const end=Number(session.seq)||0,start=Math.max(0,end-512);let preset=session.header?.agentPreset,count=0;for(let from=0;from<end;from+=128){let i=from;for(const event of session.snapshotEvents(from,Math.min(end,from+128))){if(event.type==='agent-preset/selected')preset=event.data.agentPreset;else if(i>=start&&captureNative(session,event,preset))count++;i++}}return count}
 async function listBindableSessions(){
  const bound=boundSessionSet(),roomSessionId=roomHome?.status?.()?.sessionId||null;
  const workspaces=new Map();
  try{
   const reg=host.get?.('workspaceRegistry')||host.workspaceRegistry;
   const list=typeof reg?.list==='function'?reg.list():[];
   for(const w of list||[]){
    const title=w.title||path.basename(workspaceDirectory(reg,w))||w.id;
    for(const sid of w.sessionIds||[])workspaces.set(sid,{workspaceId:w.id,workspaceTitle:title,archived:false});
   }
   for(const sid of reg?.archivedSessionIds||[]){
    const cur=workspaces.get(sid)||{};workspaces.set(sid,{...cur,archived:true});
   }
  }catch{}
  let items=[];let available=false;let reason='';
  try{
   const sc=host.get?.('sessionController')||host.sessionController;
   if(typeof sc?.list==='function'){
    available=true;
    const raw=await sc.list();
    items=Array.isArray(raw)?raw:(Array.isArray(raw?.items)?raw.items:[]);
   }else{
    reason='当前宿主未提供会话列表接口，你可以直接在下方手动输入会话 ID 绑定。';
   }
  }catch(error){
   reason='读取宿主会话列表失败：'+String(error?.message||error);
  }
  const rows=[];const seen=new Set();
  for(const item of items){
   const sid=String(item?.sessionId||item?.id||'').trim();if(!sid||seen.has(sid))continue;
   if(sid==='body-public-'+character+'-qq')continue;
   const fakeSess={id:sid,header:{cwd:item?.cwd,agentPreset:item?.agentPreset}};
   if(insideRegisteredWorld(fakeSess))continue;
   seen.add(sid);
   const ws=workspaces.get(sid)||{};
   const isRoomHome=Boolean(roomSessionId&&sid===roomSessionId)||sid===`body-public-${character}-home`;
   const preset=String(item?.agentPreset||item?.projections?.values?.agentPreset||'standard');
   rows.push({
    sessionId:sid,
    title:String(item?.title||item?.projections?.values?.title||item?.projections?.values?.sessionListMetadata?.title||sid).slice(0,80),
    workspaceTitle:ws.workspaceTitle||(item?.cwd?path.basename(String(item.cwd)):'默认工作区'),
    agentPreset:preset,
    updatedAt:Number(item?.updatedAt)||0,
    archived:Boolean(ws.archived),
    isRoomHome,
    bound:bound.has(sid),
    viaPreset:activePresetSet().has(preset),
   });
  }
  // Also preserve manually bound IDs not currently returned by list() so user can always unbind them.
  for(const sid of bound){
   if(seen.has(sid))continue;
   rows.push({sessionId:sid,title:sid,workspaceTitle:'已保存的绑定',agentPreset:'',updatedAt:0,archived:false,isRoomHome:false,bound:true,viaPreset:false,missing:true});
  }
  rows.sort((a,b)=>(b.bound?1:0)-(a.bound?1:0)||(b.updatedAt-a.updatedAt));
  return {available,reason,sessions:rows.slice(0,100),boundSessions:[...bound],extraPresets:[...(settings.read().bindings?.presets||[])],roomPreset:presetId};
 }
 const nativeUsageFile=path.join(baseHome,'body-public',character,'token-usage-ledger.json');
 if(typeof host.on==='function'){const off=host.on('session/event',(session,event)=>{recordSessionEventUsage(nativeUsageFile,session,event);if(!nativeScope({agent:{session}}))return;markContact(event);if(captureNative(session,event))observe('memoryWrite',{provider:'builtin'});if(event.type==='assistant/message'&&event.data?.message?.source?.kind==='model')observe('model',{preset:resolvePreset({agent:{session}})})});if(typeof off==='function')host.effect(()=>off)}
 const memoryCore=()=>{const core=globalThis[Symbol.for('dsh-xi-core')];return core?.mode==='full'&&core.roleId===character&&core.client?core:null};
 if(typeof host.on==='function'){const off=host.on('system-prompt/assemble',async(assembly,context,next)=>{const result=await next();return privateScope(context)||!Array.isArray(result?.tools)?result:{...result,tools:result.tools.filter(t=>!toolDefinitions.has(t.name))}});if(typeof off==='function')host.effect(()=>off)}
 function readAgreements(now=Date.now()){
  const cfg=settings.read()
  if(!cfg.local.experiences||!feature('growth'))return null
  const bridge=feature('qq')||worldStatus()?.available===true
  const allowedPresets=activePresetSet(),allowedSessions=boundSessionSet()
  const room=roomService?.store.read()
  const withdrawn=new Set((room?.diaries||[]).filter(d=>d.retracted).map(d=>d.runId))
  return agreementContext(local.read().records,(room?.runs||[]).filter(r=>!withdrawn.has(r.id)),now,
    r=>r.source==='native-private'?(allowedPresets.has(r.preset)||allowedSessions.has(r.sourceSessionId)):bridge)
 }
 return {ctx,authorize,readAgreements,contacts,memoryLink,memoryCore,captureHistory,listBindableSessions,baseHome,runtimeHome,nativeUsageFile,character,settings,assets,data,local,view,syncChat,bindBrain:service=>{brainService=service},bindRoom:service=>{roomService=service},bindRoomHome:service=>{roomHome=service},get room(){return roomService},presetId,experience,observe,features,feature,assertFeature,privateScope,nativeScope,companionScope:context=>resolvePreset(context)===presetId&&nativeScope(context),bridgeScope,worldScope,worldAdapter,worldStatus,captureWorld,toolDefinitions:()=>[...toolDefinitions.values()],initializeState,ensurePersona,config:{...config,character,contextPresets:[...presetSet],surfcoreRoot:config.adapters?.qqRoot?path.resolve(config.adapters.qqRoot):path.join(runtimeHome,'integrations','qq-unconfigured'),roomDir:config.adapters?.roomRoot?path.resolve(config.adapters.roomRoot):path.join(runtimeHome,'integrations','room-unconfigured'),desktopPassive:config.desktopPassive!==false,displayName:settings.read().displayName}};
}
