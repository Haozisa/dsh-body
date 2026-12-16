import {cuntPromptHint} from "./cunt-feel.js";
import {milkPreferenceSummary} from "./milk-preferences.js";
/** Deterministic coarse prompt view. Exact values remain in status tools. */
export function compactBodyContext(state,{now=Date.now(),statusTool='xi_body_status'}={}){
 const bucket=v=>Math.max(0,Math.min(100,Math.floor((Number(v)||0)/10)*10)),clean=(v,n=140)=>String(v||'').replace(/[\r\n\x00-\x1f]/g,' ').slice(0,n);
 const organs={};for(const [name,fields]of Object.entries({cunt:['tightness','wetness','sensitivity'],mouth:['sensitivity'],breasts:['sensitivity'],butt:['sensitivity']})){const source=state.body?.[name];if(source)organs[name]=Object.fromEntries(fields.filter(k=>Number.isFinite(source[k])).map(k=>[k,bucket(source[k])]))}
 const devices=Object.values(state.deviceRuntime||{}).filter(d=>d.enabled&&(!d.until||Date.parse(d.until)>now)).slice(0,12).map(d=>({id:d.catalogId,level:bucket(d.level),mode:d.mode}));
 const short=(state.shortStates||[]).filter(s=>Date.parse(s.expiresAt)>now).slice(-4).map(s=>({id:s.id,name:clean(s.name,40)}));
 const l=state.lactation||{},v=state.vitals||{},w=state.body?.womb||{};
 const data={desire:bucket(state.desire),loneliness:bucket(state.loneliness),vitals:Object.fromEntries(['energy','fatigue','hunger','comfort'].map(k=>[k,bucket(v[k])])),organs,equipment:(state.equipment||[]).slice(0,16),devices,short,afterglow:Date.parse(state.afterglowUntil)>now};
 if(state.publicFeatures?.lactation!==false)data.lactation={active:!!l.active,fullness:bucket(Number(l.milkVolume)/Math.max(1,Number(l.capacity)||120)*100)};
 data.wombFullness=bucket(Number(w.cumVolume)/Math.max(1,Number(w.capacity)||200)*100);
 const notes=(state.sharedInteractions||[]).filter(n=>['received','presented'].includes(n.status)).slice(-4).map(n=>({id:n.id,label:clean(n.label,40),text:clean(n.text),status:n.status}));if(notes.length)data.pendingNotes=notes;
 return '状态档位为0–100的十档下界，仅是状态参考，不代表经历、意愿或执行结果；需要精确数值、当前心情、过往时间及偏好时调用 '+statusTool+'。\n'+JSON.stringify(data)+"\n"+cuntPromptHint(state,now)+(state.publicFeatures?.lactation===false?"":"\n"+milkPreferenceSummary(state));
}
