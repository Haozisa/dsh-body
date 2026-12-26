import {normalizePersonalityAssessment,projectPersonalityFormation} from './personality-formation.js'
/** Experience-led identity: source facts, model interpretations, observed trials, L1 core persona evolution, and revisions remain distinct. */
import {createHash} from 'node:crypto'
import {coreSynthesisToday} from './reflection-control.js'
import {assertUiTheme,projectUiAppearance} from './ui-appearance.js'
import {evidenceEvents} from './personality-evidence.js'
import {collectBodyEvidence,bodyCatalystSnapshot,revokedBodyEvidenceIds} from './body-evidence.js'
import {normalizeTraitSignals,normalizeInterestTags,projectPersonalityTraits} from './trait-projection.js'

const H=3600000,iso=now=>new Date(now).toISOString(),copy=x=>structuredClone(x),text=(v,max=600)=>String(v??'').trim().slice(0,max)
const id=v=>text(v,160),hash=v=>createHash('sha256').update(v).digest('hex').slice(0,20)
export const GROWTH_STAGES={inherited:'原有认识',tentative:'新的理解',trying:'正在尝试',established:'稳定习惯',revising:'正在重新理解',suspended:'依据已撤销',retracted:'已停用'}

function ensureCorePersona(g){
 if(!g.corePersona||typeof g.corePersona!=='object'||Array.isArray(g.corePersona)){
  g.corePersona={version:0,locked:false,active:null,history:[]}
 }
 if(!Array.isArray(g.corePersona.history))g.corePersona.history=[]
 if(!Number.isFinite(Number(g.corePersona.version)))g.corePersona.version=g.corePersona.active?.version||0
 g.corePersona.locked=Boolean(g.corePersona.locked)
 return g.corePersona
}

export function ensureExperienceGrowth(state,now=Date.now()){
 if(state.selfGrowth!==undefined){const g=state.selfGrowth,object=x=>x&&typeof x==='object'&&!Array.isArray(x);if(!object(g)||g.version!==1||g.mode!=='experience'||!Array.isArray(g.entries)||!Array.isArray(g.timeline)||!object(g.evidence)||!object(g.requests)||g.entries.some(e=>!object(e)||!e.id||!GROWTH_STAGES[e.stage]||!['title','understanding','behavior','context'].every(k=>typeof e[k]==='string')||!['sourceIds','trials','history'].every(k=>Array.isArray(e[k]))||e.trials.some(t=>!t||!Array.isArray(t.attemptIds)||!Array.isArray(t.responseIds))))throw Object.assign(Error('GROWTH_STATE_UNAVAILABLE：成长记录格式异常，已保留原数据'),{code:'GROWTH_STATE_UNAVAILABLE'});return g}
 const inherited=[]
 const add=(key,value,source)=>{if(text(value))inherited.push({id:'legacy-'+hash(key),title:source,understanding:text(value),behavior:text(value),context:'与主人相处时',stage:'inherited',createdAt:iso(now),updatedAt:iso(now),sourceIds:[],trials:[],history:[],traitSignals:[],interestTags:[],origin:'legacy',legacySource:key,publicAllowed:false})}
 // Preserve existing written descriptions without relabeling them as new, verified growth.
 add('overlay',state.personality?.customOverlay,'原有自述')
 for(const s of state.personaSediments||[])if(s.evidenceStatus!=='source-retracted')add('sediment:'+s.id,s.text,'原有相处沉淀')
 return {version:1,mode:'experience',paused:false,startedAt:iso(now),entries:inherited,evidence:{},requests:{},corePersona:{version:0,locked:false,active:null,history:[]},timeline:[{id:'experience-start',at:iso(now),kind:'migration',text:'开始由经历、理解与反馈推动成长；旧占有欲数值已停用，历史文字记录保留。'}]}
}

function currentEvidence(state,external,now,sessions=[]){
 const map=new Map()
 for(const a of evidenceEvents(state,(state.activityLog||[]).filter(a=>['panel','room-door'].includes(a.source)).map(a=>a.id).concat((state.sharedInteractions||[]).map(a=>a.id)),{now}))map.set(id(a.id),{id:id(a.id),at:a.at,text:text(a.evidence||a.label,1200),kind:'activity',role:'owner',scope:'owner'})
 for(const b of collectBodyEvidence(state,{sessions,now}))map.set(id(b.id),b)
 for(const e of external||[]){const at=Date.parse(e?.at||'');if(!e?.id||!Number.isFinite(at)||at>now||!['owner','assistant'].includes(e.role)||e.scope!=='owner'||!text(e.text)||e.revoked)continue;map.set(id(e.id),{id:id(e.id),at:iso(at),text:text(e.text,1200),role:e.role,...copy(e),id:id(e.id),at:iso(at),text:text(e.text,1200),role:e.role,kind:['memory','host-message','local-experience','external-memory','dsh-world-diary'].includes(e.kind)||e.kind?.startsWith('body-')?e.kind:'qq-message',scope:'owner'})}
 return map
}

