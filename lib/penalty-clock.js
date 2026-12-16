import {isSleeping} from './temporal.js'
const HOUR=3600000,DAY=24*HOUR
const timestamp=value=>typeof value==='number'?value:Date.parse(value||'')
export function contactPolicySnapshot(shared){
 return structuredClone({scene:shared.scene,contactHold:shared.contactHold||null,invitationDeclinedUntil:shared.invitationDeclinedUntil||0,penaltyPauses:shared.penaltyPauses||[]})
}
export function penaltyPause(state,now){
 const policy=state.contactPolicy
 if(policy){
  if(policy.contactHold)return true
  if(now<Number(policy.invitationDeclinedUntil||0))return true
  return false
 }
 // 兼容旧 state：busy 是历史「忙碌豁免」，只抑制情绪惩罚升级，不是联系门控；
 // 新版本不再写入 busy，真实路径由上面的 contactPolicy 决定。
 return ['busy','stop','reject'].includes(state.waiting?.kind)
}
export function effectiveWaitingHours(state,from,to){
 from=timestamp(from);to=timestamp(to)
 if(!Number.isFinite(from)||!Number.isFinite(to)||to<=from)return 0
 const intervals=[]
 const add=(a,b)=>{a=Math.max(from,timestamp(a));b=Math.min(to,b==null?to:timestamp(b));if(Number.isFinite(a)&&Number.isFinite(b)&&b>a)intervals.push([a,b])}
 const settings=state.settings||{},heat=state.heat||{}
 const start=Number(settings.quietStart??heat.quietFrom??0),end=Number(settings.quietEnd??heat.quietTo??8)
 if(Number.isFinite(start)&&Number.isFinite(end)&&start!==end){
  const first=Math.floor((from+8*HOUR)/DAY)*DAY-8*HOUR-DAY
  for(let midnight=first;midnight<to;midnight+=DAY)add(midnight+start*HOUR,midnight+end*HOUR+(start>end?DAY:0))
 }
 for(const interval of state.sleepIntervals||[])add(interval.from,interval.until)
 if(state.rest?.sleeping)add(state.rest.since||from,null)
 const policy=state.contactPolicy||{}
 for(const pause of policy.penaltyPauses||[])add(pause.at,pause.until)
 if(policy.contactHold)add(policy.contactHold.at,null)
 if(policy.invitationDeclinedUntil)add(state.lastOwnerContactAt,policy.invitationDeclinedUntil)
 intervals.sort((a,b)=>a[0]-b[0])
 let excluded=0,left=0,right=0
 for(const [a,b] of intervals){if(a>right){excluded+=right-left;left=a;right=b}else right=Math.max(right,b)}
 excluded+=right-left
 return Math.max(0,(to-from-excluded)/HOUR)
}
export function penaltySuppressed(state,now){return isSleeping(state,now)||penaltyPause(state,now)}
