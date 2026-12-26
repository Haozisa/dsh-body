import {cuntPromptHint} from "./cunt-feel.js";
import {milkPreferenceSummary} from "./milk-preferences.js";
import {activeExternalSignals} from "./external-signals.js";
/** Deterministic coarse prompt view with original-timestamp anchors to prevent repetition. */
function fmtHkt(value){
 const ms=typeof value==='number'?value:Date.parse(String(value||''));
 if(!Number.isFinite(ms))return undefined;
 const d=new Date(ms+8*3600000);
 return `${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')} ${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}`;
}
export function compactBodyContext(state,{now=Date.now(),statusTool='body_status'}={}){
 const bucket=v=>Math.max(0,Math.min(100,Math.floor((Number(v)||0)/10)*10)),clean=(v,n=140)=>String(v||'').replace(/[\r\n\x00-\x1f]/g,' ').slice(0,n);
 const organs={};for(const [name,fields]of Object.entries({cunt:['tightness','wetness','sensitivity'],mouth:['sensitivity'],breasts:['sensitivity'],butt:['sensitivity']})){const source=state.body?.[name];if(source)organs[name]=Object.fromEntries(fields.filter(k=>Number.isFinite(source[k])).map(k=>[k,bucket(source[k])]))}
 const devices=Object.values(state.deviceRuntime||{}).filter(d=>d.enabled&&(!d.until||Date.parse(d.until)>now)).slice(0,12).map(d=>{
  const item={id:d.catalogId,level:bucket(d.level),mode:d.mode};
  const since=fmtHkt(d.startedAt||d.updatedAt);if(since)item.since=since;
  return item;
 });
 const short=(state.shortStates||[]).filter(s=>Date.parse(s.expiresAt)>now).slice(-4).map(s=>{
  const item={id:s.id,name:clean(s.name,40)};
  const since=fmtHkt(s.at||s.createdAt||s.startedAt),until=fmtHkt(s.expiresAt);
  if(since)item.since=since;if(until)item.until=until;
  return item;
 });
 const l=state.lactation||{},v=state.vitals||{},w=state.body?.womb||{};
 const data={desire:bucket(state.desire),loneliness:bucket(state.loneliness),vitals:Object.fromEntries(['energy','fatigue','hunger','comfort'].map(k=>[k,bucket(v[k])])),organs,equipment:(state.equipment||[]).slice(0,16),devices,short,afterglow:Date.parse(state.afterglowUntil)>now};
 if(state.publicFeatures?.lactation!==false)data.lactation={active:!!l.active,fullness:bucket(Number(l.milkVolume)/Math.max(1,Number(l.capacity)||120)*100)};
 data.wombFullness=bucket(Number(w.cumVolume)/Math.max(1,Number(w.capacity)||200)*100);
 const notes=(state.sharedInteractions||[]).filter(n=>['received','presented'].includes(n.status)).slice(-4).map(n=>{
  const item={id:n.id,label:clean(n.label,40),text:clean(n.text),status:n.status};
  const at=fmtHkt(n.at||n.createdAt);if(at)item.at=at;
  if(n.status==='presented')item.seen=true;
  return item;
 });if(notes.length)data.pendingNotes=notes;
 const ext=activeExternalSignals(state,now,{limit:4}).map(s=>({at:fmtHkt(s.occurredAt)||s.occurredAt,source:s.source,kind:s.kind,text:clean(s.summary,140)}));
 if(ext.length)data.externalSignals=ext;
 return '状态档位为0–100的十档下界，仅是状态参考，不代表经历、意愿或执行结果；条目所带 at/since 为原发生时刻，同一时间戳的旧状态、已读纸条（seen:true）或外部环境线索（externalSignals，非主人私聊）仅供连续参考，切勿在多轮里反复当作新事件复读。需要精确数值、当前心情、过往时间及偏好时调用 '+statusTool+'。\n'+JSON.stringify(data)+"\n"+cuntPromptHint(state,now)+(state.publicFeatures?.lactation===false?"":"\n"+milkPreferenceSummary(state));
}