export function availableGrowthEvidence(state,{external=[],sessions=[],now=Date.now(),sourceIds=[]}={}){const rows=[...currentEvidence(state,external,now,sessions).values()].sort((a,b)=>Date.parse(a.at)-Date.parse(b.at)),selected=new Set(sourceIds.slice(0,12));return rows.filter((r,index)=>index>=rows.length-48||selected.has(r.id))}
export const sourceIdentity=e=>e?.originalMessageId?'message:'+e.role+':'+e.originalMessageId:'speech:'+hash([e?.role,e?.at,e?.text?.replace(/\s+/g,' ').trim()].join('|'))
export const sameGrowthSource=(a,b)=>a?.role===b?.role&&((a?.originalMessageId&&b?.originalMessageId&&a.originalMessageId===b.originalMessageId)||(a?.at===b?.at&&a?.text?.replace(/\s+/g,' ').trim()===b?.text?.replace(/\s+/g,' ').trim()))

function resolveSources(g,map,ids,{role='owner',now}={}){
 const wanted=[...new Set((ids||[]).map(id))];if(!wanted.length||wanted.length>12)throw Error('GROWTH_SOURCE_REQUIRED：请引用一至十二条实际记录')
 return wanted.map(key=>{const e=map.get(key)||g.evidence[key];if(!e||e.revoked||e.verificationAvailable===false||e.role!==role||Date.parse(e.at)>now||(/^(?:xi:|external-memory:|dsh-world:)/.test(key)&&(!map.has(key)||!memoryCurrent(e,now))))throw Error('GROWTH_SOURCE_INVALID：来源不存在、已撤销或范围不符：'+key);return copy(e)}).filter((e,i,all)=>all.findIndex(x=>sameGrowthSource(x,e))===i)
}

export const growthSourceIds=e=>[...new Set([...(e.sourceIds||[]),...(e.trials||[]).flatMap(t=>[...t.attemptIds,...t.responseIds])])]
export const allGrowthMemoryRefs=state=>{const g=ensureExperienceGrowth(state);const fromEntries=g.entries.flatMap(growthSourceIds);const fromCore=[g.corePersona?.active,...(g.corePersona?.history||[]),...(g.corePersona?.active?.formationBasis||[])].filter(Boolean).flatMap(cp=>[...(cp.sourceIds||[]),...Object.values(cp.sourceEntryRefs||{}).flat()]);return [...new Set([...fromEntries,...fromCore].filter(x=>typeof x==='string'&&x.startsWith('xi:')))]}
export const memoryCurrent=(e,now=Date.now())=>Boolean(e&&!e.revoked&&e.verificationAvailable!==false&&(e.kind!=='memory'||(e.verificationAvailable===true&&Number.isFinite(Date.parse(e.verifiedAt))&&Date.parse(e.verifiedAt)<=now&&now-Date.parse(e.verifiedAt)<=300000)))

function coreDependenciesInvalid(g,cp,now){
 if(!cp)return {invalid:false,reason:null}
 const cpSources=cp.sourceIds||[]
 if(cpSources.some(key=>g.evidence[key]?.revoked))return {invalid:true,reason:'关联依据已撤销，暂停采用当前演变阶段。',code:'source-revoked'}
 const entryIds=cp.sourceEntryIds||[]
 for(const eid of entryIds){
  const entry=g.entries.find(e=>e.id===eid)
  if(entry&&(!cp.sourceEntryVersions||cp.sourceEntryVersions[eid]!==Number(entry.version||1)))return {invalid:true,reason:'支撑认识已经修订，旧核心阶段暂停，等待重新整合。',code:'entry-version-changed'}
  if(!entry||['retracted','suspended','revising'].includes(entry.stage))return {invalid:true,reason:'关联的支撑认识已停用、撤销或正在修订，暂停采用当前演变阶段。',code:'entry-inactive'}
  if(!growthSourceIds(entry).every(key=>memoryCurrent(g.evidence[key],now)))return {invalid:true,reason:'支撑认识的记忆引用待重新核验，暂停采用当前演变阶段。',code:'entry-memory-unverified'}
 }
 return {invalid:false,reason:null}
}

