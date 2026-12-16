import fs from 'node:fs';import path from 'node:path';import {createHash,randomUUID} from 'node:crypto';
const PHASES=['calm','stirring','yearning','heat','overflow'],THEMES=['default','yandere','siren','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'];
export const PORTRAIT_KEYS=Object.freeze(THEMES.flatMap(theme=>PHASES.map(phase=>theme+'/'+phase)));
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function defaultPortrait(name='大肥鱼',phase='calm'){
 const colors={calm:'#78c1b6',stirring:'#86b1d0',yearning:'#a791ca',heat:'#d790a9',overflow:'#ad7aa8'},color=colors[phase]||colors.calm;
 return `<svg xmlns="http://www.w3.org/2000/svg" width="608" height="928" viewBox="0 0 608 928"><defs><linearGradient id="a" x2=".7" y2="1"><stop stop-color="${color}" stop-opacity=".8"/><stop offset="1" stop-color="#273449"/></linearGradient></defs><rect x="52" y="80" width="504" height="740" rx="160" fill="#152735"/><circle cx="304" cy="330" r="150" fill="url(#a)"/><path d="M180 334q124 122 248 0" fill="none" stroke="#e5eee9" stroke-width="9" stroke-linecap="round"/><circle cx="248" cy="308" r="10" fill="#e5eee9"/><circle cx="360" cy="308" r="10" fill="#e5eee9"/><path d="M146 640q158-150 316 0" fill="none" stroke="${color}" stroke-width="8"/><text x="304" y="728" fill="#e5eee9" font-family="system-ui,sans-serif" font-size="30" text-anchor="middle">${escape(name)}</text><text x="304" y="774" fill="#9faeae" font-family="system-ui,sans-serif" font-size="18" text-anchor="middle">在 Body 设置中添加你的立绘</text></svg>`;
}
export function createPublicAssets(home,character){const root=path.join(home,'body-public',character,'portraits'),manifestFile=path.join(root,'manifest.json');
 function read(){if(!fs.existsSync(manifestFile))return {version:1,images:{}};const m=JSON.parse(fs.readFileSync(manifestFile,'utf8'));if(m.version!==1||typeof m.images!=='object')throw Error('素材清单格式错误');return m}
 function upload(input){const key=String(input.key||'');if(!PORTRAIT_KEYS.includes(key))throw Error('未知的主题/阶段');if(typeof input.base64!=='string'||input.base64.length>12*1024*1024)throw Error('图片最大8MB');if(!/^[A-Za-z0-9+/]*={0,2}$/.test(input.base64))throw Error('图片编码无效');const bytes=Buffer.from(input.base64,'base64');if(bytes.length<24||bytes.length>8*1024*1024)throw Error('图片大小无效');let ext,mime;if(bytes.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10]))){if(bytes.readUInt32BE(16)>8192||bytes.readUInt32BE(20)>8192)throw Error('图片尺寸过大');ext='png';mime='image/png'}else if(bytes[0]===255&&bytes[1]===216&&bytes[2]===255){ext='jpg';mime='image/jpeg'}else if(bytes.toString('ascii',0,4)==='RIFF'&&bytes.toString('ascii',8,12)==='WEBP'){ext='webp';mime='image/webp'}else throw Error('只支持 PNG、JPEG 或 WebP 图片');
  const sha=createHash('sha256').update(bytes).digest('hex'),name=sha+'.'+ext;fs.mkdirSync(root,{recursive:true});fs.writeFileSync(path.join(root,name),bytes);const manifest=read();manifest.images[key]={file:name,mime,sha256:sha,bytes:bytes.length};const tmp=manifestFile+'.tmp-'+randomUUID();try{fs.writeFileSync(tmp,JSON.stringify(manifest,null,2));fs.renameSync(tmp,manifestFile)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}return {key,bytes:bytes.length,sha256:sha};
 }
 function response(route,profile){
  const organMatch=route.match(/\/organ\/(breasts|butt|cunt|mouth|womb)_stage([0-3])\.png$/);
  if(organMatch){const bundledOrgan=new URL(`../assets/organs/${organMatch[1]}_stage${organMatch[2]}.png`,import.meta.url);if(fs.existsSync(bundledOrgan))return new Response(fs.readFileSync(bundledOrgan),{headers:{'content-type':'image/png','cache-control':'no-store'}})}
  const shopMatch=route.match(/\/portrait\/(shopkeeper|shop_header|shop_bottom_bg)\.png$/);
  if(shopMatch){const bundledShop=new URL(`../assets/portraits/${shopMatch[1]}.png`,import.meta.url);if(fs.existsSync(bundledShop))return new Response(fs.readFileSync(bundledShop),{headers:{'content-type':'image/png','cache-control':'no-store'}})}
  const m=route.match(/\/portrait\/(?:([^/]+)\/)?(calm|stirring|yearning|heat|overflow)\.png$/);
  const phase=m?.[2]||'calm',rawTheme=m?.[1]||'default',theme=rawTheme==='siren'?'intimate_siren':rawTheme;
  const item=read().images[rawTheme+'/'+phase]||read().images[theme+'/'+phase]||read().images['default/'+phase];
  if(item&&/^[a-f0-9]{64}\.(png|jpg|webp)$/.test(item.file)){const file=path.join(root,item.file);if(fs.existsSync(file)){const b=fs.readFileSync(file);if(createHash('sha256').update(b).digest('hex')===item.sha256)return new Response(b,{headers:{'content-type':item.mime,'cache-control':'no-store'}})}}
  if(theme!=='default'&&THEMES.includes(theme)){const bundledTheme=new URL(`../assets/portraits/${theme}/${phase}.png`,import.meta.url);if(fs.existsSync(bundledTheme))return new Response(fs.readFileSync(bundledTheme),{headers:{'content-type':'image/png','cache-control':'no-store'}})}
  const bundledDefault=new URL(`../assets/portraits/${phase}.png`,import.meta.url);
  if(fs.existsSync(bundledDefault))return new Response(fs.readFileSync(bundledDefault),{headers:{'content-type':'image/png','cache-control':'no-store'}});
  return new Response(defaultPortrait(profile.displayName,phase),{headers:{'content-type':'image/svg+xml','cache-control':'no-store'}})
 }
 return {root,read,upload,response};
}
