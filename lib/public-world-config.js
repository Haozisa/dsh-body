export function normalizeWorld(input={},base={}){
 const next={enabled:false,worldId:'default',readDiaries:true,growthContext:false,ownerQQ:'',...base};
 if(!input||typeof input!=='object'||Array.isArray(input))throw Error('DSH_WORLD_SETTINGS_INVALID');
 for(const [key,value]of Object.entries(input)){
  if(!Object.hasOwn(next,key))throw Error('DSH_WORLD_SETTINGS_UNKNOWN');
  if(['enabled','readDiaries','growthContext'].includes(key)){if(typeof value!=='boolean')throw Error('DSH_WORLD_SETTINGS_BOOLEAN')}
  else if(key==='worldId'){if(typeof value!=='string'||!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(value))throw Error('世界标识只能使用字母、数字、下划线和短横线')}
  else if(typeof value!=='string'||value!==''&&!/^\d{5,12}$/.test(value))throw Error('主人QQ须为空或5至12位数字');
  next[key]=value;
 }
 return next;
}