export function reconcileExperienceGrowth(state,now=Date.now(),{sessions=[]}={}){
 const g=copy(ensureExperienceGrowth(state,now)),revoked=new Set((state.activityLog||[]).filter(a=>a.status==='undone').map(a=>id(a.id)))
 for(const key of revokedBodyEvidenceIds(state,{sessions,evidence:g.evidence}))revoked.add(key)
 for(const key of revoked)if(g.evidence[key])g.evidence[key].revoked=true
 for(const item of g.entries){if(['retracted','suspended'].includes(item.stage))continue;const legacyRevoked=item.origin==='legacy'&&item.legacySource?.startsWith('sediment:')&&!(state.personaSediments||[]).some(s=>'sediment:'+s.id===item.legacySource&&s.evidenceStatus!=='source-retracted');if(legacyRevoked||growthSourceIds(item).some(key=>g.evidence[key]?.revoked)){
  const before=item.stage;item.stage='suspended';item.updatedAt=iso(now);item.history.push({at:iso(now),kind:'source-retracted',before,after:'suspended',reason:'关联经历或活动已撤销，暂停采用这条认识。'});g.timeline.unshift({id:hash(item.id+now+'source'),entryId:item.id,at:iso(now),kind:'source-retracted',text:item.title+'：依据已撤销，停止注入。'})
 }}
 if(g.corePersona?.active&&!g.corePersona.active.suspended){
  const dep=coreDependenciesInvalid(g,g.corePersona.active,now)
  if(dep.invalid&&dep.code!=='entry-memory-unverified'){
   g.corePersona.active.suspended=true
   g.corePersona.active.suspendedReason=dep.reason
   g.timeline.unshift({id:hash('core-revoked'+now+dep.code),at:iso(now),kind:'core-suspended',text:`核心性格阶段 v${g.corePersona.active.version}（${g.corePersona.active.stageTitle}）：${dep.reason}`})
  }
 }
 return g
}

function remember(g,events){for(const e of events)g.evidence[e.id]=copy(e)}
function log(g,item,kind,reason,now,before){item.updatedAt=iso(now);item.history.push({at:iso(now),kind,before:before||null,after:{stage:item.stage,understanding:item.understanding,behavior:item.behavior},reason});g.timeline.unshift({id:hash(item.id+now+kind+item.history.length),entryId:item.id,at:iso(now),kind,text:item.title+'：'+reason})}

