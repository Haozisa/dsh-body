import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';

// DSH 0.2/0.3 registry entries and controller views have path; v3 uses the default environment.
export function workspaceDirectory(registry,workspace){
 try{
  const direct=workspace?.path;
  if(typeof direct==='string'&&direct)return direct;
  const id=workspace?.defaultEnvironmentId;
  if(id==null)return '';
  const dir=registry?.environments?.mainDirectory?.(id);
  return typeof dir==='string'?dir:'';
 }catch{return ''}
}

export const roomName=profile=>profile.room?.name||`${profile.displayName||'大肥鱼'}的小窝`;
const pathKey=value=>{const resolved=fs.realpathSync(value);return process.platform==='win32'?resolved.toLowerCase():resolved};
const missing=error=>error?.name==='ApiSessionNotFound'||error?.constructor?.name==='ApiSessionNotFound'||['SESSION_QUERY_SESSION_NOT_FOUND','session/not-found'].includes(error?.code);

/** Local host references deliberately stay outside portable character saves. */
export function createRoomHome({home,character,cwd,presetId,settings,service}){
 const file=path.join(home,'body-public',character,'room-home.json'),stableId=`body-public-${character}-home`;
 let tail=Promise.resolve(),closed=false,view={status:'pending',title:roomName(settings.read())};
 function read(){
  if(!fs.existsSync(file))return {version:1,character};
  const value=JSON.parse(fs.readFileSync(file,'utf8'));
  if(value.version!==1||value.character!==character||value.sessionId!==undefined&&(typeof value.sessionId!=='string'||!value.sessionId.startsWith(`body-public-${character}-`)))throw Error('BODY_HOME_BINDING_INVALID');
  return value;
 }
 function write(value){
  if(closed)throw Error('BODY_HOME_STOPPED');
  fs.mkdirSync(path.dirname(file),{recursive:true});const temporary=file+'.tmp-'+randomUUID();
  try{fs.writeFileSync(temporary,JSON.stringify(value,null,2));fs.renameSync(temporary,file)}finally{if(fs.existsSync(temporary))fs.unlinkSync(temporary)}
 }
 async function run(){
  const profile=settings.read(),title=roomName(profile),sessionTitle=`${profile.displayName} · ${title}`;
  if(closed)throw Error('BODY_HOME_STOPPED');
  if(profile.world?.enabled){const adapter=service('bodyWorldAdapter');return view=adapter?.home?.()||{status:'unavailable',external:true,title,error:'请先安装并启用dsh-world兼容包'};}
  if(!profile.room.enabled)return view={...view,status:'disabled',title};
  const workspaces=service('workspaceController'),sessions=service('sessionController'),query=service('sessionQuery');
  const readMeta=sessions?.inspect?(id)=>sessions.inspect(id).then(f=>f?.meta||f?.session||f):query?.readSession?(id)=>query.readSession(id).then(f=>f?.session||f?.meta||f):null;
  if(!workspaces?.create||!workspaces?.rename||!sessions?.create||!readMeta||!sessions?.rename)return view={status:'unavailable',title,error:'宿主暂未提供工作区或专属会话服务'};
  fs.mkdirSync(cwd,{recursive:true});
  const binding=read(),created=await workspaces.create({path:cwd}),workspace=created.workspace;
  const registry=service('workspaceRegistry'),directory=workspaceDirectory(registry,workspace);
  if(!workspace?.workspaceId||!directory||pathKey(directory)!==pathKey(cwd))throw Error('BODY_HOME_WORKSPACE_MISMATCH');
  let workspaceTitle=title;
  if(workspace.title!==workspaceTitle){
   try{await workspaces.rename({workspaceId:workspace.workspaceId,title:workspaceTitle})}
   catch(error){if(error?.code!=='workspace/name-conflict')throw error;workspaceTitle=`${title}（${character}）`;await workspaces.rename({workspaceId:workspace.workspaceId,title:workspaceTitle})}
  }
  async function inspect(id){
   if(!id||!id.startsWith(`body-public-${character}-`))return null;
   let meta;try{meta=await readMeta(id)}catch(error){if(missing(error))return null;throw error}
   if(meta?.agentPreset!==presetId||!meta?.cwd||pathKey(meta.cwd)!==pathKey(cwd))return null;
   return meta;
  }
  const candidates=[...new Set([binding.sessionId,...workspace.sessionIds,stableId].filter(Boolean))];
  let sessionId=null,reused=false;
  for(const id of candidates)if(await inspect(id)){sessionId=id;reused=true;break}
  if(!sessionId){
   // A stable ID makes a crash between session creation and binding persistence recoverable.
   // Never adopt an existing foreign session at that ID.
   let occupied=false;try{await readMeta(stableId);occupied=true}catch(error){if(!missing(error))throw error}
   if(occupied)throw Error('BODY_HOME_SESSION_ID_CONFLICT');
   sessionId=stableId;
   write({...binding,workspaceId:workspace.workspaceId,sessionId,phase:'creating'});
   if(closed||!settings.read().room.enabled)return view={status:'disabled',title};
   const result=await sessions.create({sessionId,workspaceId:workspace.workspaceId,agentPreset:presetId});
   if(result.sessionId!==sessionId)throw Error('BODY_HOME_SESSION_CREATE_MISMATCH');
  }
  const archived=Boolean(registry?.archivedSessionIds?.includes(sessionId));
  if(!archived&&!workspace.sessionIds.includes(sessionId)&&reused){
   const entity=registry?.get?.(workspace.workspaceId);
   if(!entity?.attachSession)throw Error('BODY_HOME_SESSION_ATTACH_UNAVAILABLE');
   await entity.attachSession(sessionId);
  }
  if(closed)throw Error('BODY_HOME_STOPPED');
  let acceptedTitle=binding.sessionTitle||sessionTitle;
  if(binding.sessionId!==sessionId||binding.requestedSessionTitle!==sessionTitle||binding.phase!=='ready')acceptedTitle=(await sessions.rename({sessionId,title:sessionTitle})).title;
  write({version:1,character,workspaceId:workspace.workspaceId,sessionId,workspaceTitle,sessionTitle:acceptedTitle,requestedSessionTitle:sessionTitle,phase:'ready'});
  return view={status:'ready',title,workspaceTitle,sessionTitle:acceptedTitle,workspaceId:workspace.workspaceId,sessionId,reused,archived};
 }
 function ensure(){
  const task=tail.then(run).catch(error=>{view={status:'error',title:roomName(settings.read()),error:String(error.message).slice(0,300)};throw error});
  tail=task.catch(()=>{});
  return task;
 }
 return {ensure,status:()=>({...view,title:roomName(settings.read())}),close(){closed=true}};
}
