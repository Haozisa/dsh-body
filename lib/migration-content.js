import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {normalizePublicConfig} from './public-config.js';
import {normalizeQQ} from './public-qq-config.js';
import {PORTRAIT_KEYS} from './public-assets.js';
import {validateUi} from './public-ui.js';
import {COORDINATION_DEFAULTS} from './coordination.js';

export const MIGRATION_MAX_BYTES=256*1024*1024;
export const PORTRAIT_TOTAL_BYTES=128*1024*1024;
export const PERSONA_FILES=['persona.md','persona.full.md','persona.tone.md','persona.daily.md','persona.scenes/qq-private.md','persona.scenes/qq-group.md','persona.scenes/bili.md'];
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const object=value=>value&&typeof value==='object'&&!Array.isArray(value);
export function portableSettings(raw){
 if(!object(raw)||raw.schemaVersion!==1||Object.keys(raw).some(k=>!['schemaVersion','revision','configured','preset','displayName','ownerName','features','assets','local','room','world','qq','ui','memoryWrite','dailyPreset','bindings'].includes(k)))throw Error('MIGRATION_SETTINGS_INVALID');
 const input=Object.fromEntries(['configured','preset','displayName','ownerName','features','local','room','world','qq','memoryWrite','dailyPreset'].filter(k=>Object.hasOwn(raw,k)).map(k=>[k,raw[k]]));
 // Session IDs belong to the source host and never migrate across machines; custom presets are portable.
 if(Object.hasOwn(raw,'bindings')&&object(raw.bindings)&&Array.isArray(raw.bindings.presets)){
  input.bindings={sessions:[],presets:raw.bindings.presets};
 }
 if(Object.hasOwn(raw,'qq')){
  if(!object(raw.qq)||Object.keys(raw.qq).some(k=>!['mode','enabled','externalProvider','ownerQQ','botQQ','wsUrl'].includes(k)))throw Error('MIGRATION_QQ_INVALID');
  input.qq=normalizeQQ({},raw.qq,Boolean(raw.features?.qq));
 }
 const p=normalizePublicConfig(input);
 return {...p,ui:validateUi(raw.ui),assets:{portraitPack:null}};
}
export function ownedPath(anchor,relative){
 const root=path.resolve(anchor),target=path.resolve(root,relative),rel=path.relative(root,target);
 if(!rel||rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel))throw Error('MIGRATION_PATH_INVALID');
 let current=root;
 for(const part of ['',...rel.split(path.sep)]){if(part)current=path.join(current,part);if(fs.existsSync(current)&&fs.lstatSync(current).isSymbolicLink())throw Error('MIGRATION_LINK_REJECTED')}
 return target;
}
function image(bytes){
 if(bytes.length<24||bytes.length>8*1024*1024)throw Error('MIGRATION_IMAGE_SIZE');
 if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))){const w=bytes.readUInt32BE(16),h=bytes.readUInt32BE(20);if(!w||!h||w>8192||h>8192)throw Error('MIGRATION_IMAGE_DIMENSIONS');return {mime:'image/png',ext:'png'}}
 if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255)return {mime:'image/jpeg',ext:'jpg'};
 if(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP')return {mime:'image/webp',ext:'webp'};
 throw Error('MIGRATION_IMAGE_TYPE');
}
export function validatePortraits(value){
 if(!object(value)||value.version!==1||!object(value.images)||!object(value.blobs)||Object.keys(value.images).length>PORTRAIT_KEYS.length||Object.keys(value.blobs).length>PORTRAIT_KEYS.length)throw Error('MIGRATION_PORTRAITS_INVALID');
 const referenced=new Set(Object.values(value.images));let total=0;
 for(const[key,digest]of Object.entries(value.images))if(!PORTRAIT_KEYS.includes(key)||typeof digest!=='string'||!/^[a-f0-9]{64}$/.test(digest)||!Object.hasOwn(value.blobs,digest))throw Error('MIGRATION_PORTRAIT_KEY');
 const files=[];
 for(const[digest,item]of Object.entries(value.blobs)){
  if(!referenced.has(digest)||!object(item)||Object.keys(item).some(k=>!['mime','base64'].includes(k))||typeof item.base64!=='string'||item.base64.length>12*1024*1024||!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(item.base64))throw Error('MIGRATION_IMAGE_ENCODING');
  const bytes=Buffer.from(item.base64,'base64'),info=image(bytes);total+=bytes.length;
  if(total>PORTRAIT_TOTAL_BYTES)throw Error('MIGRATION_PORTRAITS_TOO_LARGE');
  if(sha(bytes)!==digest||item.mime!==info.mime)throw Error('MIGRATION_IMAGE_CHECKSUM');
  files.push({digest,bytes,...info});
 }
 return files;
}
export function capturePortraits(roleRoot){
 const file=ownedPath(roleRoot,'portraits/manifest.json'),manifest=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{version:1,images:{}};
 if(manifest.version!==1||!object(manifest.images))throw Error('MIGRATION_PORTRAITS_INVALID');
 const result={version:1,images:{},blobs:{}};
 for(const[key,item]of Object.entries(manifest.images)){
  if(!PORTRAIT_KEYS.includes(key)||!item||!/^[a-f0-9]{64}\.(png|jpg|webp)$/.test(item.file||''))throw Error('MIGRATION_PORTRAIT_KEY');
  const bytes=fs.readFileSync(ownedPath(roleRoot,'portraits/'+item.file));if(sha(bytes)!==item.sha256)throw Error('MIGRATION_IMAGE_CHECKSUM');
  result.images[key]=item.sha256;result.blobs[item.sha256]={mime:item.mime,base64:bytes.toString('base64')};
 }
 validatePortraits(result);return result;
}
export function validatePersona(value){
 if(!object(value)||value.version!==1||!object(value.files)||!object(value.snapshots)||Object.keys(value.snapshots).length>2000)throw Error('MIGRATION_PERSONA_INVALID');
 let size=0;
 for(const[key,text]of Object.entries(value.files)){if(!PERSONA_FILES.includes(key)||typeof text!=='string'||text.length>65536||text.includes('\0'))throw Error('MIGRATION_PERSONA_INVALID');size+=Buffer.byteLength(text)}
 for(const[key,text]of Object.entries(value.snapshots)){if(!/^(?:edit-|before-|initial-)[A-Za-z0-9_.-]+\.md$/.test(key)||typeof text!=='string'||text.length>65536||text.includes('\0'))throw Error('MIGRATION_PERSONA_INVALID');size+=Buffer.byteLength(text)}
 if(size>16*1024*1024)throw Error('MIGRATION_PERSONA_TOO_LARGE');return value;
}
export function capturePersona(roleRoot,character){
 const base='runtime/surfcore/characters/'+character+'/',result={version:1,files:{},snapshots:{}};
 for(const name of PERSONA_FILES){const file=ownedPath(roleRoot,base+name);if(fs.existsSync(file))result.files[name]=fs.readFileSync(file,'utf8')}
 const dir=ownedPath(roleRoot,base+'body/persona-snapshots');if(fs.existsSync(dir))for(const name of fs.readdirSync(dir)){if(!/^(?:edit-|before-|initial-)[A-Za-z0-9_.-]+\.md$/.test(name))continue;result.snapshots[name]=fs.readFileSync(ownedPath(roleRoot,base+'body/persona-snapshots/'+name),'utf8')}
 return validatePersona(result);
}
export function validateBudget(value,character){
 if(!object(value)||value.version!==1||value.character!==character||!Array.isArray(value.attempts)||value.attempts.length>10000)throw Error('MIGRATION_BUDGET_INVALID');
 if(value.sourceSeen!==undefined&&(!object(value.sourceSeen)||Object.keys(value.sourceSeen).length>2000||Object.entries(value.sourceSeen).some(([id,version])=>!id||id.length>400||typeof version!=='string'||!/^[a-f0-9]{64}$/.test(version))))throw Error('MIGRATION_BUDGET_INVALID');
 const ids=new Set();for(const r of value.attempts){if(!object(r)||typeof r.id!=='string'||!r.id||r.id.length>180||ids.has(r.id)||!Number.isFinite(typeof r.at==='number'?r.at:Date.parse(r.at)))throw Error('MIGRATION_BUDGET_INVALID');ids.add(r.id)}return structuredClone(value);
}
export function mergeBudget(imported,current,character,room){
 const old=validateBudget(current,character),incoming=validateBudget(imported,character),map=new Map();
 for(const r of [...incoming.attempts,...(room?.runs||[]),...old.attempts]){const prior=map.get(r.id);if(prior&&new Date(prior.at).toISOString()!==new Date(r.at).toISOString())throw Error('MIGRATION_BUDGET_CONFLICT');map.set(r.id,{...prior,id:r.id,at:r.at,provider:r.provider||prior?.provider||'',model:r.model||prior?.model||'',kind:r.kind||prior?.kind||'activity',...(r.date?{date:r.date}:{}),...(r.purpose?{purpose:r.purpose}:{}),...(r.automatic!==undefined?{automatic:r.automatic}:{})})}
 return validateBudget({version:1,character,attempts:[...map.values()],sourceSeen:{...room?.sourceSeen,...incoming.sourceSeen,...old.sourceSeen}},character);
}
export function portableCoordination(value){
 if(value===null||value===undefined)return null;
 if(!object(value)||value.version!==1||!object(value.settings)||!['intents','contacts','activities','attempts'].every(k=>Array.isArray(value[k])&&value[k].length<=10000)||value.intents.some(r=>!object(r)||typeof r.id!=='string'))throw Error('MIGRATION_COORDINATION_INVALID');
 for(const key of ['contacts','activities','attempts'])if(value[key].some(r=>!object(r)||typeof r.id!=='string'||!Number.isFinite(typeof r.at==='number'?r.at:Date.parse(r.at))))throw Error('MIGRATION_COORDINATION_INVALID');
 const settings={...COORDINATION_DEFAULTS};for(const key of Object.keys(settings))if(value.settings[key]!==undefined){if(!Number.isFinite(value.settings[key])||value.settings[key]<0)throw Error('MIGRATION_COORDINATION_INVALID');settings[key]=value.settings[key]}
 return {version:1,revision:Number(value.revision)||0,settings,scene:{kind:'resting',summary:'迁移恢复后休眠，不补演旧任务',updatedAt:Date.now()},intents:value.intents.map(r=>['sent','done','failed','cancelled','expired'].includes(r.status)?structuredClone(r):{...structuredClone(r),status:'cancelled',reason:'迁移恢复不重放未完成任务'}),contacts:structuredClone(value.contacts),activities:structuredClone(value.activities),attempts:structuredClone(value.attempts),tasks:{},ownerLastMessageAt:Number(value.ownerLastMessageAt)||0,active:null};
}
export function mergeCoordination(imported,current){
 const a=portableCoordination(imported),b=portableCoordination(current);if(!a)return b;if(!b)return a;
 for(const key of ['contacts','activities','attempts']){const rows=[...new Map([...a[key],...b[key]].map(r=>[JSON.stringify(r),r])).values()];if(rows.length>10000)throw Error('MIGRATION_COORDINATION_CAPACITY');a[key]=rows}return a;
}
