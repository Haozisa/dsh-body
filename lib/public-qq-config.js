export const QQ_MODES=['off','external'];
const fields=['mode','enabled','externalProvider','ownerQQ','botQQ'];
export function normalizeQQ(input={},base={},legacy=false){
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('QQ_SETTINGS_INVALID');
 const next={mode:legacy?'external':'off',enabled:Boolean(legacy),externalProvider:'custom',ownerQQ:'',botQQ:''};
 for(const key of fields)if(Object.hasOwn(base,key))next[key]=base[key];
 // Retired internal transport never silently becomes an external bridge on upgrade.
 if(base.mode==='builtin'){next.mode='off';next.enabled=false}
 for(const [key,value]of Object.entries(input)){if(!fields.includes(key))throw Error('QQ_SETTINGS_UNKNOWN_FIELD');next[key]=value}
 for(const [key,value]of Object.entries(next)){
  if(key==='mode'){if(!QQ_MODES.includes(value))throw Error('QQ_MODE_INVALID')}
  else if(key==='enabled'){if(typeof value!=='boolean')throw Error('QQ_ENABLED_INVALID')}
  else if(key==='externalProvider'){if(!['custom','qq-bridge','dsh-world'].includes(value))throw Error('QQ_PROVIDER_INVALID')}
  else if(typeof value!=='string'||value!==''&&!/^\d{5,12}$/.test(value))throw Error('QQ号码须为空或5至12位数字');
 }
 if(next.mode==='off')next.enabled=false;
 if(next.ownerQQ&&next.ownerQQ===next.botQQ)throw Error('主人QQ与机器人QQ须分别填写');
 return next;
}