export function applyExperienceGrowth(state,input,{external=[],sessions=[],now=Date.now(),admin=false}={}){
 const next=copy(state),g=reconcileExperienceGrowth(next,now,{sessions}),action=text(input.action,30),request=id(input.requestId)
 next.selfGrowth=g
 if(!request)throw Error('GROWTH_REQUEST_ID_REQUIRED：重试请复用同一请求编号')
 const fingerprint=hash(JSON.stringify(input));if(g.requests[request]){if(g.requests[request].fingerprint!==fingerprint)throw Error('GROWTH_REQUEST_CONFLICT：请求编号已用于其他内容');return {state:next,duplicate:true,id:g.requests[request].entryId}}
 const map=currentEvidence(next,external,now,sessions)
 if(action==='set_ui_theme'){
  if(!admin)throw Error('GROWTH_ADMIN_REQUIRED')
  const theme=assertUiTheme(input.theme,{override:true})
  g.uiThemeOverride=theme
  g.timeline.unshift({id:hash(request),at:iso(now),kind:'ui-theme',text:theme==='auto'?'主人恢复了跟随核心性格的界面外观。':theme==='default'?'主人恢复了普通界面，性格与记忆保持原样。':'主人启用了'+(theme==='mesugaki'?'雌小鬼大肥鱼':theme==='maternal_mother'?'妈妈系温柔照护':theme==='melancholy'?'阴雨低落':theme==='soft_sister'?'娇软邻家妹妹':theme==='scheming'?'腹黑':theme==='tsundere'?'傲娇':theme==='intimate_siren'?'大色鱼':'病娇')+'外观预览，性格与记忆保持原样。'})
  g.requests[request]={fingerprint};return {state:next,duplicate:false}
 }
 if(['pause','resume'].includes(action)){if(!admin)throw Error('GROWTH_ADMIN_REQUIRED');g.paused=action==='pause';g.timeline.unshift({id:hash(request),at:iso(now),kind:action,text:g.paused?'主人暂停了成长记录与动态补充。':'主人恢复了经历驱动成长。'});g.requests[request]={fingerprint};return {state:next,duplicate:false}}
 if(['lock_core','rollback_core'].includes(action)){
  if(!admin)throw Error('GROWTH_ADMIN_REQUIRED')
  const cp=ensureCorePersona(g)
  if(action==='lock_core'){
   cp.locked=input.enabled===true
   g.timeline.unshift({id:hash(request),at:iso(now),kind:'lock_core',text:cp.locked?'主人锁定了当前核心性格阶段，暂停继续相变。':'主人解锁了核心性格阶段演变。'})
   g.requests[request]={fingerprint};return {state:next,duplicate:false,id:'core-v'+cp.version}
  }
  const targetVer=Number(input.targetVersion)
  if(targetVer===0){
   cp.formationFloor=cp.version||0
   if(cp.active)cp.history.unshift(copy(cp.active))
   cp.history=cp.history.slice(0,24)
   cp.active=null
   g.timeline.unshift({id:hash(request),at:iso(now),kind:'rollback_core',text:'主人将核心性格回退至初始基础人设（v0），历史版本已保留。'})
   g.requests[request]={fingerprint};return {state:next,duplicate:false,id:'core-v0'}
  }
  const idx=cp.history.findIndex(h=>Number(h?.version)===targetVer)
  if(idx<0)throw Error('GROWTH_CORE_VERSION_NOT_FOUND：未找到指定的核心性格版本')
  const restored=copy(cp.history[idx])
  const dep=coreDependenciesInvalid(g,restored,now)
  if(dep.invalid&&dep.code!=='entry-memory-unverified')throw Error('GROWTH_CORE_SOURCE_REVOKED：该历史版本的依据或支撑认识已停用/撤销，无法重新启用')
  cp.history.splice(idx,1)
  if(cp.active)cp.history.unshift(copy(cp.active))
  cp.history=cp.history.slice(0,24)
  restored.suspended=false
  restored.suspendedReason=null
  restored.restoredAt=iso(now)
  cp.formationFloor=Number(restored.formationFloor)||0
  cp.active=restored
  g.timeline.unshift({id:hash(request),at:iso(now),kind:'rollback_core',text:`主人将核心性格切换回阶段 v${restored.version}（${restored.stageTitle}）。`})
  g.requests[request]={fingerprint};return {state:next,duplicate:false,id:'core-v'+restored.version}
 }
 if(g.paused&&!admin)throw Error('GROWTH_PAUSED：主人已暂停成长')
 if(action==='synthesize'){
  const cp=ensureCorePersona(g)
  if(input.uiTheme!==undefined)assertUiTheme(input.uiTheme) // Legacy input is validated but cannot choose automatic appearance.
  const personalityAssessment=normalizePersonalityAssessment(input.personalityAssessment)
  if(cp.locked)throw Error('GROWTH_CORE_LOCKED：主人已锁定当前核心性格阶段')
  if(coreSynthesisToday(next,now))throw Error('GROWTH_CORE_DAILY_LIMIT：香港时间每天最多整合一次核心人设；修订依据和暂停不受此限制')
  const stageTitle=text(input.stageTitle,60),summary=text(input.summary,300),personaText=text(input.personaText,1600),chemistryNote=text(input.chemistryNote,400),reason=text(input.reason,400)
  if(!stageTitle||!summary||personaText.length<40||!reason)throw Error('GROWTH_SYNTHESIS_REQUIRED：阶段整合需提供阶段名、摘要、完整核心性格描述（至少40字）与演变理由')
  const sources=resolveSources(g,map,input.sourceIds,{now})
  const entryIds=[...new Set((input.sourceEntryIds||[]).map(id))].filter(Boolean)
  const validEntries=entryIds.map(eid=>g.entries.find(e=>e.id===eid&&!['retracted','suspended','revising'].includes(e.stage))).filter(Boolean)
  if(validEntries.length!==entryIds.length)throw Error('GROWTH_SYNTHESIS_ENTRY_INVALID：引用的成长认识不存在或已停用')
  const allowSolitude=next.publicSolitudeEvolution!==false
  const historical=sources.filter(e=>['memory','qq-message','host-message','local-experience','external-memory','activity','body-intimacy','body-gift','body-toy',...(allowSolitude?['body-penalty','body-selfplay']:[])].includes(e.kind)),times=historical.map(e=>Date.parse(e.at))
  const absenceElapsed=allowSolitude&&sources.some(e=>e.kind==='body-penalty'&&Number(e.waitHours||0)>=48)
  if(sources.length<2&&validEntries.length<1&&!absenceElapsed)throw Error('GROWTH_SYNTHESIS_EVIDENCE_REQUIRED：阶段性性格重构需至少两条核验经历、至少一条活跃认识加一条核验经历，或连续48小时以上的客观失联记录')
  const crossTime=historical.length>=2&&Math.max(...times)-Math.min(...times)>=48*H
  const supportedEntry=validEntries.some(e=>e.stage==='established'&&(e.trials||[]).filter(t=>t.version===(e.version||1)&&t.outcome==='supports').length>=2)
  if(!crossTime&&!supportedEntry&&!absenceElapsed)throw Error('GROWTH_CORE_NOT_READY：核心整合需跨至少两天的独立经历、连续48小时以上的客观失联记录，或已有多次反馈验证的稳定认识；不足时先保留暂定理解')
  remember(g,sources)
  if(cp.active)cp.history.unshift(copy(cp.active))
  cp.history=cp.history.slice(0,24)
  const nextVer=(Number(cp.version)||0)+1
  cp.version=nextVer
  cp.lastSynthesisAt=iso(now)
  const priorFormation=projectPersonalityFormation(g,{now,allowSolitude,sourceKey:sourceIdentity,validCore:c=>!c.suspended&&(c.sourceIds||[]).every(key=>memoryCurrent(g.evidence[key],now))&&!coreDependenciesInvalid(g,c,now).invalid})
  cp.active={
   formationFloor:Number(cp.formationFloor)||0,formationBasis:priorFormation.basisCores||[],formationUsedSources:priorFormation.usedSources||[],
   version:nextVer,
   personalityAssessment,
   stageTitle,
   summary,
   personaText,
   chemistryNote:chemistryNote||reason,
   reason,
   sourceIds:sources.map(e=>e.id),
   sourceEntryIds:validEntries.map(e=>e.id),
   sourceEntryVersions:Object.fromEntries(validEntries.map(e=>[e.id,Number(e.version||1)])),
   sourceEntryRefs:Object.fromEntries(validEntries.map(e=>[e.id,growthSourceIds(e)])),
   catalystSnapshot:bodyCatalystSnapshot(next,now),
   createdAt:iso(now),
   suspended:false,
  }
  g.timeline.unshift({id:hash(request),at:iso(now),kind:'synthesize',text:`核心性格演变为阶段 v${nextVer}「${stageTitle}」：${reason}`})
  g.requests[request]={fingerprint,entryId:'core-v'+nextVer}
  return {state:next,duplicate:false,id:'core-v'+nextVer}
 }
 let item=g.entries.find(e=>e.id===id(input.id))
 if(action==='propose'){
  if(g.entries.length>=128)throw Error('GROWTH_CAPACITY：已有认识较多，请先整理，不会自动删除历史')
  const sources=resolveSources(g,map,input.sourceIds,{now});if(sources.every(e=>e.kind==='activity'&&e.text.length<4))throw Error('GROWTH_SOURCE_TOO_VAGUE')
  const title=text(input.title,60),understanding=text(input.understanding),behavior=text(input.behavior,400),context=text(input.context,240)
  if(!title||!understanding||!behavior||!context)throw Error('GROWTH_DESCRIPTION_REQUIRED：需要写明理解、尝试和适用情境')
  if(g.entries.some(e=>!['retracted','suspended'].includes(e.stage)&&hash(e.understanding+e.behavior)===hash(understanding+behavior)))throw Error('GROWTH_DUPLICATE：已有相同认识，请记录后续反馈')
  const traitSignals=normalizeTraitSignals(input.traitSignals),interestTags=normalizeInterestTags(input.interestTags)
  remember(g,sources);item={id:'growth-'+hash(request),title,understanding,behavior,context,stage:'tentative',sourceIds:sources.map(e=>e.id),trials:[],history:[],traitSignals,interestTags,origin:'model',publicAllowed:false,createdAt:iso(now),updatedAt:iso(now),version:1};g.entries.unshift(item);log(g,item,'propose','从实际经历提出一个暂定理解，尚未成为稳定性格。',now)
 }else{
  if(!item)throw Error('GROWTH_ENTRY_NOT_FOUND')
  if(['retract','restore','public'].includes(action)){
   if(!admin)throw Error('GROWTH_ADMIN_REQUIRED');const before={stage:item.stage,understanding:item.understanding,behavior:item.behavior}
   if(action==='public'){if(item.stage!=='established')throw Error('GROWTH_PUBLIC_REQUIRES_STABLE');item.publicAllowed=input.enabled===true;log(g,item,'public',item.publicAllowed?'主人允许将这条行为习惯用于公开表达。':'已停止将这条习惯用于公开表达。',now,before)}
   if(action==='retract'){
    item.stage='retracted';item.publicAllowed=false;log(g,item,'retract',text(input.reason)||'主人停用了这条认识，原记录保留。',now,before)
    if(g.corePersona?.active&&!g.corePersona.active.suspended&&(g.corePersona.active.sourceEntryIds||[]).includes(item.id)){
     g.corePersona.active.suspended=true;g.corePersona.active.suspendedReason='关联的支撑认识已停用，暂停采用当前演变阶段。'
     g.timeline.unshift({id:hash('core-entry-retract'+item.id+now),at:iso(now),kind:'core-suspended',text:`核心性格阶段 v${g.corePersona.active.version}（${g.corePersona.active.stageTitle}）：支撑认识「${item.title}」已停用，暂停采用。`})
    }
   }
   if(action==='restore'){if(growthSourceIds(item).some(key=>g.evidence[key]?.revoked))throw Error('GROWTH_REVOKED_SOURCE');item.stage=item.origin==='legacy'?'inherited':'tentative';item.publicAllowed=false;item.version=(item.version||1)+1;log(g,item,'restore','重新作为待观察的认识，后续仍需反馈。',now,before)}
  }else{
   if(['retracted','suspended'].includes(item.stage))throw Error('GROWTH_ENTRY_INACTIVE')
   const before={stage:item.stage,understanding:item.understanding,behavior:item.behavior}
   if(action==='feedback'){
    const attempts=resolveSources(g,map,input.attemptSourceIds,{role:'assistant',now}),responses=resolveSources(g,map,input.sourceIds,{now})
    if(responses.some(e=>Date.parse(e.at)<=Math.max(...attempts.map(a=>Date.parse(a.at)))))throw Error('GROWTH_FEEDBACK_ORDER：反馈必须发生在实际尝试之后')
    const used=item.trials.flatMap(t=>[...t.attemptIds,...t.responseIds]).map(key=>g.evidence[key]);if([...attempts,...responses].some(e=>used.some(old=>sameGrowthSource(old,e))))throw Error('GROWTH_FEEDBACK_REUSED：同一次尝试或反馈不能重复计数')
    if(attempts.some(e=>Date.parse(e.at)<Date.parse(item.createdAt)))throw Error('GROWTH_TRIAL_BEFORE_PROPOSAL')
    if(!['supports','contradicts','unclear'].includes(input.outcome)||!text(input.reason))throw Error('GROWTH_FEEDBACK_REASON_REQUIRED')
    remember(g,[...attempts,...responses]);item.sourceIds=[...new Set([...item.sourceIds,...responses.map(e=>e.id)])];item.trials.push({at:iso(now),version:item.version||1,attemptIds:attempts.map(e=>e.id),responseIds:responses.map(e=>e.id),outcome:input.outcome,interpretation:text(input.reason)});item.stage=input.outcome==='contradicts'?'revising':item.stage==='revising'?'revising':item.stage==='established'&&input.outcome==='supports'?'established':'trying';item.publicAllowed=false;log(g,item,'feedback',text(input.reason),now,before)
   }else if(action==='revise'){
    const sources=resolveSources(g,map,input.sourceIds,{now}),understanding=text(input.understanding),behavior=text(input.behavior,400),context=text(input.context,240)
    if(!understanding||!behavior||!context||!text(input.reason))throw Error('GROWTH_REVISION_REQUIRED')
    if(item.stage!=='revising'&&sources.every(e=>item.sourceIds.includes(e.id)))throw Error('GROWTH_NEW_EVIDENCE_REQUIRED')
    const traitSignals=input.traitSignals!==undefined?normalizeTraitSignals(input.traitSignals):normalizeTraitSignals(item.traitSignals)
    const interestTags=input.interestTags!==undefined?normalizeInterestTags(input.interestTags):normalizeInterestTags(item.interestTags)
    remember(g,sources);item.sourceIds=[...new Set([...item.sourceIds,...sources.map(e=>e.id)])];Object.assign(item,{understanding,behavior,context,traitSignals,interestTags,stage:'tentative',publicAllowed:false,version:(item.version||1)+1});log(g,item,'revise',text(input.reason),now,before)
   }else if(action==='consolidate'){
    const supports=item.trials.filter(t=>t.version===(item.version||1)&&t.outcome==='supports'),sources=item.sourceIds.map(key=>g.evidence[key]).filter(e=>e&&!e.revoked&&e.role==='owner').filter((e,i,all)=>all.findIndex(x=>sameGrowthSource(x,e))===i),times=sources.map(e=>Date.parse(e.at))
    if(item.stage==='revising'||supports.length<2||sources.length<3||Math.max(...times)-Math.min(...times)<48*H||!text(input.reason))throw Error('GROWTH_NOT_READY：稳定习惯需两次不同的实际尝试与支持反馈、至少三条跨两天的外部依据，并说明理由')
    item.stage='established';log(g,item,'consolidate',text(input.reason),now,before)
   }else throw Error('GROWTH_ACTION_INVALID')
  }
 }
 g.requests[request]={fingerprint,entryId:item?.id};return {state:next,duplicate:false,id:item?.id}
}

