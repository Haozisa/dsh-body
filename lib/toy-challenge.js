import {createHash} from 'node:crypto'
import {isWirelessRemoteSupported,getEquipmentItem,REMOTE_MODES} from './toy-catalog.js'
const num=(x,d=0)=>Number.isFinite(Number(x))?Number(x):d
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
export const CHALLENGE_RULES=Object.freeze({edgeMin:80,lockAt:98,releaseAt:100,eggCooldownMs:10000,dailyGrowthLimit:10})
export function ensureToyChallenge(s,now=Date.now()){
 const old=s.toyChallenge&&typeof s.toyChallenge==='object'?s.toyChallenge:{}
 s.toyChallenge={...old,enabled:old.enabled===true,version:1,sessionId:old.sessionId||null,round:Math.max(0,num(old.round)),meter:clamp(num(old.meter),0,100),elapsedMs:Math.max(0,num(old.elapsedMs)),lastAt:num(old.lastAt,now),status:old.status||'idle',participants:Array.isArray(old.participants)?old.participants:[],useSessionIds:Array.isArray(old.useSessionIds)?old.useSessionIds:[],pendingClimax:old.pendingClimax||null}
 return s.toyChallenge
}
export function resetToyChallenge(s,now,reason='cancelled'){
 const q=ensureToyChallenge(s,now)
 if(q.sessionId||q.meter||q.pendingClimax){s.toyChallenge={...q,sessionId:null,meter:0,elapsedMs:0,lastAt:now,status:'cancelled',pendingClimax:null,cancelReason:reason,participants:[],useSessionIds:[]};if(s.edgingStats)s.edgingStats={...s.edgingStats,currentCombo:0}}
 return s.toyChallenge
}
export function activeChallengeDevices(s,at){
 const equipped=new Set(s.equipment||[]),owned=new Set((s.deviceInstances||[]).map(i=>i.instanceId))
 return Object.values(s.deviceRuntime||{}).filter(rt=>rt?.enabled&&rt.level>0&&owned.has(rt.instanceId)&&equipped.has(rt.catalogId)&&isWirelessRemoteSupported(rt.catalogId)&&num(rt.startedAt,at)<=at&&(!rt.stopAt||rt.stopAt>at))
}
export function advanceToyChallenge(s,from,to,{sleeping=false}={}){
 let q=ensureToyChallenge(s,from)
 if(!q.enabled)return q
 if(to<from||to<q.lastAt)return q
 if(sleeping){resetToyChallenge(s,to,'sleep');return q}
 if(q.pendingClimax)return q
 const all=Object.values(s.deviceRuntime||{}),cuts=[Math.max(from,q.lastAt),to]
 for(const rt of all)for(const t of[rt.startedAt,rt.stopAt])if(t>from&&t<to)cuts.push(t)
 for(const k of['aphroOilUntil','edgingLockUntil']){const t=Date.parse(s.activeEffects?.[k]||'');if(t>from&&t<to)cuts.push(t)}
 const bounds=[...new Set(cuts.filter(Number.isFinite))].sort((a,b)=>a-b)
 if(from===to)bounds.push(to)
 for(let i=1;i<bounds.length;i++){
  const a=bounds[i-1],b=bounds[i];if(b<a)continue
  const devices=activeChallengeDevices(s,a)
  if(!devices.length){if(!['completed','cancelled','idle'].includes(q.status))q.status='paused';q.lastAt=b;continue}
  if(!q.sessionId||q.status==='completed'||q.status==='cancelled'){
   const key=devices.map(r=>r.sessionId||r.instanceId+':'+r.startedAt).sort().join('|')
   s.toyChallenge=q={enabled:true,version:1,sessionId:'challenge-'+createHash('sha256').update(key).digest('hex').slice(0,24),round:0,meter:0,elapsedMs:0,lastAt:a,status:'running',startedAt:a,participants:[],useSessionIds:[],pendingClimax:null}
  }
  for(const rt of devices){if(!q.participants.some(x=>x.instanceId===rt.instanceId))q.participants.push({instanceId:rt.instanceId,catalogId:rt.catalogId,name:getEquipmentItem(rt.catalogId)?.name||rt.catalogId});if(rt.sessionId&&!q.useSessionIds.includes(rt.sessionId))q.useSessionIds.push(rt.sessionId)}
  const locked=Date.parse(s.activeEffects?.edgingLockUntil||'')>a,oil=Date.parse(s.activeEffects?.aphroOilUntil||'')>a
  const rate=Math.max(2.4,devices.reduce((v,r)=>v+num(r.level)*(REMOTE_MODES[r.mode]?.rateFactor||1),0)/100*7.6*(devices.length>=2?1.35:1)*(devices.some(r=>r.catalogId==='suction_rose')?1.45:1)*(oil?1.35:1))
  const ceiling=locked?98:100,dt=Math.max(0,b-a),remaining=Math.max(0,ceiling-q.meter),hitAt=a+remaining/rate*1000
  const accounted=locked?dt:Math.min(dt,Math.max(0,hitAt-a))
  q.elapsedMs+=accounted;q.meter=Math.min(ceiling,q.meter+rate*dt/1000);q.lastAt=b;q.status=locked&&q.meter>=98?'locked':'running'
  if(!locked&&q.meter>=100){
   q.status='ready';q.pendingClimax={commandId:'auto-'+q.sessionId+'-'+q.round,at:Math.round(hitAt),sessionId:q.sessionId,round:q.round,devices:devices.map(r=>r.catalogId)}
   for(const rt of devices){rt.stopAt=Math.min(rt.stopAt||Infinity,Math.round(hitAt));rt.endReason='challenge_ready'}
   break
  }
 }
 return q
}
export function challengeView(s,now=Date.now()){
 const q=ensureToyChallenge(s,now),locked=Date.parse(s.activeEffects?.edgingLockUntil||'')>now,active=activeChallengeDevices(s,now)
 return {...q,meter:Math.round(q.meter*100)/100,serverAt:now,locked,running:active.length>0,canEdge:active.length>0&&q.meter>=80&&q.meter<=98&&!q.pendingClimax,canClimax:locked?q.meter>=98&&active.length>0:q.meter>=100&&Boolean(q.pendingClimax),eggCooldownMs:CHALLENGE_RULES.eggCooldownMs}
}
