import {selectContextRecords,CONTEXT_LIMITS} from './context-budget.js';
import {collectBodyEvidence} from './body-evidence.js';
import {experienceProjection,corePersonaProjection,reconcileExperienceGrowth} from './experience-growth.js';

const stamp=v=>typeof v==='number'?v:Date.parse(v),iso=v=>new Date(stamp(v)).toISOString();
// A view over authoritative stores. It must never settle a Body event or turn
// a subjective diary/belief into a new owner statement.
export function createCompanionBrain({character,settings,local,readBody,readSessions=()=>[],readRoom=()=>null,readExternal=()=>[],now=()=>Date.now()}){
 function sources({includeRevoked=false}={}){
  const time=now(),body=readBody(),rows=new Map(),put=row=>{if(!row?.id||!Number.isFinite(stamp(row.at))||stamp(row.at)>time)return;rows.set(row.id,{...row,at:iso(row.at),scope:'owner',character})};
  if(settings.read().local.experiences)for(const r of local.read().records)put({...r,kind:['native-private','bridge-private'].includes(r.source)?'host-message':'local-experience',sourceLabel:r.role==='owner'?'主人原话或补充自述':'私人会话中的模型表达',sourceIds:[],subjective:true});
  for(const r of collectBodyEvidence(body,{sessions:readSessions(),now:time}))put({...r,sourceIds:[],sourceLabel:r.sourceLabel||'Body已确认事件'});
  for(const r of body.activityLog||[]){const owner=['panel','room-door'].includes(r.source);put({id:r.id,at:r.at,text:String(r.evidence||r.label||r.activity),kind:owner?'activity':'body-life',role:owner?'owner':'assistant',fictional:!owner,subjective:false,revoked:r.status==='undone',sourceIds:[],sourceLabel:owner?'主人已确认的互动':'角色活动的身体回执'})}
  // System evidence summaries are diagnostics, not an experience authored by
  // the character. Keep them out of recall, growth and external writeback.
  for(const d of readRoom()?.diaries||[])if(d.mode!=='evidence-fallback')put({id:d.id,at:d.at,text:d.text,kind:'body-room',role:'assistant',fictional:true,subjective:true,historical:Boolean(d.historical),revoked:Boolean(d.retracted),sourceIds:d.sourceIds||[],sourceLabel:'房间手记 · 角色主观理解'});
  for(const record of readExternal())put(record);
  return [...rows.values()].filter(r=>includeRevoked||!r.revoked).sort((a,b)=>stamp(a.at)-stamp(b.at));
 }
 function checks(){
  const rows=new Map(sources({includeRevoked:true}).map(r=>[r.id,r])),cache=new Map();
  function check(id,trail=new Set()){
   if(cache.has(id))return cache.get(id);const row=rows.get(id);let result;
   if(!row)result={valid:false,reason:'source-unavailable'};
   else if(row.revoked)result={valid:false,reason:'source-retracted'};
   else if(trail.has(id))result={valid:false,reason:'source-cycle'};
   else {const branch=new Set(trail);branch.add(id);const invalid=(row.sourceIds||[]).map(ref=>check(ref,branch)).find(r=>!r.valid);result=invalid?{valid:false,reason:invalid.reason==='source-retracted'?'ancestor-retracted':invalid.reason}:{valid:true,reason:null}}
   cache.set(id,result);return result;
  }
  return {rows,check};
 }
 function evidence(sourceIds=[]){const {rows,check}=checks(),wanted=new Set(sourceIds.slice(0,24)),active=[...rows.values()].filter(r=>check(r.id).valid&&!r.historical);return active.filter((r,i)=>i>=active.length-100||wanted.has(r.id)).map(r=>({...r,text:r.text.slice(0,1200),verificationAvailable:true}))}
 function search({query='',sourceId,kind,offset=0,limit=8}={}){
  const {rows,check}=checks();const q=String(query).toLocaleLowerCase().trim();let found=[...rows.values()].filter(r=>check(r.id).valid&&(!sourceId||r.id===sourceId)&&(!kind||r.kind===kind)&&(!q||[r.text,r.at,r.sourceLabel].join(' ').toLocaleLowerCase().includes(q))).reverse();
  const total=found.length;offset=Math.max(0,Math.floor(Number(offset)||0));limit=Math.max(1,Math.min(20,Math.floor(Number(limit)||8)));found=found.slice(offset,offset+limit);
  return {records:found.map(r=>({...r,text:r.text.slice(0,sourceId?12000:500),sourceCheck:check(r.id)})),total,nextOffset:offset+found.length<total?offset+found.length:null,searchMode:'literal',character};
 }
 function reconcile(body,{sourceChecks=checks()}={}){
  const {rows,check}=sourceChecks;for(const e of Object.values(body.selfGrowth?.evidence||{})){
   // Old releases stored adapter/world evidence as qq-message. Its stable
   // namespace still identifies the authority that must verify it now.
   if(!rows.has(e.id)&&!e.id?.startsWith('external-memory:')&&!e.id?.startsWith('dsh-world:')&&!['body-room','host-message','local-experience','body-life','dsh-world-diary','external-memory'].includes(e.kind))continue;
   const result=check(e.id);e.verificationAvailable=result.valid;
   if(['source-retracted','ancestor-retracted'].includes(result.reason)){e.revoked=true;e.revocationReason=result.reason}
  }return body;
 }
 function projectState(body=readBody(),{sourceChecks=checks()}={}){
  const projected=structuredClone(body);reconcile(projected,{sourceChecks});projected.selfGrowth=reconcileExperienceGrowth(projected,now());return projected;
 }
 function memories({query='',maxBytes=14000,maxItems=16}={}){const body=readBody(),refs=[...(body.selfGrowth?.corePersona?.active?.sourceIds||[]),...(body.selfGrowth?.entries||[]).filter(e=>['tentative','trying','established'].includes(e.stage)).slice(0,4).flatMap(e=>e.sourceIds||[])],checked=checks(),all=[...checked.rows.values()].filter(r=>checked.check(r.id).valid&&!r.historical),topic=query||all.filter(r=>['owner','user'].includes(r.role)).slice(-2).map(r=>r.text.slice(-300)).join(' ');return selectContextRecords(all,{query:topic,now:now(),anchors:refs,maxItems,maxBytes,maxTextBytes:1200})}
 function context(){const records=memories({maxBytes:CONTEXT_LIMITS.chatMemoryBytes-800}).map(r=>({id:r.id,at:r.at,role:r.role,kind:r.kind,subjective:r.subjective,sourceIds:r.sourceIds,text:r.text.slice(0,240),excerpt:true}));return records.length?'【本角色的可追溯记忆与生活】原话是自述，独处活动是虚构生活，日记是主观理解；不得据此编造主人反馈。仅提供相关与近期摘录，未展示的原始记录仍保留。用 body_experiences 按编号或关键词核实。\n'+JSON.stringify(records):''}
 function status(){const sourceChecks=checks(),profile=settings.read(),enabled=profile.features.growth&&(profile.features.persona||profile.world?.enabled&&profile.world.growthContext);const body=projectState(readBody(),{sourceChecks}),all=[...sourceChecks.rows.values()],applied=experienceProjection(body,{privateScope:true,now:now()}),core=corePersonaProjection(body,{privateScope:true,now:now()}),adopted=enabled?applied.entries:[];return {version:1,character,provider:'builtin',searchMode:'literal',enabled:profile.local.experiences,sourceCount:all.length,byKind:Object.fromEntries([...new Set(all.map(r=>r.kind))].map(kind=>[kind,all.filter(r=>r.kind===kind&&!r.revoked).length])),adoptedEntries:adopted,coreVersion:body.selfGrowth?.corePersona?.version||0,coreApplied:enabled&&core.active,links:(body.selfGrowth?.entries||[]).slice(0,40).map(e=>({id:e.id,title:e.title,stage:e.stage,adopted:adopted.includes(e.id),sources:(e.sourceIds||[]).map(id=>({id,...sourceChecks.check(id)}))})),capabilities:['persistent-sources','literal-search','source-read','retraction-chain','persona-projection']}}
 return {sources,evidence,memories,search,reconcile,projectState,context,status,sourceChecks:checks};
}
