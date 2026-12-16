import fs from 'node:fs';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import {migrate} from './store.js';
import {createLocalExperiences} from './local-companion.js';
import {createPublicConfig,validateCharacter} from './public-config.js';
import {validateRoom,emptyRoom} from './public-room.js';
import {MIGRATION_MAX_BYTES,PERSONA_FILES,portableSettings,ownedPath,capturePortraits,validatePortraits,capturePersona,validatePersona,validateBudget,mergeBudget,portableCoordination,mergeCoordination} from './migration-content.js';

export {MIGRATION_MAX_BYTES};
const digest=value=>createHash('sha256').update(value).digest('hex');
const stamp=()=>new Date().toISOString();
const encode=value=>JSON.stringify(value,null,2);
export function sealSave(payload){const {integrity,...rest}=payload;return {...rest,integrity:{algorithm:'sha256',payloadSha256:digest(JSON.stringify(rest))}}}
export function createPublicData({baseHome,runtimeHome,character,settingsFile,settings}){
 validateCharacter(character);
 const home=fs.existsSync(baseHome)?fs.realpathSync(baseHome):path.resolve(baseHome),roleRoot=ownedPath(home,'body-public/'+character);
 if(path.resolve(runtimeHome)!==path.resolve(baseHome,'body-public',character,'runtime'))throw Error('MIGRATION_RUNTIME_MISMATCH');
 const config=settings||createPublicConfig(home,character),relative='runtime/surfcore/characters/'+character+'/',bodyRelative=relative+'body/',bodyRoot=ownedPath(roleRoot,bodyRelative),stateFile=ownedPath(roleRoot,bodyRelative+'state.json'),sessionsFile=ownedPath(roleRoot,bodyRelative+'sessions.jsonl'),marker=ownedPath(roleRoot,bodyRelative+'state.json.public-restore.json'),backups=ownedPath(roleRoot,'backups');
 const read=(relative,fallback)=>{const file=ownedPath(roleRoot,relative);return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):fallback};
 const emptyBudget=()=>({version:1,character,attempts:[]});
 function capture(){
  ownedPath(home,'body-public/'+character);ownedPath(roleRoot,bodyRelative+'state.json');ownedPath(roleRoot,bodyRelative+'sessions.jsonl');ownedPath(roleRoot,'settings.json');
  const state=fs.existsSync(stateFile)?JSON.parse(fs.readFileSync(stateFile,'utf8')):null,sessions=fs.existsSync(sessionsFile)?fs.readFileSync(sessionsFile,'utf8'):'';
  const save=sealSave({format:'dsh-body-save',version:2,character,createdAt:stamp(),state,sessions,localExperiences:read('experiences.json',null),room:read('room.json',null),coordination:portableCoordination(read(relative+'coordination/state.json',null)),settings:portableSettings(config.read()),portraits:capturePortraits(roleRoot),persona:capturePersona(roleRoot,character),roomBudget:validateBudget(read('room-budget.json',emptyBudget()),character)});
  if(Buffer.byteLength(JSON.stringify(save))>MIGRATION_MAX_BYTES)throw Error('迁移包最大256MB');return save;
 }
 function validate(save){
  if(!save||save.format!=='dsh-body-save'||![1,2].includes(save.version)||!save.state||typeof save.sessions!=='string')throw Error('存档格式不受支持');
  if(save.character!==character)throw Error('MIGRATION_CHARACTER_MISMATCH：请在相同角色标识的独立环境中恢复');
  if(Buffer.byteLength(JSON.stringify(save))>(save.version===1?24*1024*1024:MIGRATION_MAX_BYTES))throw Error('存档或迁移包超过大小限制');
  if(save.version===2){
   const {integrity,...payload}=save;if(integrity?.algorithm!=='sha256'||digest(JSON.stringify(payload))!==integrity.payloadSha256)throw Error('MIGRATION_CHECKSUM_MISMATCH：迁移包损坏或内容已被修改');
   portableCoordination(save.coordination);portableSettings(save.settings);validatePortraits(save.portraits);validatePersona(save.persona);validateBudget(save.roomBudget,character);
   if(Buffer.byteLength(JSON.stringify({state:save.state,sessions:save.sessions,room:save.room,localExperiences:save.localExperiences,roomBudget:save.roomBudget}))>24*1024*1024)throw Error('迁移包中的状态与经历最大24MB');
  }
  if(save.room)validateRoom(save.room,character);
  if(save.localExperiences)createLocalExperiences(home,character,{read:()=>({local:{}})}).validate(save.localExperiences);
  const s=save.state;
  if(s.publicLife){const l=s.publicLife;if(l.version!==1||!Array.isArray(l.records)||l.records.length>2000||!Array.isArray(l.plans)||l.plans.length>2000||!l.requests||typeof l.requests!=='object'||Array.isArray(l.requests)||l.records.some(r=>!r||typeof r.id!=='string'||typeof r.text!=='string'||!Number.isFinite(Date.parse(r.at)))||l.plans.some(p=>!p||typeof p.id!=='string'||typeof p.activity!=='string'||!Number.isFinite(Date.parse(p.dueAt))))throw Error('简化生活存档格式无效')}
  if(!s.body||!s.stats||!s.personality||typeof s.personality!=='object'||Array.isArray(s.personality))throw Error('存档缺少必要字段');
  for(const key of ['desire','loneliness'])if(!Number.isFinite(s[key])||s[key]<0||s[key]>100)throw Error('存档数值无效');
  for(const line of save.sessions.split(/\r?\n/).filter(Boolean)){const r=JSON.parse(line);if(!r||typeof r!=='object'||Array.isArray(r))throw Error('事件流水无效')}
  return migrate(structuredClone(s),Date.now());
 }
 function inspect(save){validate(save);return {version:save.version,character,displayName:save.settings?.displayName||save.state.publicProfile?.displayName||character,settingsIncluded:save.version===2,portraitSlots:Object.keys(save.portraits?.images||{}).length,uniqueImages:Object.keys(save.portraits?.blobs||{}).length,personaFiles:Object.keys(save.persona?.files||{}).length,experienceRecords:save.localExperiences?.records?.length||0,modelAttempts:save.roomBudget?.attempts?.length||save.room?.runs?.length||0,warnings:save.version===1?['旧版存档不包含设置与立绘，保留目标环境的现有资料。']:['恢复后停止设备、进入休眠、暂停自动活动与外部联动；模型配置需在目标宿主重新核对。']}}
 function backup(){
  const payload=encode(capture());fs.mkdirSync(backups,{recursive:true});const id=stamp().replace(/[:.]/g,'-')+'-'+randomUUID()+'.json';fs.writeFileSync(ownedPath(roleRoot,'backups/'+id),payload);return {id,sha256:digest(payload),bytes:Buffer.byteLength(payload),version:2};
 }
 function list(){return fs.existsSync(backups)?fs.readdirSync(backups).filter(n=>/^[\dTZ.-]+-[a-f0-9-]+\.json$/.test(n)).sort().reverse().map(id=>({id,bytes:fs.statSync(ownedPath(roleRoot,'backups/'+id)).size})):[]}
 function safeState(migrated){
  const raw=structuredClone(migrated);raw.publicEditionVersion=1;
  for(const rt of Object.values(raw.deviceRuntime||{})){rt.enabled=false;rt.level=0;rt.sessionId=null;rt.stopAt=null;if(rt.inflationLevel!==undefined)rt.inflationLevel=0}
  raw.toyChallenge={...raw.toyChallenge,sessionId:null,meter:0,pendingClimax:null,status:'cancelled',lastAt:Date.now()};raw.rest={sleeping:true,since:stamp(),reason:'restored-save'};
  raw.archivedRestoreWork={at:stamp(),memoryOutbox:raw.memoryOutbox||[],roomToyOutbox:raw.roomToyOutbox||[],roomShopOutbox:raw.roomShopOutbox||[],sceneOutbox:raw.sceneOutbox||[],lactationOutbox:raw.lactationOutbox||[],pendingBodySignal:raw.pendingBodySignal||null};
  for(const name of ['memoryOutbox','roomToyOutbox','roomShopOutbox','sceneOutbox','lactationOutbox'])raw[name]=[];raw.pendingBodySignal=null;
  return raw;
 }
 function preparedRoom(room){
  if(!room)return room;const next=validateRoom(room,character);
  for(const run of next.runs)if(['running','staged'].includes(run.status)){run.status='interrupted';run.error='恢复存档不重放旧活动';delete run.decision}
  next.nextAt=null;next.lastAutoScanAt=stamp();return next;
 }
 function operations(job){
  const result=[[bodyRelative+'state.json',encode(job.state)],[bodyRelative+'sessions.jsonl',job.sessions]];
  if(job.room)result.push(['room.json',encode(preparedRoom(job.room))]);
  if(job.localExperiences)result.push(['experiences.json',encode(job.localExperiences)]);
  if(job.roomBudget)result.push(['room-budget.json',encode(mergeBudget(job.roomBudget,read('room-budget.json',emptyBudget()),character,job.room))]);
  if(job.persona){validatePersona(job.persona);for(const name of PERSONA_FILES)result.push([relative+name,job.persona.files[name]||'']);for(const[name,text]of Object.entries(job.persona.snapshots))result.push([bodyRelative+'persona-snapshots/'+name,text])}
  if(job.portraits){const files=validatePortraits(job.portraits),manifest={version:1,images:{}};for(const f of files)result.push(['portraits/'+f.digest+'.'+f.ext,f.bytes]);for(const[key,id]of Object.entries(job.portraits.images)){const f=files.find(r=>r.digest===id);manifest.images[key]={file:id+'.'+f.ext,mime:f.mime,sha256:id,bytes:f.bytes.length}}result.push(['portraits/manifest.json',encode(manifest)])}
  if(Object.hasOwn(job,'coordination')){const coordination=mergeCoordination(job.coordination,read(relative+'coordination/state.json',null));if(coordination)result.push([relative+'coordination/state.json',encode(coordination)])}
  if(job.settings)result.push(['settings.json',encode(job.settings)]);
  return result;
 }
 function writeTransaction(job){
  const files=operations(job),staged=[],written=[],moved=[];
  try{
   for(const[relative,content]of files){const file=ownedPath(roleRoot,relative);fs.mkdirSync(path.dirname(file),{recursive:true});const temp=ownedPath(roleRoot,relative+'.migration-'+randomUUID());const old=fs.existsSync(file)?fs.readFileSync(file):null;fs.writeFileSync(temp,content);staged.push({file,temp,old})}
   const archiveId=job.quarantineId||digest(JSON.stringify(job)).slice(0,32);if(!/^[a-f0-9-]{20,40}$/.test(archiveId))throw Error('MIGRATION_JOURNAL_INVALID');
   for(const name of ['room-activity-inbox','room-bridge-queue.jsonl','room-bridge-queue.jsonl.processing','growth-reflection-pending.json','lactation-room-inbox','shop-room-inbox','toy-room-inbox']){const source=ownedPath(roleRoot,bodyRelative+name);if(fs.existsSync(source)){const target=ownedPath(roleRoot,'migration-archives/'+archiveId+'/'+name+'-'+randomUUID());fs.mkdirSync(path.dirname(target),{recursive:true});fs.renameSync(source,target);moved.push({source,target})}}
   for(const entry of staged){fs.renameSync(entry.temp,entry.file);written.push(entry)}
  }catch(error){
   let rollbackFailed=false;for(const entry of written.reverse())try{if(entry.old===null)fs.unlinkSync(entry.file);else fs.writeFileSync(entry.file,entry.old)}catch{rollbackFailed=true}for(const entry of moved.reverse())try{fs.renameSync(entry.target,entry.source)}catch{rollbackFailed=true}
   if(!rollbackFailed&&fs.existsSync(marker))fs.unlinkSync(marker);throw error;
  }finally{for(const entry of staged)if(fs.existsSync(entry.temp))fs.unlinkSync(entry.temp)}
 }
 function recoverRestore(){
  if(!fs.existsSync(marker))return;
  const job=JSON.parse(fs.readFileSync(marker,'utf8'));
  if(job.version!==undefined&&(job.version!==2||job.character!==character))throw Error('MIGRATION_JOURNAL_INVALID');
  if(!job.state||typeof job.sessions!=='string')throw Error('MIGRATION_JOURNAL_INVALID');
  writeTransaction(job);fs.unlinkSync(marker);
 }
 function restore(save){
  const raw=safeState(validate(save));
  const job={version:2,quarantineId:randomUUID(),character,state:raw,sessions:save.sessions,...(Object.hasOwn(save,'room')?{room:save.room||emptyRoom(character)}:{}),...(Object.hasOwn(save,'localExperiences')?{localExperiences:save.localExperiences||{version:1,character,records:[],requests:{}}}:{})};
  {
   const imported=portableSettings(save.version===2?save.settings:config.read());imported.revision=config.read().revision+1;imported.room.autoEnabled=false;imported.world.enabled=false;imported.qq.enabled=false;imported.memoryWrite={body:false,room:false,growth:false};
   for(const name of ['qq','memory','room','autoReview','outreach'])imported.features[name]=false;
   job.coordination=save.version===2?save.coordination:null;job.settings=imported;if(save.version===2){job.portraits=save.portraits;job.persona=save.persona;job.roomBudget=mergeBudget(save.roomBudget,read('room-budget.json',emptyBudget()),character,save.room)}
  }
  operations(job);const previous=backup();fs.mkdirSync(bodyRoot,{recursive:true});fs.writeFileSync(marker,encode(job));recoverRestore();
  return {restored:true,saveVersion:save.version,settingsRestored:save.version===2,portraitSlots:Object.keys(save.portraits?.images||{}).length,devicesStopped:true,externalMessagesReplayed:false,automaticActivityPaused:true,externalConnectionsPaused:true,backup:previous};
 }
 function readBackup(id){if(typeof id!=='string'||path.basename(id)!==id||!list().some(x=>x.id===id))throw Error('备份编号无效');return JSON.parse(fs.readFileSync(ownedPath(roleRoot,'backups/'+id),'utf8'))}
 return {capture,validate,inspect,backup,list,restore,restoreLocal:id=>restore(readBackup(id)),readBackup,recoverRestore,paths:{bodyRoot,stateFile,sessionsFile,backups,roleRoot,marker}};
}
