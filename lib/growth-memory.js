import {ensureExperienceGrowth,reconcileExperienceGrowth,growthSourceIds,allGrowthMemoryRefs,corePersonaProjection} from './experience-growth.js'
const refsOf=s=>allGrowthMemoryRefs(s)
export const projectionOf=(s,e)=>({id:e.id,title:e.title,text:'适用情境：'+e.context+'\n我的理解：'+e.understanding+'\n行为尝试：'+e.behavior,stage:e.stage,paused:s.selfGrowth.paused,refs:growthSourceIds(e).filter(x=>x.startsWith('xi:'))})
export function coreMemoryProjection(s,cp,now=Date.now()){
 const g=ensureExperienceGrowth(s),isCurrent=g.corePersona?.active?.version===cp.version
 const active=isCurrent&&corePersonaProjection(s,{privateScope:true,now}).active
 const references=[...new Set([...(cp.sourceIds||[]),...(cp.sourceEntryIds||[]).flatMap(id=>{const e=g.entries.find(e=>e.id===id);return cp.sourceEntryRefs?.[id]||(e&&cp.sourceEntryVersions?.[id]===Number(e.version||1)?growthSourceIds(e):[])})])]
 return {type:'core',id:'core-v'+cp.version,title:('核心阶段 v'+cp.version+' · '+cp.stageTitle).slice(0,60),stage:active?'established':'suspended',paused:Boolean(g.paused),refs:references.filter(id=>id.startsWith('xi:')),text:'状态：'+(isCurrent?(active?'当前采用':'当前暂停'):'历史阶段，未采用')+'\n阶段摘要：'+cp.summary+'\n主观性格描述：'+cp.personaText+'\n形成理由：'+cp.reason+'\n依赖认识版本：'+JSON.stringify(cp.sourceEntryVersions||{})+'\n其他经历编号：'+references.filter(id=>!id.startsWith('xi:')).join('、')}
}
export function applyMemoryCheck(state,result,error,now=Date.now()){
 const s=structuredClone(state),g=structuredClone(ensureExperienceGrowth(s,now));s.selfGrowth=g
 if(error){for(const e of Object.values(g.evidence))if(e.kind==='memory')e.verificationAvailable=false;g.memoryLink={...(g.memoryLink||{}),status:'unavailable',message:'记忆海暂不可用，相关认识暂停采用；原始引用仍保留。',lastError:String(error.code||error.message||error).slice(0,160)};return s}
 for(const record of result.records){if(g.evidence[record.id]&&!g.evidence[record.id].revoked)g.evidence[record.id]={...g.evidence[record.id],...record}}
 for(const invalid of result.invalid){if(g.evidence[invalid.id])Object.assign(g.evidence[invalid.id],invalid.temporary?{verificationAvailable:false}:{revoked:true,verificationAvailable:false,revocationReason:invalid.code})}
 g.memoryLink={...(g.memoryLink||{}),status:result.invalid.some(x=>x.temporary)?'partial':'connected',message:'记忆海已连接，引用按原始记录核验。',checkedAt:result.checkedAt,lastError:null};s.selfGrowth=reconcileExperienceGrowth(s,now);return s
}
// The serialized bridge uses the latest Body state after every await. Timers,
// room tools and panel edits must not overwrite one another with stale snapshots.
export function createGrowthMemoryBridge({getCore,readState,writeState,now=Date.now,allowPublish=()=>true}){
 let tail=Promise.resolve(),closed=false
 const queue=fn=>{const promise=tail.then(()=>{if(closed)throw Error('GROWTH_BRIDGE_CLOSED');return fn()});tail=promise.catch(()=>{});return promise}
 async function check(context,extra=[]){
  const core=getCore();if(!core?.client||core.mode!=='full')throw Error('MEMORY_CORE_UNAVAILABLE')
  const principal=context?core.access(context):{roleId:core.roleId,scopes:['owner']};if(!principal.scopes.includes('owner'))throw Error('GROWTH_MEMORY_OWNER_REQUIRED')
  if(!Array.isArray(extra)||extra.length>12)throw Error('GROWTH_MEMORY_REFERENCE_LIMIT：一次最多核对十二条新增记忆')
  const refs=[...new Set([...refsOf(readState()),...extra])],result={records:[],invalid:[],checkedAt:new Date(now()).toISOString()}
  for(let offset=0;offset<Math.max(1,refs.length);offset+=128){const part=await core.client.call('growthMemory',{principal,refs:refs.slice(offset,offset+128)},10000);result.records.push(...part.records);result.invalid.push(...part.invalid);result.checkedAt=part.checkedAt}
  const latest=applyMemoryCheck(readState(),result,null,now());writeState(latest)
  return {core,principal,result}
 }
 async function publish(core,principal){
  if(!allowPublish())return 0
  const entries=ensureExperienceGrowth(readState()).entries.filter(e=>e.origin==='model')
  let synced=0
  for(const e of entries){const latest=readState(),current=latest.selfGrowth.entries.find(x=>x.id===e.id);if(!current)continue;const projection=projectionOf(latest,current),fingerprint=JSON.stringify(projection);if(current.memoryMirror?.fingerprint===fingerprint)continue
   const receipt=await core.client.call('growthPublish',{principal,projection},10000),after=readState(),entry=after.selfGrowth.entries.find(x=>x.id===e.id)
   if(entry&&JSON.stringify(projectionOf(after,entry))===fingerprint){entry.memoryMirror={fingerprint,ref:'item:'+receipt.id,revision:receipt.revision,syncedAt:new Date(now()).toISOString()};writeState(after);synced++}
  }
  const g=ensureExperienceGrowth(readState()),versions=[...new Set([g.corePersona?.active,...(g.corePersona?.history||[])].filter(Boolean).map(cp=>cp.version))]
  const locate=(s,version)=>[s.selfGrowth.corePersona?.active,...(s.selfGrowth.corePersona?.history||[])].find(cp=>cp?.version===version)
  for(const version of versions){const latest=readState(),cp=locate(latest,version);if(!cp)continue;const projection=coreMemoryProjection(latest,cp,now()),fingerprint=JSON.stringify(projection);if(cp.memoryMirror?.fingerprint===fingerprint)continue
   const receipt=await core.client.call('growthPublish',{principal,projection},10000),after=readState(),current=locate(after,version)
   if(current&&JSON.stringify(coreMemoryProjection(after,current,now()))===fingerprint){current.memoryMirror={fingerprint,ref:'item:'+receipt.id,revision:receipt.revision,syncedAt:new Date(now()).toISOString()};writeState(after);synced++}
  }
  core.invalidateContext?.();return synced
 }
 async function refresh(context){
  let checked
  try{checked=await check(context)}catch(error){writeState(applyMemoryCheck(readState(),null,error,now()));return {ok:false,code:String(error.code||error.message)}}
  try{await publish(checked.core,checked.principal)}catch(error){const latest=readState();latest.selfGrowth.memoryLink={...latest.selfGrowth.memoryLink,syncError:String(error.code||error.message).slice(0,160)};writeState(latest);return {ok:true,pendingSync:true}}
  return {ok:true}
 }
 return {run:fn=>queue(fn),check,refresh:context=>queue(()=>refresh(context)),publish,close(){closed=true}}
}
