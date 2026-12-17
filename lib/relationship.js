import {classifyOwnerResponse} from './owner-response.js'
import {effectiveWaitingHours,penaltySuppressed} from './penalty-clock.js'
const H=3600000
const stamp=x=>typeof x==='number'?x:Date.parse(x||'')
const day=t=>new Date(t+8*H).toISOString().slice(0,10)
const styles={
  tsundere:['tsundere','想念里带一点嘴硬，不急着把委屈说完'],
  scheming:['gentle_scheming','先观察对方的回应，再决定要不要说出期待'],
  estranged:['estranged_thorn','更看重自己的节奏和边界，给彼此留些空间'],
  natural_sweet:['soft_dependent','想念之余也会安排自己的生活，可以坦诚说出感受'],
}
function style(s){
  const p=s.personality||{},a=p.axes||{}
  if(p.archetype && p.archetype!=='natural_sweet' && Object.hasOwn(styles,p.archetype))return styles[p.archetype]
  if(a.resentment>=30)return styles.estranged
  if(a.tsundere>=28)return styles.tsundere
  if(a.scheming>=26)return styles.scheming
  return styles.natural_sweet
}
const enabled=s=>s.publicFeatures?.growth!==false&&s.publicFeatures?.body!==false&&!s.personality?.locked&&!s.selfGrowth?.paused
export function distance(s,now){
  const t=stamp(s.lastOwnerContactAt)
  if(!enabled(s)||!(t>0)||now-t<=48*H||penaltySuppressed(s,now))return 0
  return Math.max(0,Math.min(1,(effectiveWaitingHours(s,Math.max(t,now-30*24*H),now)-36)/96))
}
export function expressionTargets(s,now,targets){
  const w=distance(s,now)
  if(!w)return targets
  const [id]=style(s)
  return view=>{
    const base=targets(view)
    base.frank_desire*=1-.35*w
    base.soft_dependent*=1-.45*w
    if(id==='soft_dependent')base.soft_dependent=Math.max(base.soft_dependent,16*w)
    else base[id]=Math.max(base[id],32*w)
    return base
  }
}
export function relationshipText(s,now){
  if(!enabled(s)||penaltySuppressed(s,now))return ''
  const w=distance(s,now),r=s.relationshipClock
  if(w)return '【相处近况】距最近记录的私聊约'+Math.floor((now-stamp(s.lastOwnerContactAt))/(24*H))+'天。'+(w<.35?'有些惦记':style(s)[1])+'。记录可能不完整，不推断动机、不催促，当前消息优先。'
  if(r?.returnedAt<=now&&now-r.returnedAt<24*H)
    return '【重新联系】较长间隔后已有新消息，不再当作仍未回复。'+style(s)[1]+'；'+(r.reassured?'已收到安慰或解释，可以逐渐放松。':'依真实互动逐渐恢复，不预设对方态度。')
  return ''
}
export function rememberReturn(s,previous,at,repair){
  if(!enabled(s)||!previous||at<=previous)return
  if(distance({...s,lastOwnerContactAt:new Date(previous).toISOString()},at)>0)
    s.relationshipClock={...s.relationshipClock,returnedAt:at,reassured:repair}
  else if(repair&&at-s.relationshipClock?.returnedAt<24*H)s.relationshipClock.reassured=true
}
export function ownerEvent(event,now){
  const m=event?.data,at=stamp(event?.time)
  if(event?.type!=='user/message'||m?.source?.kind!=='user'||typeof m.id!=='string'||!m.id||!(at>0&&at<=now))return
  if(!Array.isArray(m.content))return
  const text=m.content.filter(b=>b?.type==='text'&&typeof b.text==='string').map(b=>b.text).join(' ').trim()
  if(!text||/^【房间唤醒】/.test(text)||/^(xi-room-|body-room-)/.test(m.source.rpcId||''))return
  return {at,repair:['comfort','explanation'].includes(classifyOwnerResponse(text).kind)}
}
export function latestContact(records,now,allowed){
  let at=0
  for(const r of records){
    if(r.role!=='owner'||r.scope!=='owner'||r.revoked||r.retracted||r.external||!allowed(r)||!['native-private','bridge-private'].includes(r.source)||/^【房间唤醒】/.test(r.text))continue
    const t=stamp(r.at)
    if(t>at&&t<=now)at=t
  }
  return at
}
export function sceneBoundary(room,now){
  const last=(room.runs||[]).reduce((t,r)=>{
    const at=stamp(r.finishedAt)
    return r.kind==='activity'&&r.status==='completed'&&at>t&&at<=now?at:t
  },0)
  if(!last||now-last<2*H&&(day(now)===day(last)||now-last<H/2))return ''
  return '【新时段】香港时间 '+day(now)+' '+new Date(now+8*H).toISOString().slice(11,16)+'，距上次完成活动约'+Math.floor((now-last)/60000)+'分钟。上次动作与地点仅属历史，空白时段不补造。以当前状态和新证据为准，保留未完成约定。'
}
