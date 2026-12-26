import {clipContextText} from './context-budget.js'
import {experienceProjection,corePersonaProjection,EXPERIENCE_POLICY,ensureExperienceGrowth} from './experience-growth.js'
// Body owns persona composition. Public style never reuses private narratives.
import fs from 'node:fs';import path from 'node:path';import {randomUUID,createHash} from 'node:crypto';
import {composePersonaLayers} from './persona-layers.js';
import {buildPersonaIdentity,personaNameFromCard} from './persona-identity.js';
const read=file=>{try{return fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');}catch(e){if(e.code==='ENOENT')return '';throw e;}};
const json=file=>{const text=read(file);return text?JSON.parse(text):null;};
export const stripEvolution=text=>String(text||'').replace(/\n?<!-- XI_(EVOLUTION|GROWTH)_START -->[\s\S]*?<!-- XI_\1_END -->\n?/g,'').trim();
const clean=text=>String(text||'').replace(/<!--[\s\S]*?-->/g,'').replace(/[\r\n\x00-\x1f]/g,' ').trim().slice(0,500);
const atomic=(file,text)=>{fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.tmp-'+randomUUID();try{fs.writeFileSync(tmp,text,{mode:0o600});fs.renameSync(tmp,file);}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp);}};
// Match the channel adapter's final B站 privacy filter, so preview shows that projection too.
function publicBiliText(card){let skip=false;return String(card||'').split('\n').filter(line=>{if(/^##\s/.test(line))skip=/称呼|QQ\s*号|群友.*QQ|按\s*QQ/i.test(line);return !skip;}).join('\n').replace(/（\s*QQ\s*\d{5,12}\s*）/gi,'').replace(/\b\d{5,12}\b/g,'[号码已隐藏]');}
export function createBodyPersona({home,character='xi',getIdentity,projectState=state=>state}={}){
 if(!home||!/^[a-z0-9][a-z0-9_-]{0,39}$/.test(character))throw Error('BODY_PERSONA_IDENTITY_REQUIRED');
 const root=path.join(home,'surfcore','characters',character),bodyRoot=path.join(root,'body');
 const scenes=Object.fromEntries(['qq-group','qq-private','bili'].map(s=>[s,path.join(root,'persona.scenes',s+'.md')]));
 const paths={core:path.join(root,'persona.md'),full:path.join(root,'persona.full.md'),tone:path.join(root,'persona.tone.md'),daily:path.join(root,'persona.daily.md'),scenesDir:path.join(root,'persona.scenes'),scenes};
 const fileFor=(layer='core',scene='')=>{const file=layer==='scene'?scenes[scene]:paths[layer];if(typeof file!=='string'||layer==='scenesDir')throw Error('BODY_PERSONA_LAYER_INVALID');return file;};
 function stateInfo(){
  try{const stored=json(path.join(bodyRoot,'state.json'));if(!stored)return {available:false,reason:'missing',state:null};const value=projectState(stored);
   const p=value.personality;if(!p||typeof p!=='object'||Array.isArray(p))throw Error('personality');
   for(const key of ['axes','traitWeights'])if(p[key]!==undefined&&(typeof p[key]!=='object'||Array.isArray(p[key])||Object.values(p[key]).some(v=>!Number.isFinite(v)||v<0||v>100)))throw Error(key);
   if(p.customOverlay!==undefined&&typeof p.customOverlay!=='string')throw Error('overlay');
   ensureExperienceGrowth(value);return {available:true,reason:null,state:value};
  }catch(error){return {available:false,reason:error instanceof SyntaxError?'invalid-json':'invalid-state',state:null};}
 }
 function dynamicProjection({privateScope=false,maxChars=1800,info=stateInfo()}={}){
  const budget=Math.max(0,Number(maxChars)||0),applied=[],omitted=[],traits=[];
  if(!info.available){const text='【Body · 动态性格暂不可用】沿用基础人格与当前对话，不补造性格变化或经历，不向对方解释后台状态。';return {text:text.length<=budget?text:'',applied:[],omitted:[],traits,available:false,reason:info.reason,corePhase:{active:false,version:0,stageTitle:''}};}
  const corePhase=corePersonaProjection(info.state,{privateScope,maxChars:Math.min(budget,1800)});
  const remainingBudget=corePhase.active?Math.max(0,budget-corePhase.text.length-8):budget;
  const result=experienceProjection(info.state,{privateScope,maxChars:remainingBudget});
  const combined=[corePhase.active?corePhase.text:'',result.text].filter(Boolean).join('\n\n');
  const nextApplied=corePhase.active?['core:v'+corePhase.version,...result.applied]:result.applied;
  return {...result,text:combined,applied:nextApplied,traits:[],available:true,reason:null,blend:null,locked:false,corePhase};
 }
 function render({scene='',personaMode,mode='v2',maxChars=8000,identity,privateScope=false,includeDynamic=true}={}){
  if(scene&&!scenes[scene]&&scene!=='room')throw Error('BODY_PERSONA_SCENE_INVALID');
  let cfg={};try{cfg=json(path.join(home,'surfcore/config.json'))||{};}catch{}
  const selectedMode=personaMode||(cfg.persona?.mode==='split'?'tone':'full'),split=selectedMode==='tone',info=stateInfo();
  const full=read(paths.full),sourceLayer=split||!full?'core':'full',core=stripEvolution(read(paths[sourceLayer]));
  const guidance=includeDynamic&&privateScope&&maxChars>=1200?EXPERIENCE_POLICY:'';
  const dynamicMax=includeDynamic&&privateScope?Math.min(3200,Math.max(0,Math.floor((maxChars-guidance.length)*.55))):Math.min(1800,Math.max(0,Math.floor((maxChars-guidance.length)*.4)));
  const projection=includeDynamic?dynamicProjection({privateScope,maxChars:dynamicMax,info}):{text:'',applied:[],omitted:[],traits:[],available:info.available,reason:info.reason,corePhase:{active:false,version:0,stageTitle:''}};
  const evolvedPrivate=Boolean(includeDynamic&&privateScope&&projection.corePhase?.active);
  const resolvedIdentity=identity||(getIdentity?buildPersonaIdentity(getIdentity()):null)||buildPersonaIdentity({name:personaNameFromCard(core,character),owner:cfg.admin?.displayName||'主人'});
  // Always keep base core card intact so fixed identity, world facts, and privacy/secrecy rules are never dropped.
  const composed=composePersonaLayers({core,tone:split?stripEvolution(read(paths.tone)):'',daily:split?stripEvolution(read(paths.daily)):'',scene:split&&scenes[scene]?stripEvolution(read(scenes[scene])):'',sceneId:scene,identity:resolvedIdentity,personaMode:selectedMode,mode,maxChars:Math.max(1,maxChars-projection.text.length-guidance.length-32)});
  const rawText=[composed.text,projection.text,guidance].filter(Boolean).join('\n\n'),text=scene==='bili'?publicBiliText(rawText):rawText;
  return {...composed,text,chars:text.length,owner:'dsh-body',character,revision:createHash('sha256').update(text).digest('hex').slice(0,16),source:{layer:evolvedPrivate?'evolved-core':sourceLayer,path:paths[sourceLayer],mode:selectedMode},scope:privateScope?'private':'public',available:info.available,degradedReason:info.reason,traits:projection.traits,applied:projection.applied,dynamicOmitted:projection.omitted,lockScope:'growth-recording',policyVersion:3,corePhase:projection.corePhase||{active:false,version:0,stageTitle:''},growthEntries:projection.entries||[]};
 }
 function save({layer='core',scene='',text,allowShort=false}={}){
  const file=fileFor(layer,scene),value=String(text??'');if(value.length>65536)throw Error('BODY_PERSONA_TOO_LARGE');if(!allowShort&&['core','full'].includes(layer)&&value.trim().length<50)throw Error('BODY_PERSONA_CORE_TOO_SHORT');
  const before=read(file),id=Date.now()+'-'+randomUUID(),dir=path.join(bodyRoot,'persona-snapshots');fs.mkdirSync(dir,{recursive:true});const backup='edit-'+id+'-'+(scene?scene+'-':'')+path.basename(file);atomic(path.join(dir,backup),before);const next=value.endsWith('\n')?value:value+'\n';atomic(file,next);return {ok:true,owner:'dsh-body',layer,scene,path:file,backup,chars:next.length};
 }
 function restore({source,layer='core',scene=''}={}){const resolved=path.resolve(source||''),allowed=[path.join(home,'surfcore/backups'),path.join(bodyRoot,'persona-snapshots')].map(x=>path.resolve(x)+path.sep);if(!allowed.some(base=>resolved.startsWith(base))||!fs.statSync(resolved).isFile())throw Error('BODY_PERSONA_BACKUP_INVALID');return save({layer,scene,text:read(resolved)});}
 return {owner:'dsh-body',character,paths,read:(layer='core',scene='')=>read(fileFor(layer,scene)),render,dynamic:opts=>clipContextText(dynamicProjection(opts).text,6400),dynamicProjection,stateInfo,save,restore};
}
export function hostPersonaOptions(context){const preset=context?.agent?.session?.header?.agentPreset;if(!['standard','xi-room'].includes(preset))return null;return {scene:preset==='xi-room'?'room':'',privateScope:true};}
export function installPersonaOwner(ctx,manager,{readChoices=()=>'',allowDynamic=()=>true,privateScope=context=>Boolean(hostPersonaOptions(context))}={}){
 const key=Symbol.for('dsh-body-public-persona');if(globalThis[key]&&globalThis[key]!==manager)throw Error('BODY_PERSONA_ALREADY_MOUNTED');globalThis[key]=manager;if(typeof ctx.provide==='function')ctx.provide('bodyPersona',manager);ctx.effect(()=>()=>{if(globalThis[key]===manager)delete globalThis[key];});
 ctx.effect(()=>ctx.systemPrompt.section({name:'body-public-identity',order:10300,interpolate:false,text:context=>{const opts=privateScope(context)?{scene:'',privateScope:true}:null;return opts?manager.render({...opts,includeDynamic:false}).text+'\n\n'+EXPERIENCE_POLICY:'';}}));
 if(typeof ctx.systemPrompt.context==='function')ctx.effect(()=>ctx.systemPrompt.context({name:'body-public-persona',order:10302,interpolate:false,text:context=>{const opts=privateScope(context)?{scene:'',privateScope:true}:null;if(!opts||!allowDynamic(context))return '';
   const base=manager.dynamic({...opts,maxChars:3200});
   if(context?.agent?.session?.header?.agentPreset==='xi-room')return base;
   try{
    const combined=[base,readChoices()].filter(Boolean).join('\n\n');
    return combined.length<=3200?combined:base;
   }catch{return base}}}));
}