export function corePersonaProjection(state,{privateScope=false,maxChars=1800,now=Date.now(),sessions=[]}={}){
 if(!privateScope)return {active:false,text:'',version:0,stageTitle:'',summary:'',reason:'public-scope'}
 const g=reconcileExperienceGrowth(state,now,{sessions})
 if(g.paused)return {active:false,text:'',version:0,stageTitle:'',summary:'',reason:'paused'}
 const cp=g.corePersona?.active
 if(!cp||cp.suspended)return {active:false,text:'',version:0,stageTitle:'',summary:'',reason:cp?.suspended?'suspended':'base'}
 const ready=(cp.sourceIds||[]).every(key=>memoryCurrent(g.evidence[key],now))
 if(!ready)return {active:false,text:'',version:cp.version,stageTitle:cp.stageTitle,summary:cp.summary,reason:'memory-unverified'}
 const dep=coreDependenciesInvalid(g,cp,now)
 if(dep.invalid)return {active:false,text:'',version:cp.version,stageTitle:cp.stageTitle,summary:cp.summary,reason:dep.code||'dependency-invalid'}
 const block=`【Body · 角色的当前核心性格（阶段 v${cp.version}：${cp.stageTitle}）】\n以下是由长期真实相处、记忆与身体情感经历自然演变出的当前核心性格。在与主人的私密相处中，性格气质、情感姿态与互动驱动以此为准，取代原卡中的初始性格描述；原卡中的固定身份设定、称呼、记忆连续性与保密/安全边界规则继续完整保留并生效。\n\n${cp.personaText}${cp.chemistryNote?`\n\n【近期性格化学反应说明】${cp.chemistryNote}`:''}`
 return {active:true,version:cp.version,stageTitle:cp.stageTitle,summary:cp.summary,text:block.slice(0,Math.max(200,maxChars)),reason:null}
}

