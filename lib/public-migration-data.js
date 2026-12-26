import fs from 'node:fs';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import {migrate} from './store.js';
import {createLocalExperiences} from './local-companion.js';
import {createPublicConfig,validateCharacter} from './public-config.js';
import {validateRoom,emptyRoom} from './public-room.js';
import {MIGRATION_MAX_BYTES,PERSONA_FILES,portableSettings,ownedPath,capturePortraits,validatePortraits,capturePersona,validatePersona,validateBudget,mergeBudget,portableCoordination,mergeCoordination} from './migration-content.js';

export {MIGRATION_MAX_BYTES};
export const SAVE_SLOT_COUNT=12;
const AUTO_BACKUP_LIMIT=12;
const SAVE_ID_RE=/^(?:slot-(?:0[1-9]|1[0-2])|[\dTZ.-]+-[a-f0-9-]+)\.json$/;
const PHASE_LABELS={calm:'平静',stirring:'微澜',yearning:'渴求',heat:'发情',overflow:'失控'};
const THEME_LABELS={default:'默认',yandere:'病娇',siren:'魅惑',intimate_siren:'魅惑',tsundere:'傲娇',scheming:'腹黑',soft_sister:'娇软',melancholy:'忧郁',maternal_mother:'温柔照顾',mesugaki:'雌小鬼'};
const digest=value=>createHash('sha256').update(value).digest('hex');
const stamp=()=>new Date().toISOString();
const encode=value=>JSON.stringify(value,null,2);
const cleanLabel=value=>String(value||'').replace(/[\r\n\t]+/g,' ').trim().slice(0,60);
const parseSlot=id=>{const m=/^slot-(0[1-9]|1[0-2])\.json$/.exec(String(id||''));return m?Number(m[1]):null};
const phaseForDesire=d=>d>=85?'overflow':d>=65?'heat':d>=42?'yearning':d>=20?'stirring':'calm';
const normalizeTheme=raw=>{const t=String(raw||'default');return Object.hasOwn(THEME_LABELS,t)?t:'default'};
export function sealSave(payload){const {integrity,...rest}=payload;return {...rest,integrity:{algorithm:'sha256',payloadSha256:digest(JSON.stringify(rest))}}}

