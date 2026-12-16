import {cuntShiftEventSummary} from './cunt-feel.js'
// Game metrics: semen retained in the mouth vs short-term anal usage load.
const number=(v,d=0)=>Number.isFinite(Number(v))?Number(v):d
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
export const ORGAN_METRICS_RULES=Object.freeze({mouthCapacity:100,analLoadPerIntensity:5,analRecoveryPerHour:4})
export function normalizeOrganMetrics(state){
 state.body ||= {};state.body.mouth ||= {};state.body.butt ||= {}
 const mouth=state.body.mouth,butt=state.body.butt
 if(state.organMetricsVersion!==1){
  state.legacyOrganMetrics={...state.legacyOrganMetrics,...(mouth.tiredness!==undefined?{mouthTiredness:mouth.tiredness}:{}),...(butt.cumVolume!==undefined?{buttCumVolume:butt.cumVolume}:{}),migrated:true}
  state.organMetricsVersion=1
 }
 mouth.capacity=clamp(number(mouth.capacity,100),1,1000)
 mouth.cumVolume=clamp(number(mouth.cumVolume),0,mouth.capacity)
 butt.usage=clamp(number(butt.usage),0,100)
 delete mouth.tiredness;delete butt.cumVolume;delete butt.capacity;delete butt.absorbRate
 return state
}
export function recoverAnalUsage(state,hours,{sleeping=false,at=Date.now()}={}){
 normalizeOrganMetrics(state)
 const resting=sleeping||['resting','afterglow'].includes(state.contactPolicy?.scene?.kind)||Date.parse(state.afterglowUntil||'')>at
 if(resting)state.body.butt.usage=Math.round(Math.max(0,state.body.butt.usage-Math.max(0,hours)*4)*1e10)/1e10
}
export function clearMouth(state,{action,volume}={}){
 if(!['swallow','spit','clean'].includes(action))throw Error('MOUTH_CLEAR_INVALID_ACTION')
 if(volume!==undefined&&(!Number.isFinite(Number(volume))||Number(volume)<=0))throw Error('MOUTH_CLEAR_INVALID_VOLUME')
 normalizeOrganMetrics(state)
 const m=state.body.mouth,before=m.cumVolume,removed=Math.min(before,volume===undefined?before:Number(volume))
 m.cumVolume=Math.max(0,before-removed)
 return {action,beforeMl:before,removedMl:removed,afterMl:m.cumVolume}
}
export function organEventSummary(record){
 const parts=[],m=record?.organMetrics,c=record?.oralClear
 if(m?.mouthAddedMl>0)parts.push(`明确口内射精，实际增加含精量${m.mouthAddedMl} ml，口腔剩余${m.mouthAfterMl} ml`)
 if(m?.analUsed)parts.push(`已使用肛门，短期使用程度增加${m.analUsageAdded}，当前${m.analUsageAfter}/100`)
 if(c)parts.push(`${{swallow:'吞下',spit:'吐出',clean:'清理'}[c.action]||c.action}口腔存留${c.removedMl} ml，剩余${c.afterMl} ml`)
 const shift=cuntShiftEventSummary(record)
 if(shift)parts.push(shift)
 return parts.join('；')
}
export function organStatusSummary(state){return `口腔含精量${Number(state.body?.mouth?.cumVolume||0).toFixed(1)} ml；屁股使用程度${Number(state.body?.butt?.usage||0).toFixed(1)}/100。口腔只在明确口内射精时增加，吞下/吐出/清理才减少；屁股使用程度仅肛门性交增加，睡眠或休息时缓慢回落。`}