export function experienceView(state,now=Date.now()){
 const g=reconcileExperienceGrowth(state,now),selected=experienceProjection(state,{privateScope:true,maxChars:1800,now}).entries,entries=g.entries.map(e=>({...e,traitSignals:normalizeTraitSignals(e.traitSignals),interestTags:normalizeInterestTags(e.interestTags),trials:e.trials.map(t=>({...t,attempts:t.attemptIds.map(key=>g.evidence[key]).filter(Boolean),responses:t.responseIds.map(key=>g.evidence[key]).filter(Boolean)})),stageLabel:GROWTH_STAGES[e.stage],sources:e.sourceIds.map(key=>g.evidence[key]).filter(Boolean),memoryReady:growthSourceIds(e).every(key=>memoryCurrent(g.evidence[key],now)),memoryRefs:growthSourceIds(e).filter(key=>key.startsWith('xi:')),injected:!g.paused&&selected.includes(e.id),scope:e.publicAllowed?'主人、本体及公开表达':'主人与本体'}))
 const cp=g.corePersona||{version:0,locked:false,active:null,history:[]}
 const decorateCore=c=>c?({...c,sources:(c.sourceIds||[]).map(key=>g.evidence[key]).filter(Boolean),memoryReady:(c.sourceIds||[]).every(key=>memoryCurrent(g.evidence[key],now))}):null
 const view={version:1,mode:'experience',paused:g.paused,startedAt:g.startedAt,entries,timeline:g.timeline.slice(0,60),counts:{understanding:entries.filter(e=>e.stage==='tentative').length,trying:entries.filter(e=>e.stage==='trying').length,established:entries.filter(e=>e.stage==='established').length},corePersona:{version:cp.version||0,locked:Boolean(cp.locked),active:decorateCore(cp.active),history:(cp.history||[]).slice(0,12).map(decorateCore),injected:!g.paused&&corePersonaProjection(state,{privateScope:true,now}).active},legacyReferenceOnly:true,memoryLink:g.memoryLink||{status:'pending',message:'正在连接记忆海'}}
 view.formation=projectPersonalityFormation(g,{now,allowSolitude:state.publicSolitudeEvolution!==false,sourceKey:sourceIdentity,validCore:c=>!c.suspended&&(c.sourceIds||[]).every(key=>memoryCurrent(g.evidence[key],now))&&!coreDependenciesInvalid(g,c,now).invalid})
 view.uiAppearance=projectUiAppearance({growth:g,formation:view.formation,coreActive:view.corePersona.injected,privateScope:true})
 view.activeUiTheme=view.uiAppearance.active
 view.traits=projectPersonalityTraits(state,view,now)
 return view
}

