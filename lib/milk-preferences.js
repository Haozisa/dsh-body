export const MILK_KINKS=Object.freeze([
  {id:'milking',name:'榨乳',tag:'乳相关互动',desc:'手挤或使用挤奶器的已确认经历；体验次数不代表喜欢'},
  {id:'breastfeeding',name:'喂奶',tag:'乳相关互动',desc:'喂奶或吸乳的已确认经历；自主体验与双人互动分别保留来源'},
])
export function milkKinkForAction(action){return ['hand','express'].includes(action)?'milking':['feeding','suction'].includes(action)?'breastfeeding':null}
export function recordMilkExperience(state,release,{eventId,source='confirmed',now=Date.now()}={}){
 const id=milkKinkForAction(release?.action)
 if(!id||!(Number(release.releasedMl)>0))return []
 state.kinkFamiliarity={...(state.kinkFamiliarity||{})};state.kinkPreferences={...(state.kinkPreferences||{})};state.preferenceEvidence={...(state.preferenceEvidence||{})}
 const key='kink:'+id,old=state.preferenceEvidence[key]||{},experiences=Array.isArray(old.experiences)?old.experiences:[]
 if(eventId&&experiences.some(x=>x.eventId===eventId))return [id]
 state.kinkFamiliarity[id]=Number(state.kinkFamiliarity[id]||0)+1
 const nextCount=state.kinkFamiliarity[id],cur=state.kinkPreferences[id]||'untested',locked=Boolean(old.lockedByChoice||old.source==='owner-review'||old.source==='xi-self-report')
 if(cur!=='dislike'&&!locked){
  const interactive=source==='explicit-tool'||release?.action==='feeding'||release?.action==='suction'
  if(interactive){
   if(nextCount>=8&&['shy_like','possible_like','neutral','experienced_unknown','untested'].includes(cur))state.kinkPreferences[id]='fond'
   else if(nextCount>=3&&['possible_like','neutral','experienced_unknown','untested'].includes(cur))state.kinkPreferences[id]='shy_like'
   else if(cur==='untested')state.kinkPreferences[id]='experienced_unknown'
  }else{
   if(nextCount>=3&&['experienced_unknown','untested'].includes(cur))state.kinkPreferences[id]='neutral'
   else if(cur==='untested')state.kinkPreferences[id]='experienced_unknown'
  }
 }
 state.preferenceEvidence[key]={...old,experiences:[...experiences,{eventId:eventId||null,at:new Date(now).toISOString(),source,action:release.action,releasedMl:release.releasedMl}].slice(-30)}
 return [id]
}
const METHOD_LABELS={spray:'刺激释放',hand:'手挤',express:'挤奶器排乳',feeding:'喂奶/吸乳',suction:'吸乳',mammary:'胸部互动'}
export function milkReleaseSummary(release){return release?`${METHOD_LABELS[release.action]||release.action}，释放 ${Number(release.releasedMl||0).toFixed(1)} ml，剩余 ${Number(release.afterMl||0).toFixed(1)} ml`:''}
export function milkPreferenceSummary(state){
 const labels={untested:'未体验',experienced_unknown:'已体验，态度待确认',possible_like:'可能喜欢，待确认',neutral:'一般适应',shy_like:'喜欢但害羞',fond:'偏爱',dislike:'不太习惯'}
 return MILK_KINKS.map(k=>`${k.name}：${Number(state.kinkFamiliarity?.[k.id]||0)}次，${labels[state.kinkPreferences?.[k.id]||'untested']||'态度待确认'}`).join('；')+'。经历或乳量不等于喜欢，以明确偏好和当前意愿为准。'
}
