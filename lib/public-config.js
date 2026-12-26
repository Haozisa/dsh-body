import {externalMemory} from './external-memory.js';
import {normalizeDailyPreset} from './room-mode.js';
import {normalizeWrite} from './memory-writeback.js';
import {normalizeQQ} from './public-qq-config.js';
import {normalizeWorld} from './public-world-config.js';
import {validateUi} from './public-ui.js';
import {normalizeRoom} from './public-room.js';
import {LOCAL_ACTIVITIES} from './local-companion.js';
import fs from 'node:fs';import path from 'node:path';import {randomUUID} from 'node:crypto';
import {validConsoleToken} from './qq.js';
export const PUBLIC_SCHEMA=1;
export const FEATURE_LABELS=Object.freeze({body:'身体状态',shop:'商店与背包',toys:'玩具与遥控挑战',lactation:'泌乳玩法',growth:'性格成长',persona:'初始人设注入',stickers:'回想贴纸',diagnostics:'统计与诊断面板',memory:'外部记忆插件联动',room:'外部小窝联动（停用内置小窝）',qq:'QQ 联动',autoReview:'自动事件审核',outreach:'主动联系'});
export const PRESETS=Object.freeze({daily:{body:false,shop:false,toys:false,lactation:false,growth:false,persona:false,stickers:false,diagnostics:false,memory:false,room:false,qq:false,autoReview:false,outreach:false},full:{body:true,shop:true,toys:true,lactation:true,growth:false,persona:false,stickers:true,diagnostics:false,memory:false,room:false,qq:false,autoReview:false,outreach:false}});
const text=(v,f,max=40)=>{if(v===undefined)return f;if(typeof v!=='string'||!v.trim()||v.length>max||/[\x00-\x1f<>]/.test(v))throw Error('名称不能为空，不能含控制字符或尖括号，长度需在'+max+'字以内');return v.trim()};
export function validateCharacter(value='companion'){if(typeof value!=='string'||!/^[a-z0-9][a-z0-9_-]{0,39}$/.test(value))throw Error('角色标识只支持小写字母、数字、下划线和短横线，不能是路径');return value}
export function normalizePublicConfig(input={},base={}){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('设置格式错误');
 const allowed=new Set(['displayName','ownerName','preset','features','configured','expectedRevision','assets','local','room','world','qq','ui','memoryWrite','dailyPreset','bindings']);for(const key of Object.keys(input))if(!allowed.has(key))throw Error('未知设置字段：'+key);
 if(input.ui!==undefined&&(!input.ui||typeof input.ui!=='object'||Array.isArray(input.ui)))throw Error('BODY_UI_INVALID');
 const preset=input.preset??base.preset??'full';if(!Object.hasOwn(PRESETS,preset))throw Error('未知功能方案');
 const features={...(base.features||PRESETS[preset]),...(input.preset?PRESETS[preset]:{})};
 for(const[key,value]of Object.entries(input.features||{})){if(!Object.hasOwn(FEATURE_LABELS,key)||typeof value!=='boolean')throw Error('功能开关必须是已知的布尔项');features[key]=value}
 if(!features.body){features.toys=false;features.lactation=false}if(!features.qq){features.autoReview=false;features.outreach=false}
 const qq=normalizeQQ(input.qq,base.qq,Boolean(base.features?.qq||input.features?.qq));
 if(input.qq!==undefined)features.qq=qq.mode==='external'&&qq.enabled;else if(input.features?.qq!==undefined||input.preset){qq.enabled=features.qq;if(qq.enabled&&qq.mode==='off')qq.mode='external'}else features.qq=qq.mode==='external'&&qq.enabled;
 if(!features.qq){features.autoReview=false;features.outreach=false}
 const local={experiences:true,life:true,solitudeEvolution:true,maxRecords:2000,dailyLimit:12,interests:['draw','watch_video'],...base.local};
 for(const [key,value] of Object.entries(input.local||{})){if(!Object.hasOwn(local,key))throw Error('未知本地设置项');if(key==='interests'){if(!Array.isArray(value)||value.length>5||value.some(x=>!Object.hasOwn(LOCAL_ACTIVITIES,x))||new Set(value).size!==value.length)throw Error('兴趣须为已支持且不重复的生活活动')}else if(['experiences','life','solitudeEvolution'].includes(key)){if(typeof value!=='boolean')throw Error('本地功能开关须为布尔值')}else if(!Number.isInteger(value)||value<1||value>(key==='maxRecords'?5000:48))throw Error('本地容量或每日上限无效');local[key]=value}
 const world=normalizeWorld(input.world,base.world);const room=normalizeRoom(input.room,base.room);if(world.enabled){if(input.room?.enabled===true||input.features?.room===true)throw Error('DSH_WORLD_LIFE_CONFLICT：dsh-world兼容开启时不能同时开启另一条生活线');room.enabled=false;room.autoEnabled=false;room.catchUpOffline=false;features.room=false}if(input.features?.room===true){if(input.room?.enabled===true)throw Error('BODY_ROOM_PROVIDER_CONFLICT：请选择内置或外部小窝之一');room.enabled=false;room.catchUpOffline=false}if(input.room?.enabled===true&&features.room)throw Error('BODY_ROOM_PROVIDER_CONFLICT：请先关闭外部小窝联动');
 const rawBindings=input.bindings!==undefined?input.bindings:base.bindings;
 if(rawBindings!==undefined&&(!rawBindings||typeof rawBindings!=='object'||Array.isArray(rawBindings)))throw Error('绑定配置格式错误');
 const normIdList=(list,label,max,re)=>{
  if(list===undefined)return null;
  if(!Array.isArray(list)||list.length>max)throw Error(`${label}须为数组且最多 ${max} 项`);
  const seen=new Set(),out=[];
  for(const item of list){
   if(typeof item!=='string')throw Error(`${label}只能包含字符串`);
   const v=item.trim();if(!v)continue;
   if(v.length>128||!re.test(v))throw Error(`${label}包含无效标识：${v.slice(0,40)}`);
   if(!seen.has(v)){seen.add(v);out.push(v)}
  }
  return out;
 };
 const baseBindings={sessions:Array.isArray(base.bindings?.sessions)?base.bindings.sessions:[],presets:Array.isArray(base.bindings?.presets)?base.bindings.presets:[]};
 const nextSessions=normIdList(rawBindings?.sessions,'绑定会话列表',64,/^[A-Za-z0-9._:@/-]+$/);
 const nextPresets=normIdList(rawBindings?.presets,'绑定预设列表',16,/^[A-Za-z0-9._-]+$/);
 if(nextPresets&&nextPresets.includes('standard'))throw Error('BINDING_STANDARD_PRESET_FORBIDDEN：为避免影响普通工作会话，不支持直接绑定全局 standard 预设；请改用上方「按指定会话绑定」逐个勾选');
 const bindings={sessions:nextSessions??baseBindings.sessions,presets:nextPresets??baseBindings.presets};
 return {dailyPreset:normalizeDailyPreset(input.dailyPreset,base.dailyPreset),memoryWrite:normalizeWrite(input.memoryWrite,base.memoryWrite),ui:validateUi({...base.ui,...input.ui}),qq,world,room,local,bindings,schemaVersion:PUBLIC_SCHEMA,revision:Number(base.revision)||0,configured:input.configured===undefined?Boolean(base.configured):input.configured===true,preset,displayName:text(input.displayName,base.displayName||'大肥鱼'),ownerName:text(input.ownerName,base.ownerName||'主人'),features,assets:base.assets||{portraitPack:null}};
}
export function createPublicConfig(home,character,initial={}){
 validateCharacter(character);const file=path.join(home,'body-public',character,'settings.json');
 const defaults=normalizePublicConfig({displayName:initial.displayName||'大肥鱼',ownerName:initial.ownerName||'主人',preset:initial.preset||'full',features:initial.features||{},room:initial.room||{},world:initial.world||{},...(initial.qq?{qq:initial.qq}:{})});
 function read(){if(!fs.existsSync(file))return defaults;let raw;try{raw=JSON.parse(fs.readFileSync(file,'utf8'))}catch{throw Error('BODY_CONFIG_UNAVAILABLE：设置文件不可读，保留原文件')};if(raw.schemaVersion!==PUBLIC_SCHEMA)throw Error('BODY_CONFIG_VERSION_UNSUPPORTED');return normalizePublicConfig({},raw)}
 function save(input){const old=read();if(input.expectedRevision!==undefined&&input.expectedRevision!==old.revision)throw Error('BODY_CONFIG_CONFLICT：设置已变化，请刷新重试');const next=normalizePublicConfig(input,old);next.revision=old.revision+1;fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.tmp-'+randomUUID();try{fs.writeFileSync(tmp,JSON.stringify(next,null,2));fs.renameSync(tmp,file)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}return next}
 function reset(input={}){const old=read();if(input?.expectedRevision!==undefined&&input.expectedRevision!==old.revision)throw Error('BODY_CONFIG_CONFLICT：设置已变化，请刷新重试');const next=normalizePublicConfig({displayName:defaults.displayName,ownerName:defaults.ownerName,preset:defaults.preset,features:defaults.features,configured:false,room:{enabled:false,autoEnabled:false,catchUpOffline:false},world:{enabled:false},qq:{mode:'off',enabled:false},bindings:{sessions:[],presets:[]}},{});next.revision=old.revision+1;fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.tmp-'+randomUUID();try{fs.writeFileSync(tmp,JSON.stringify(next,null,2));fs.renameSync(tmp,file)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}return next}
 function transaction(input,apply){const existed=fs.existsSync(file),prior=existed?fs.readFileSync(file):null;try{const next=save(input);apply(next);return next}catch(error){if(prior){const tmp=file+'.rollback-'+randomUUID();fs.writeFileSync(tmp,prior);fs.renameSync(tmp,file)}else if(fs.existsSync(file))fs.unlinkSync(file);throw error}}
 return {file,read,save,reset,transaction,hasUi:()=>fs.existsSync(file)&&Object.hasOwn(JSON.parse(fs.readFileSync(file,'utf8')),'ui')};
}
export function dependencyStatus({home,character,config,host,profile,memoryStatus,now=Date.now()}){
 const memory=memoryStatus||externalMemory({settings:{read:()=>profile||{features:{memory:true}}},character,service:name=>{try{return host?.get?host.get(name):host?.[name]}catch{return null}}}).describe();
 const adapter=config.adapters||{},core=globalThis[Symbol.for('dsh-xi-core')],safeRoot=value=>typeof value==='string'&&path.isAbsolute(value)?value:null;
 const qqRoot=safeRoot(adapter.qqRoot),roomRoot=safeRoot(adapter.roomRoot);
 let roomAdapter;try{roomAdapter=host?.get?.('bodyRoomAdapter')||host?.bodyRoomAdapter}catch{}
 const pathKey=value=>process.platform==='win32'?path.resolve(value).toLowerCase():path.resolve(value),samePath=(a,b)=>typeof a==='string'&&typeof b==='string'&&pathKey(a)===pathKey(b);
 const roomAvailable=Boolean(roomRoot&&fs.existsSync(roomRoot)&&roomAdapter?.version===1&&roomAdapter.character===character&&samePath(roomAdapter.home,path.join(home,'body-public',character,'runtime'))&&samePath(roomAdapter.roomDir,roomRoot));
 let qqAvailable=false,qqReason='未配置 QQ 适配目录';
 if(qqRoot){try{const account=JSON.parse(fs.readFileSync(path.join(qqRoot,'config.json'),'utf8')),owner=String(account.ownerQQ||account.qq?.ownerQQ||'').replace(/^private:/i,''),port=Number(account.consolePort);let token=validConsoleToken(account.consoleToken);if(!token){try{token=validConsoleToken(fs.readFileSync(path.join(qqRoot,'state','console-token'),'utf8'))}catch{}}qqAvailable=/^\d{5,12}$/.test(owner)&&Number.isInteger(port)&&port>0&&port<=65535&&Boolean(token);qqReason=qqAvailable?'QQ 适配配置有效，在线与送达状态以实际回执为准':'QQ 配置缺少有效的 ownerQQ、consolePort 或控制令牌'}catch{qqReason='QQ 配置不可读，联动保持关闭'}}
 let chatAdapter;try{chatAdapter=host?.get?.('bodyChatAdapter')||host?.bodyChatAdapter}catch{}let chatStatus=null;if(chatAdapter?.version===1&&chatAdapter.character===character){try{chatStatus=chatAdapter.status()}catch{chatStatus={installed:true,available:false,provider:'qq-bridge-compatible',capabilities:[],reason:'QQ兼容状态暂不可用，其他本地玩法保留'}}}
 if(chatStatus?.available){qqAvailable=true;qqReason=chatStatus.reason}
 let worldAdapter,worldStatus;try{worldAdapter=host?.get?.('bodyWorldAdapter')||host?.bodyWorldAdapter;if(worldAdapter?.character===character)worldStatus=worldAdapter.status()}catch{}if(worldStatus?.enabled&&worldStatus.qqOwnerBound){chatStatus=null;qqAvailable=worldStatus.available;qqReason=worldStatus.available?'dsh-world绑定主人私聊；消息发送仍由世界QQ通道负责':'世界QQ接入尚未就绪'}
 let modelAvailable=false;try{modelAvailable=Boolean(host?.get?.('llm')?.prepareCall)}catch{}if(!modelAvailable){try{modelAvailable=Boolean(host?.llm?.prepareCall)}catch{}}
 return {asOf:new Date(now).toISOString(),qq:{available:qqAvailable,configured:Boolean(qqRoot)||Boolean(chatStatus)||Boolean(worldStatus?.enabled&&worldStatus.qqOwnerBound),reason:qqReason,adapterInstalled:Boolean(chatStatus)||Boolean(worldStatus?.available&&worldStatus.qqOwnerBound),integration:chatStatus?.integration||(worldStatus?.qqOwnerBound?'world':'history'),verification:chatStatus?.verification||{},receipts:chatStatus?.receipts||[],recentTools:chatStatus?.recentTools||[],provider:chatStatus?.provider||(worldStatus?.qqOwnerBound?'dsh-world-native':qqRoot?'legacy-surfcore':null),capabilities:chatStatus?.available?chatStatus.capabilities:worldStatus?.available&&worldStatus.qqOwnerBound?['persona-context','body-tools','world-reply-routing']:qqAvailable?['private-history','purpose-send']:[]},room:{available:roomAvailable,configured:Boolean(roomRoot),reason:roomAvailable?'当前角色的小窝适配器已连接':roomRoot?'已配置小窝目录，但未发现匹配角色与 runtime 的小窝适配器':'未配置小窝适配目录'},memory:{available:Boolean(memory.readCapable||memory.writeCapable||memory.coreAvailable),requested:memory.requested,provider:memory.provider,readAvailable:memory.readAvailable,writeAvailable:memory.writeAvailable,writeCapable:memory.writeCapable,reason:memory.reason},model:{available:modelAvailable,reason:modelAvailable?'宿主提供模型服务，是否可调用取决于模型配置':'宿主模型尚未配置，基础玩法仍可使用'}};
}
export function effectiveFeatures(profile,deps){const f={...profile.features};for(const key of['qq','room','memory'])f[key]=f[key]&&deps[key].available;if(!f.qq||deps.qq.capabilities&&!deps.qq.capabilities.includes('purpose-send')){f.autoReview=false;f.outreach=false}if(!deps.model.available)f.autoReview=false;return f}
export function toolFeature(name){if(/growth|reflection|appraisal/.test(name))return 'growth';if(/persona/.test(name))return 'persona';if(/toy/.test(name))return 'toys';if(/scene/.test(name))return 'room';if(/body_record|body_adjust/.test(name))return 'body';return null}
export function routeFeature(route,input={}){if(route.startsWith('/body/public/room'))return null;if(/\/shop\b|\/items\b/.test(route))return 'shop';if(/\/remote\b|\/toys\b|\/pulse\b|\/equip\b/.test(route))return 'toys';if(/\/lactation\b/.test(route))return 'lactation';if(/\/growth\b|\/personality\b|\/appraisal\b/.test(route))return 'growth';if(/\/room-interact\b|\/coordination\b/.test(route))return 'room';if(/\/events\/review\b|\/mouth\/clear\b|\/preferences\b/.test(route))return 'body';if(/\/persona\b/.test(route)&&!route.endsWith('persona-preview'))return 'persona';return null}