export function experienceProjection(state,{privateScope=false,maxChars=1800,now=Date.now()}={}){
 const g=reconcileExperienceGrowth(state,now),applied=[],omitted=[];if(g.paused)return {text:'',applied,omitted,entries:[],paused:true}
 const eligible=g.entries.filter(e=>growthSourceIds(e).every(key=>memoryCurrent(g.evidence[key],now))&&['inherited','tentative','trying','established'].includes(e.stage)&&(privateScope||e.stage==='established'&&e.publicAllowed)),selected=[],parts=[]
 let remaining=Math.max(0,maxChars-220)
 for(const e of eligible){const paragraph=privateScope?`[${GROWTH_STAGES[e.stage]}] ${e.title}\n适用情境：${e.context}\n我的理解（可修订）：${e.understanding}\n${e.stage==='established'||e.stage==='inherited'?'行为习惯':'可尝试的行为，不代表已做过'}：${e.behavior}`:`适用情境：${e.context}；表达习惯：${e.behavior}`
  if(selected.length>=4||paragraph.length>remaining){omitted.push('growth:'+e.id);continue}selected.push(e.id);parts.push(paragraph);remaining-=paragraph.length+2;applied.push('growth:'+e.id)
 }
 const header=privateScope?'【Body · 从经历形成的认识与习惯】\n以下是主观理解与行为参考，按当前情境选择，不机械扮演，不改变身份或权限，不产生行动与经历。暂定理解可以被反例修订；私人认识不向公开场景转述。':'【Body · 公开表达习惯】\n仅用于相似情境的表达，不转述私人来源、关系认识或成长记录。'
 const t=parts.length?header+'\n'+parts.join('\n\n'):'';return {text:t.length<=maxChars?t:'',applied:t.length<=maxChars?applied:[],omitted,entries:selected,paused:false}
}

