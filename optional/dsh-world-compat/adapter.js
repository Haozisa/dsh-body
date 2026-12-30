import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';
const hash=value=>createHash('sha256').update(value).digest('hex').slice(0,24);
const key=file=>{const resolved=fs.realpathSync(file);return process.platform==='win32'?resolved.toLowerCase():resolved};
const causal=e=>e.type==='user/message'&&['user','dsh-world-life'].includes(e.data?.source?.kind);
const latestInput=session=>{let to=Number(session.seq)||0;if(!to)return session.snapshotEvents?.().filter(causal).at(-1)?.data?.source;for(;to>0;to=Math.max(0,to-256)){const found=session.snapshotEvents?.(Math.max(0,to-256),to).filter(causal).at(-1);if(found)return found.data.source}return null};
// DSH 0.2/0.3 registry entries and controller views have path; v3 uses the default environment.
function workspaceDirectory(registry,workspace){
 try{
  const direct=workspace?.path;
  if(typeof direct==='string'&&direct)return direct;
  const id=workspace?.defaultEnvironmentId;
  if(id==null)return '';
  const dir=registry?.environments?.mainDirectory?.(id);
  return typeof dir==='string'?dir:'';
 }catch{return ''}
}
export function createWorldAdapter({body,service,now=Date.now}){
 let closed=false,lastCall=null,captured=0,lastCaptureError=null;const settings=()=>body.settings().world;
 function registration(){
  const config=settings();if(closed||!config.enabled)return null;
  const world=service('dshWorldProfile')?.rooms?.get(config.worldId);if(!world?.path||typeof world.authorize!=='function')return null;
  const expected=path.join(body.baseHome,'worlds',config.worldId,'room');
  if(!fs.existsSync(expected)||key(world.path)!==key(expected))throw Error('DSH_WORLD_DIRECTORY_MISMATCH');
  return {config,world,root:path.dirname(fs.realpathSync(expected)),room:fs.realpathSync(expected)};
 }
 function readFile(root,relative,maxBytes=256*1024){
  const file=path.resolve(root,relative),rel=path.relative(root,file);if(!rel||rel.startsWith('..')||path.isAbsolute(rel))throw Error('DSH_WORLD_PATH_INVALID');
  if(!fs.existsSync(file))return null;
  let at=root;for(const part of rel.split(path.sep)){at=path.join(at,part);if(fs.lstatSync(at).isSymbolicLink())throw Error('DSH_WORLD_LINK_REFUSED')}
  if(fs.statSync(file).size>maxBytes)throw Error('DSH_WORLD_FILE_TOO_LARGE');return fs.readFileSync(file,'utf8');
 }
 function life(reg){const text=readFile(reg.root,'life.json');if(!text)return {};const value=JSON.parse(text);if(value.version!==1)throw Error('DSH_WORLD_LIFE_VERSION_UNSUPPORTED');return value}
 function allowedSource(source){
  if(!source)return true;
  if(source.identity){const i=source.identity,owner=settings().ownerQQ;return body.settings().features.qq===true&&owner!==''&&i.channel==='qq'&&i.conversationType==='private'&&i.speakerId==='qq:'+owner&&i.conversationId===owner}
  return true;
 }
 function authorize(context){
  try{const reg=registration(),session=context?.agent?.session;if(!reg||!session||typeof reg.world.authorize(session)!=='symbol'||session.id!==life(reg).homeSessionId||key(session.header.cwd)!==key(reg.room))return false;return allowedSource(latestInput(session))}catch{return false}
 }
 function candidate(agent){try{const room=service('dshWorldProfile')?.rooms?.get(settings().worldId);return room?.path&&agent?.session?.header?.cwd&&key(room.path)===key(agent.session.header.cwd)}catch{return false}}
 function home(){
  const reg=registration();if(!reg)return {status:'unavailable',error:settings().enabled?'未发现匹配的 dsh-world 世界，请安装适配包并检查世界标识':'dsh-world兼容未启用'};
  const current=life(reg),registry=service('workspaceRegistry');
  const workspace=registry?.list?.().find(w=>{
   const dir=workspaceDirectory(registry,w);
   try{return Boolean(w.id&&dir&&key(dir)===key(reg.room))}catch{return false}
  });
  if(!current.homeSessionId||!workspace)return {status:'unavailable',external:true,error:'等待 dsh-world 准备原有工作区和家会话'};
  return {status:'ready',external:true,provider:'dsh-world',workspaceId:workspace.id,sessionId:current.homeSessionId,workspaceTitle:workspace.title,sessionTitle:'dsh-world 原有家会话',title:workspace.title,reused:true};
 }
 function sources(){
  const reg=registration();if(!reg||!reg.config.readDiaries)return [];
  const dir=path.join(reg.root,'diary');if(!fs.existsSync(dir))return [];if(fs.lstatSync(dir).isSymbolicLink())throw Error('DSH_WORLD_LINK_REFUSED');
  const recent=fs.readdirSync(dir).filter(n=>/^\d{4}-\d{2}-\d{2}\.md$/.test(n)).sort().slice(-7),prefix=`dsh-world:${reg.config.worldId}:diary:`;
  const anchors=(body.externalSourceIds?.()||[]).filter(id=>id.startsWith(prefix)&&/^\d{4}-\d{2}-\d{2}:[a-f0-9]{24}$/.test(id.slice(prefix.length))).slice(0,128).map(id=>id.slice(prefix.length,prefix.length+10)+'.md');
  return [...new Set([...anchors,...recent])].filter(name=>fs.existsSync(path.join(dir,name))).flatMap(name=>{
   const text=readFile(reg.root,'diary/'+name),file=path.join(dir,name),at=fs.statSync(file).mtimeMs;if(!text?.trim()||at>now())return [];
   return [{id:`dsh-world:${reg.config.worldId}:diary:${name.slice(0,10)}:${hash(text)}`,at:new Date(at).toISOString(),text:text.slice(0,12000),kind:'dsh-world-diary',role:'assistant',subjective:true,fictional:true,sourceIds:[],sourceLabel:'dsh-world生活手记 · 角色主观表达',external:true}];
  });
 }
 function status(){
  const config=settings(),worlds=service('dshWorldProfile')?.rooms,options=worlds?[...worlds.keys()].sort():[];
  if(!config.enabled)return {installed:true,enabled:false,available:false,provider:'dsh-world',worldId:config.worldId,worlds:options,reason:'兼容默认关闭；未读取世界资料',capabilities:[]};
  try{const reg=registration();if(!reg)return {installed:true,enabled:true,available:false,provider:'dsh-world',worldId:config.worldId,worlds:options,reason:'目标世界未在当前DSH加载',capabilities:[]};const state=life(reg),running=JSON.parse(readFile(reg.root,'world.json')||'{"running":false}').running===true;
   return {installed:true,enabled:true,available:true,running,provider:'dsh-world',worldId:config.worldId,worlds:options,consoleUrl:'/dsh-world/worlds/'+encodeURIComponent(config.worldId),reason:running?'使用原世界的家会话、生活与记忆，不创建第二条生活线':'世界已绑定但尚未启动，Body不替世界启动',capabilities:['existing-home','body-tools','private-source-capture','diary-references','world-owned-schedule'],home:home(),nextAlarm:state.alarm||null,review:state.review||null,diaries:sources().map(r=>({...r,text:r.text.slice(0,1200)})),captured,lastCall,lastCaptureError,personaOwner:'dsh-world',bodyGrowthSupplement:config.growthContext,qqOwnerBound:Boolean(config.ownerQQ),qqBodyEnabled:body.settings().features.qq===true&&Boolean(config.ownerQQ)};
  }catch(error){return {installed:true,enabled:true,available:false,provider:'dsh-world',worldId:config.worldId,worlds:options,reason:String(error.message),capabilities:[]}}
 }
 function capture(session,event){
  const context={agent:{session}};if(!authorize(context))return false;
  if(event.type==='user/message'&&(event.data?.source?.kind!=='user'||!allowedSource(event.data.source)))return false;
  if(event.type==='assistant/message'&&event.data?.message?.source?.kind!=='model')return false;
  if(!['user/message','assistant/message'].includes(event.type))return false;
  const ok=body.capture(session,event);if(ok)captured++;return ok;
 }
 function attach(agent){
  const scoped=agent?.ctx;if(!scoped?.tools)return ()=>{};const disposers=[];
  for(const tool of body.tools()){
   const guarded={...tool,async execute(args,context){if(!authorize(context))throw Error('DSH_WORLD_PRIVATE_HOME_REQUIRED');const result=await tool.execute(args,context);lastCall={name:tool.name,at:new Date(now()).toISOString(),ok:true};return result}};
   if(typeof scoped.tools.include==='function')disposers.push(scoped.tools.include({get:name=>name===tool.name&&authorize({agent})?guarded:undefined,getAll:()=>authorize({agent})?[guarded]:[]}));
   else disposers.push(scoped.tools.register(guarded,{when:()=>authorize({agent})}));
  }
  return ()=>{for(const dispose of disposers.reverse())dispose?.()};
 }
 return {version:1,character:body.character,provider:'dsh-world',candidate,authorize,home,sources,status,capture,attach,report:error=>{lastCaptureError=String(error.message).slice(0,180)},close(){closed=true}};
}
