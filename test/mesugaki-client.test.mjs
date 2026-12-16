
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import vm from 'node:vm';import {defaultState} from '../lib/store.js';
function render(phase,motion='on'){
 const data={...defaultState(Date.now()),phase,activeUiTheme:'mesugaki'},values=[];let plugin,view,index=0;
 const React={Fragment:'fragment',createElement:(tag,props,...children)=>typeof tag==='function'?tag(props||{}):({tag,props:props||{},children:children.flat(Infinity)}),useState(initial){const i=index++;if(!(i in values))values[i]=i===0?data:typeof initial==='function'?initial():initial;return [values[i],next=>values[i]=typeof next==='function'?next(values[i]):next]},useRef:v=>({current:v}),useEffect(){}};
 const window={__ModuleLoader__:{load(c){plugin=c.factory(()=>React)}}};vm.runInNewContext(fs.readFileSync(new URL('../lib/client.bundle.js',import.meta.url),'utf8'),{window,console,Date,Math,Number,localStorage:{getItem:key=>key.includes('motion')?motion:key.includes('emergency')?'0':'light'}});
 plugin.apply({slots:{inject(_n,f){f()},register(meta,component){if(meta.name==='main')view=component}}});const tree=view(),nodes=[];function walk(n){if(!n||typeof n!=='object')return;nodes.push(n);n.children?.forEach(walk)}walk(tree);return nodes;
}
test('实际前端：五阶段选择新立绘、夜间锁定、前三阶嘲讽与后两阶破防反转',()=>{
 for(const phase of ['calm','stirring','yearning','heat','overflow']){
  const nodes=render(phase),shell=nodes.find(n=>n.props['data-theme']==='mesugaki');assert.ok(shell);assert.equal(shell.props['data-mesu-broken'],['heat','overflow'].includes(phase)?'1':'0');
  assert.ok(nodes.some(n=>n.tag==='img'&&n.props.src.includes('/portrait/mesugaki/'+phase+'.png')));assert.ok(nodes.some(n=>n.props.className==='mesu-tape-track'&&JSON.stringify(n.children).includes(['heat','overflow'].includes(phase)?'SORRY':'ZAKO')));assert.ok(nodes.some(n=>n.props.className==='mesu-portrait-fx'));assert.ok(nodes.some(n=>String(n.props.className).includes('mesu-letter')));
 }
});
test('关闭动态保留静态贴纸，不显示动态贴纸或点击印章',()=>{const nodes=render('heat','off'),shell=nodes.find(n=>n.props['data-theme']==='mesugaki');assert.equal(shell.props['data-mesu-motion'],'off');assert.equal(nodes.filter(n=>String(n.props.className).includes('mesu-static')).length,2);assert.equal(nodes.filter(n=>String(n.props.className).includes('mesu-click-pop')).length,0)});
