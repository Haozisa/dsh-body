import {createHash} from 'node:crypto';
import {roomMode,DEFAULT_DAILY_INTERACTION} from './room-mode.js';
const signature=(layer,text)=>createHash('sha256').update(layer+'\0'+text).digest('hex');
export function createDailyPresetEditor({settings,manager,ensurePersona}){
 function source(){const full=manager.read('full'),layer=full?'full':'core',text=full||manager.read('core');return{layer,text,revision:signature(layer,text)}}
 function read(){const p=settings.read(),s=source();return{ok:true,revision:p.revision,personaRevision:s.revision,personaLayer:s.layer,personaText:s.text,personaEnabled:p.features.persona,growthEnabled:p.features.growth,dailyPreset:p.dailyPreset,defaults:{interaction:DEFAULT_DAILY_INTERACTION,persona:'# 基础人设\n\n你是一位18岁以上的成年虚构角色，名字和对用户的称呼以身份资料为准。你有自己的兴趣、判断和生活。请在这里补充你想要的人物背景、性格、关系和表达习惯。'},preview:{scene:roomMode(p),identity:p.features.persona?manager.render({privateScope:true,includeDynamic:false}).text:'',growth:p.features.persona&&p.features.growth?manager.dynamic({privateScope:true,maxChars:3200}):''}}}
 function save(input){
  const allowed=['expectedRevision','expectedPersonaRevision','dailyPreset','personaEnabled','personaText'];
  if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!allowed.includes(k))||!Number.isInteger(input.expectedRevision)||typeof input.expectedPersonaRevision!=='string'||typeof input.personaEnabled!=='boolean'||typeof input.personaText!=='string'||input.personaText.length>65536||/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(input.personaText))throw Error('BODY_DAILY_EDITOR_INVALID：人设最多65536字，不可含控制字符');
  const s=source();if(input.expectedPersonaRevision!==s.revision)throw Error('BODY_PERSONA_CONFLICT：人设已变化，请重新读取后再保存');
  settings.transaction({expectedRevision:input.expectedRevision,dailyPreset:input.dailyPreset,features:{persona:input.personaEnabled}},()=>{if(input.personaText!==s.text)manager.save({layer:s.layer,text:input.personaText,allowShort:true});ensurePersona()});
  return read();
 }
 return{read,save};
}