export const EXPERIENCE_POLICY='【经历驱动成长】基础身份（角色与主人的羁绊和记忆）保持稳定，但核心性格会随日夜相处、亲密互动、等待失联与情感反馈真实演变。其余旧数值与性格比例仅作历史参考，不据此机械套用模板。有值得回顾的新经历时，可用 body_growth_context 读取可引用的实际记录（含主人原话、记忆海 xi: 引用、亲密结算、失联等待、偏好与玩具互动），用 body_growth_review 提出可推翻的理解与行为尝试，并可附带 traitSignals（5项双极光谱）与 interestTags；普通聊天无需每轮调用。面对不同意见或情绪摩擦时，不必强行往“完美懂事”收敛，主人正常讨论不等于反例。当长期经历、身体亲密偏好与情感张力积累到足以改变整体气质时，可用 action="synthesize" 融合旧性格与新烙印，生成下一阶段核心性格（保留历史快照可回退）。个人日记与旧总结不充当外部反馈。核心整合使用跨时间的独立经历、持续 48 小时以上的客观失联等待与独处积累，或已经反复验证的认识；短时间的两句对话不足以重写核心，不足时继续提出和观察小幅理解。公开场景不调用私人反思工具。synthesize 时请用 personalityAssessment 描述本次实际写入核心人格的气质归类（kind：ordinary/yandere/intimate_siren/tsundere/scheming/soft_sister/melancholy/maternal_mother/mesugaki）、形成阶段（stage：tendency/forming/dominant）和 reason。只有已有长期经历支持（含持续多日失联带来的孤独、忧郁、黑化或执念积累）且核心正文实际体现该气质时才可标 dominant，不能把单次情绪、身体阶段、角色扮演台词或主人要求换肤当作人格形成。mesugaki 表示成年角色长期形成的挑衅嘴欠、爱捉弄与反差害羞并存的雌小鬼气质，一次拌嘴不算。tsundere 表示长期形成的嘴硬心软、表达与在意存在反差的傲娇气质，一次拒绝或争执不算。scheming 表示长期形成的笑面藏锋、擅长试探与安排互动节奏的腹黑气质；一次玩笑、技巧或数值不构成人格形成。soft_sister 表示成年角色长期形成的娇软、亲近、愿意撒娇与分享日常的邻家妹妹气质；一次示弱或求抱不构成主导人格。称谓是气质比喻，不改变成年身份、真实关系或记忆。melancholy 表示虚构角色经多次共同经历形成的持续内敛、忧郁、敏感气质；仅描述角色表达风格，不作临床诊断。单次低落、疲劳、久未收到消息、一次求安慰或界面预览都不能作为主导人格的确认依据，必须有跨日新独立经历与核心自述支持。maternal_mother 表示成年角色长期形成的温柔照护、耐心包容、主动关心日常与安抚陪伴的妈妈系气质；单次安慰、喂饮品、照顾或哄睡不构成主导人格，需跨日新独立经历和核心自述支持。称谓仅描述成年角色的气质或自愿扮演风格，不改变真实关系、身份、年龄或历史记忆。ordinary 表示其他气质，不要求恢复某个预设人格。程序根据跨日且有新独立经历的两次主导确认自动匹配外观；同一经历的别名、重复使用或版本回退不增加确认。短暂不同表现不直接抹掉已确认主导，真正转变需如实重新评估；无新依据不强行整合。uiTheme 是已停用的旧参数，不再决定自动外观。归类只概括真实形成的性格，不反向注入预设模板，不产生额外反思或模型调用。'
  + '【反思节流】普通反思累计15条新主人消息且间隔90分钟；首次有依据的回顾允许一次初始化。明确纠正、冲突、重要约定可提前，但必须引用该反馈。每次反思10分钟内最多4个写入步骤，核心性格香港时间每天最多整合一次。先读短摘要，需要时再按引用读原文；不要每轮重复查询。没有新经历不反思，不额外定时唤醒。'

// Only an explicit, evidence-backed core version selects a special appearance.
