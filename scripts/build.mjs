import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {defaultPortrait} from '../lib/public-assets.js';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const source=fs.readFileSync(path.join(root,'src/client.js'),'utf8');
const settings=fs.readFileSync(path.join(root,'src/public-settings.js'),'utf8').trimEnd();
const start=source.indexOf('    var PUBLIC_SETTINGS_CSS=');
const end=source.indexOf('    function BodyView(props)',start);
if(start<0||end<0)throw Error('前端源码缺少设置组件的构建位置');
const client=source.slice(0,start)+settings+'\n\n'+source.slice(end);
fs.writeFileSync(path.join(root,'lib/client.bundle.js'),client);
fs.mkdirSync(path.join(root,'assets'),{recursive:true});
fs.writeFileSync(path.join(root,'assets/default-avatar.svg'),defaultPortrait());
for(const file of fs.readdirSync(path.join(root,'lib')).filter(name=>name.endsWith('.js'))){
  execFileSync(process.execPath,['--check',path.join(root,'lib',file)],{stdio:'pipe',windowsHide:true});
}
console.log('Body 前端与运行模块构建通过。');
