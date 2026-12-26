/** Read-only classification of evidenced core versions; never writes personality or invents confirmations. */
export const PERSONALITY_KINDS=Object.freeze(['ordinary','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'])
export const KIND_LABELS=Object.freeze({ordinary:'其他／普通气质',yandere:'病娇气质',intimate_siren:'主动亲密魅惑气质',tsundere:'傲娇气质',scheming:'腹黑气质',soft_sister:'娇软邻家妹妹气质',melancholy:'阴雨低落气质',maternal_mother:'妈妈系温柔照护气质',mesugaki:'雌小鬼挑衅反差气质'})
const STAGES=['tendency','forming','dominant'],day=at=>new Date(at).toLocaleDateString('en-CA',{timeZone:'Asia/Hong_Kong'})
export function normalizePersonalityAssessment(input){
 if(input===undefined)return null
 if(!input||typeof input!=='object'||Array.isArray(input)||!PERSONALITY_KINDS.includes(input.kind)||!STAGES.includes(input.stage)||typeof input.reason!=='string'||!input.reason.trim())throw Error('GROWTH_ASSESSMENT_INVALID：需填写气质类别、形成阶段与依据解释')
 return {kind:input.kind,stage:input.stage,reason:input.reason.trim().slice(0,600)}
}
export function projectPersonalityFormation(g,{now=Date.now(),allowSolitude=true,validCore=()=>false,sourceKey=e=>e.id}={}){
 const active=g?.corePersona?.active
 const empty={version:1,kind:null,kindLabel:'尚未归类',stage:'unassessed',stageLabel:'尚未确认',confirmations:0,required:2,firstObservedAt:null,firstConfirmedAt:null,lastConfirmedAt:null,stableKind:'ordinary',automaticTheme:'default',stableSince:null,reason:'当前核心人格尚无形成评估；不会从旧数值或旧主题补算。',confirmationsDetail:[],observations:[],sources:[],memoryRefs:[]}
 if(!active)return {...empty,reason:'尚未形成有效的核心人格阶段。'}
 const floor=Number(g.corePersona.formationFloor)||0
 const versions=[...new Map([...(Array.isArray(active.formationBasis)?active.formationBasis:[]),...(g.corePersona.history||[]),active].filter(c=>c&&c.version>floor&&c.version<=active.version).map(c=>[c.version,c])).values()].sort((a,b)=>Date.parse(a.createdAt)-Date.parse(b.createdAt)||a.version-b.version)
 let kind=null,confirmation=[],stableProof=[],stableKind='ordinary',stableSince=null,firstObservedAt=null,latest=null,reason=empty.reason
 const seen=new Map((Array.isArray(active.formationUsedSources)?active.formationUsedSources:[]).filter(x=>x&&typeof x.key==='string'&&Number.isInteger(x.version)&&x.version<=active.version).map(x=>[x.key,x.version])),observations=[],allSources=new Map()
 for(const cp of versions){
  if(cp.suspended||!Number.isFinite(Date.parse(cp.createdAt))||Date.parse(cp.createdAt)>now||!validCore(cp))continue
  let a;try{a=normalizePersonalityAssessment(cp.personalityAssessment)}catch{continue}if(!a)continue
  const ids=[...new Set([...(cp.sourceIds||[]),...Object.values(cp.sourceEntryRefs||{}).flat()])]
  const sources=ids.map(id=>g.evidence?.[id]).filter(e=>e&&!e.revoked&&e.role==='owner'&&e.scope==='owner'&&(['memory','qq-message','host-message','local-experience','external-memory','activity','body-intimacy','body-gift','body-toy',...(allowSolitude?['body-selfplay']:[])].includes(e.kind)||(allowSolitude&&e.kind==='body-penalty'&&Number(e.waitHours||0)>=48))&&Number.isFinite(Date.parse(e.at))&&Date.parse(e.at)<=Date.parse(cp.createdAt)).filter((e,i,all)=>all.findIndex(x=>sourceKey(x)===sourceKey(e))===i)
  const obs={version:cp.version,at:cp.createdAt,kind:a.kind,stage:a.stage,reason:a.reason,counted:false,sourceIds:sources.map(e=>e.id)}
  if(kind!==a.kind){kind=a.kind;confirmation=[];firstObservedAt=cp.createdAt}
  latest=a
  const novel=sources.filter(e=>!seen.has(sourceKey(e))||seen.get(sourceKey(e))===cp.version)
  const hasProlongedAbsence=allowSolitude&&sources.some(e=>e.kind==='body-penalty'&&Number(e.waitHours||0)>=48)
  if(a.stage!=='dominant')reason='仍在观察这种气质是否成为核心人格的稳定主导。'
  else if(sources.length<2&&!hasProlongedAbsence)reason='需要至少两条可核验且互不重复的实际经历，或连续48小时以上的客观失联记录。'
  else if(confirmation.some(c=>day(c.at)===day(cp.createdAt))||(confirmation.length&&Date.parse(cp.createdAt)-Date.parse(confirmation.at(-1).at)<86400000))reason='确认须在不同香港日期，且间隔至少24小时。'
  else if(!novel.length)reason='本次沿用已计数的经历，等待新的独立经历后再确认。'
  else{
   obs.counted=true;obs.newSourceIds=novel.map(e=>e.id);sources.forEach(e=>{const key=sourceKey(e);if(!seen.has(key))seen.set(key,cp.version)});confirmation.push(obs)
   reason=confirmation.length<2?'首次确认已记录，等待另一日期带新经历的主导气质确认。':'已通过不同日期、不同经历的主导气质确认。'
   if(confirmation.length>=2){if(stableKind!==kind||!stableSince)stableSince=cp.createdAt;stableKind=kind;stableProof=confirmation.slice(-2)}
  }
  observations.push(obs);for(const s of sources)allSources.set(s.id,s)
 }
 if(!latest)return empty
 const confirmed=confirmation.length>=2&&latest.stage==='dominant'
 const stage=confirmed?'established':confirmation.length?'forming':latest.stage==='dominant'?'forming':latest.stage
 const basisCores=[...new Set([...stableProof,...confirmation.slice(-2)].map(c=>c.version))].map(v=>{const cp=versions.find(c=>c.version===v);return Object.fromEntries(['version','createdAt','personalityAssessment','sourceIds','sourceEntryIds','sourceEntryVersions','sourceEntryRefs'].map(k=>[k,cp[k]]))})
 if(!active.personalityAssessment)reason='当前版本未提交新的气质归类，沿用已有确认，不增加形成进度。'
 return {...empty,kind,kindLabel:KIND_LABELS[kind],stage,stageLabel:stage==='established'?'已稳定成为主导气质':stage==='forming'?'正在形成':'出现倾向',confirmations:Math.min(2,confirmation.length),firstObservedAt,firstConfirmedAt:confirmation[0]?.at||null,lastConfirmedAt:confirmation.at(-1)?.at||null,stableKind,stableSince,automaticTheme:stableKind==='ordinary'?'default':stableKind,reason,confirmationsDetail:confirmation,observations,sources:[...allSources.values()],memoryRefs:[...allSources.values()].filter(e=>e.kind==='memory').map(e=>e.ref||e.id),basisCores,usedSources:[...seen].map(([key,version])=>({key,version}))}
}