export function createPublicData({baseHome,runtimeHome,character,settingsFile,settings}){
 validateCharacter(character);
 const home=fs.existsSync(baseHome)?fs.realpathSync(baseHome):path.resolve(baseHome),roleRoot=ownedPath(home,'body-public/'+character);
 if(path.resolve(runtimeHome)!==path.resolve(baseHome,'body-public',character,'runtime'))throw Error('MIGRATION_RUNTIME_MISMATCH');
 const config=settings||createPublicConfig(home,character),relative='runtime/surfcore/characters/'+character+'/',bodyRelative=relative+'body/',bodyRoot=ownedPath(roleRoot,bodyRelative),stateFile=ownedPath(roleRoot,bodyRelative+'state.json'),sessionsFile=ownedPath(roleRoot,bodyRelative+'sessions.jsonl'),marker=ownedPath(roleRoot,bodyRelative+'state.json.public-restore.json');
 const saves=ownedPath(roleRoot,'save'),legacyBackups=ownedPath(roleRoot,'backups'),indexFile=ownedPath(roleRoot,'save/index.json');
 const read=(rel,fallback)=>{const file=ownedPath(roleRoot,rel);return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):fallback};
 const emptyBudget=()=>({version:1,character,attempts:[]});

 function readIndex(){
  try{
   if(!fs.existsSync(indexFile))return {version:1,entries:{}};
   const parsed=JSON.parse(fs.readFileSync(indexFile,'utf8'));
   if(parsed&&parsed.version===1&&parsed.entries&&typeof parsed.entries==='object'&&!Array.isArray(parsed.entries))return parsed;
  }catch{}
  return {version:1,entries:{}};
 }
 function writeIndex(index){
  fs.mkdirSync(saves,{recursive:true});
  const tmp=ownedPath(roleRoot,'save/index.json.tmp-'+randomUUID());
  try{fs.writeFileSync(tmp,encode(index));fs.renameSync(tmp,indexFile)}
  finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
 }
 function extractMeta(id,save,bytes,opts={}){
  const slot=opts.slot!==undefined?opts.slot:parseSlot(id);
  const kind=opts.kind||(slot?'slot':opts.legacy?'legacy':'quick');
  const desire=Math.max(0,Math.min(100,Math.round(Number(save?.state?.desire)||0)));
  const loneliness=Math.max(0,Math.min(100,Math.round(Number(save?.state?.loneliness)||0)));
  const phase=phaseForDesire(desire);
  const uiTheme=save?.settings?.ui?.customTheme;
  const rawTheme=uiTheme&&uiTheme!=='auto'?uiTheme:(save?.state?.personality?.dominant||'default');
  const theme=normalizeTheme(rawTheme);
  const displayName=String(save?.settings?.displayName||save?.state?.publicProfile?.displayName||character).slice(0,40);
  const ownerName=String(save?.settings?.ownerName||save?.state?.publicProfile?.ownerName||'').slice(0,40);
  return {
   id,
   slot,
   kind,
   label:cleanLabel(opts.label),
   createdAt:typeof save?.createdAt==='string'&&Number.isFinite(Date.parse(save.createdAt))?save.createdAt:stamp(),
   bytes:Number(bytes)||0,
   version:Number(save?.version)||2,
   displayName,
   ownerName,
   desire,
   loneliness,
   phase,
   phaseLabel:PHASE_LABELS[phase]||'平静',
   theme,
   themeLabel:THEME_LABELS[theme]||'默认',
   experienceRecords:Array.isArray(save?.localExperiences?.records)?save.localExperiences.records.length:0,
   portraitSlots:save?.portraits?.images&&typeof save.portraits.images==='object'?Object.keys(save.portraits.images).length:0,
   legacy:Boolean(opts.legacy),
  };
 }
 function resolveSaveFile(id){
  if(typeof id!=='string'||path.basename(id)!==id||!SAVE_ID_RE.test(id))throw Error('备份编号无效');
  const primary=ownedPath(roleRoot,'save/'+id);
  if(fs.existsSync(primary))return {file:primary,legacy:false};
  const fallback=ownedPath(roleRoot,'backups/'+id);
  if(fs.existsSync(fallback))return {file:fallback,legacy:true};
  throw Error('备份编号无效');
 }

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

 function pruneAutoBackups(index){
  const autos=Object.values(index.entries||{}).filter(e=>e&&e.kind==='auto'&&!e.slot&&!e.legacy).sort((a,b)=>Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0));
  if(autos.length<=AUTO_BACKUP_LIMIT)return;
  for(const stale of autos.slice(AUTO_BACKUP_LIMIT)){
   try{const file=ownedPath(roleRoot,'save/'+stale.id);if(fs.existsSync(file))fs.unlinkSync(file)}catch{}
   delete index.entries[stale.id];
  }
 }

 function backup(options={}){
  const opts=options&&typeof options==='object'?options:{};
  let slot=null;
  if(opts.slot!==undefined&&opts.slot!==null&&opts.slot!==''){
   const num=Number(opts.slot);
   if(!Number.isInteger(num)||num<1||num>SAVE_SLOT_COUNT)throw Error(`存档槽位必须在 1–${SAVE_SLOT_COUNT} 之间`);
   slot=num;
  }
  const kind=slot?'slot':(['quick','auto'].includes(opts.kind)?opts.kind:'quick');
  const saveObj=capture();
  const payload=encode(saveObj);
  fs.mkdirSync(saves,{recursive:true});
  const id=slot?`slot-${String(slot).padStart(2,'0')}.json`:stamp().replace(/[:.]/g,'-')+'-'+randomUUID()+'.json';
  const target=ownedPath(roleRoot,'save/'+id);
  const tmp=ownedPath(roleRoot,'save/'+id+'.tmp-'+randomUUID());
  try{fs.writeFileSync(tmp,payload);fs.renameSync(tmp,target)}
  finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
  const bytes=Buffer.byteLength(payload);
  const meta=extractMeta(id,saveObj,bytes,{slot,kind,label:opts.label,legacy:false});
  const index=readIndex();
  index.entries[id]=meta;
  if(kind==='auto')pruneAutoBackups(index);
  writeIndex(index);
  return {...meta,sha256:digest(payload)};
 }

 function list(){
  const index=readIndex();
  const found=[];
  const seen=new Set();
  let dirty=false;
  const scan=(dir,legacy)=>{
   if(!fs.existsSync(dir))return;
   for(const id of fs.readdirSync(dir)){
    if(!SAVE_ID_RE.test(id)||seen.has(id))continue;
    seen.add(id);
    const file=ownedPath(roleRoot,(legacy?'backups/':'save/')+id);
    const stat=fs.statSync(file);
    let entry=index.entries[id];
    if(!entry||entry.bytes!==stat.size||Boolean(entry.legacy)!==legacy){
     try{
      const parsed=JSON.parse(fs.readFileSync(file,'utf8'));
      entry=extractMeta(id,parsed,stat.size,{
       slot:parseSlot(id),
       kind:entry?.kind||(parseSlot(id)?'slot':legacy?'legacy':'quick'),
       label:entry?.label||'',
       legacy,
      });
     }catch{
      entry={id,slot:parseSlot(id),kind:legacy?'legacy':'quick',label:entry?.label||'',createdAt:stat.mtime.toISOString(),bytes:stat.size,version:2,displayName:character,ownerName:'',desire:0,loneliness:0,phase:'calm',phaseLabel:'平静',theme:'default',themeLabel:'默认',experienceRecords:0,portraitSlots:0,legacy};
     }
     index.entries[id]=entry;
     dirty=true;
    }
    found.push({...entry});
   }
  };
  scan(saves,false);
  scan(legacyBackups,true);
  for(const id of Object.keys(index.entries)){if(!seen.has(id)){delete index.entries[id];dirty=true}}
  if(dirty&&fs.existsSync(saves))try{writeIndex(index)}catch{}
  return found.sort((a,b)=>(Date.parse(b.createdAt||0)-Date.parse(a.createdAt||0))||b.id.localeCompare(a.id));
 }

 function deleteBackup(id){
  const {file}=resolveSaveFile(id);
  fs.unlinkSync(file);
  const index=readIndex();
  if(index.entries[id]){delete index.entries[id];if(fs.existsSync(saves))try{writeIndex(index)}catch{}}
  return {deleted:id};
 }

 function renameBackup(id,label){
  const {file,legacy}=resolveSaveFile(id);
  const cleaned=cleanLabel(label);
  const index=readIndex();
  const stat=fs.statSync(file);
  let entry=index.entries[id];
  if(!entry){
   const parsed=JSON.parse(fs.readFileSync(file,'utf8'));
   entry=extractMeta(id,parsed,stat.size,{slot:parseSlot(id),kind:parseSlot(id)?'slot':legacy?'legacy':'quick',label:cleaned,legacy});
  }else{
   entry={...entry,label:cleaned};
  }
  index.entries[id]=entry;
  writeIndex(index);
  return entry;
 }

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
   for(const[rel,content]of files){const file=ownedPath(roleRoot,rel);fs.mkdirSync(path.dirname(file),{recursive:true});const temp=ownedPath(roleRoot,rel+'.migration-'+randomUUID());const old=fs.existsSync(file)?fs.readFileSync(file):null;fs.writeFileSync(temp,content);staged.push({file,temp,old})}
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
 function restore(save,opts={}){
  const raw=safeState(validate(save));
  const currentConfig=config.read();
  const job={version:2,quarantineId:randomUUID(),character,state:raw,sessions:save.sessions,...(Object.hasOwn(save,'room')?{room:save.room||emptyRoom(character)}:{}),...(Object.hasOwn(save,'localExperiences')?{localExperiences:save.localExperiences||{version:1,character,records:[],requests:{}}}:{})};
  {
   const imported=portableSettings(save.version===2?save.settings:currentConfig);
   imported.revision=currentConfig.revision+1;
   imported.room.autoEnabled=false;imported.room.catchUpOffline=false;imported.world.enabled=false;imported.qq.enabled=false;imported.memoryWrite={body:false,room:false,growth:false};
   if(opts?.keepBindings===true&&Array.isArray(currentConfig?.bindings?.sessions)){
    imported.bindings={...(imported.bindings||{sessions:[],presets:[]}),sessions:[...currentConfig.bindings.sessions]};
   }
   for(const name of ['qq','memory','room','autoReview','outreach'])imported.features[name]=false;
   job.coordination=save.version===2?save.coordination:null;job.settings=imported;if(save.version===2){job.portraits=save.portraits;job.persona=save.persona;job.roomBudget=mergeBudget(save.roomBudget,read('room-budget.json',emptyBudget()),character,save.room)}
  }
  operations(job);
  const previous=backup({kind:'auto',label:opts?.backupLabel||'读档前自动保护'});
  fs.mkdirSync(bodyRoot,{recursive:true});fs.writeFileSync(marker,encode(job));recoverRestore();
  return {restored:true,saveVersion:save.version,settingsRestored:save.version===2,portraitSlots:Object.keys(save.portraits?.images||{}).length,devicesStopped:true,externalMessagesReplayed:false,automaticActivityPaused:true,externalConnectionsPaused:true,bindingsPreserved:opts?.keepBindings===true,backup:previous};
 }
 function readBackup(id){const {file}=resolveSaveFile(id);return JSON.parse(fs.readFileSync(file,'utf8'))}
 function readBackupRaw(id){const {file}=resolveSaveFile(id);return fs.readFileSync(file,'utf8')}
 return {capture,validate,inspect,backup,list,deleteBackup,renameBackup,restore,restoreLocal:(id,opts)=>restore(readBackup(id),opts),readBackup,readBackupRaw,recoverRestore,slotCount:SAVE_SLOT_COUNT,paths:{bodyRoot,stateFile,sessionsFile,backups:saves,saves,legacyBackups,roleRoot,marker,indexFile}};
}
