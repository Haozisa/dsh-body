// Fictional game simulation. Storage and release are independent of desire.
const HOUR = 3600000, DAY = 24 * HOUR
export const LACTATION_RULES = Object.freeze({baseRate:6,maxRate:12,capacity:120,dailyGrowth:.25,idleHours:72,decayPerDay:.2,minDailyRelease:10})
export const MILK_RELEASE_RATES = Object.freeze({mammary:1,hand:1,express:2,feeding:1.5,suction:1.5}) // ml/min before sensitivity
export function effectiveMilkRate(state,at=Date.now()){
 const l=state.body?.lactation||{},e=state.activeEffects||{}
 const boost=Math.max(Date.parse(e.milkTonicUntil||'')>at?1.5:1,Date.parse(e.milkTeaUntil||'')>at?1.25:1)
 return l.active?Math.min(18,Number(l.productionRate||6)*boost):0
}
const num=(x,d=0)=>Number.isFinite(Number(x))?Number(x):d
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
const precise=x=>Math.round(x*1e10)/1e10
const day=t=>new Date(t+8*HOUR).toISOString().slice(0,10)

export function syncLactation(state) {
  state.body ||= {}; state.body.breasts ||= {sensitivity:20}
  const old=state.body.lactation||{}, modern=old.schemaVersion===1
  const capacity=clamp(num(old.capacity,120),1,10000)
  state.body.lactation={...old,schemaVersion:1,active:old.active===true,capacity,
    milkVolume:clamp(num(old.milkVolume),0,capacity),
    productionRate:modern?clamp(num(old.productionRate,6),6,12):6,
    totalReleasedMl:Math.max(0,num(old.totalReleasedMl)),
    growth:old.growth&&typeof old.growth==='object'?{...old.growth}:{},
    discomfort:Math.max(0,(clamp(num(old.milkVolume),0,capacity)/capacity*100-80)*2),
  }
  // Fullness has no independent excitation/gear component.
  state.body.breasts.fullness=state.body.lactation.milkVolume/capacity*100
  return state.body.lactation
}

export function advanceLactation(state,from,to) {
  const l=syncLactation(state)
  if(!(to>from))return l
  const last=Date.parse(l.lastEffectiveReleaseAt||'')
  if(Number.isFinite(last)){
    const decayFrom=Math.max(from,last+LACTATION_RULES.idleHours*HOUR)
    if(to>decayFrom)l.productionRate=precise(Math.max(6,l.productionRate-(to-decayFrom)/DAY*.2))
  }
  if(l.active){
    const boundaries=[from,to,...['milkTonicUntil','milkTeaUntil'].map(k=>Date.parse(state.activeEffects?.[k]||'')).filter(t=>t>from&&t<to)].sort((a,b)=>a-b)
    for(let i=1;i<boundaries.length;i++)l.milkVolume=precise(Math.min(l.capacity,l.milkVolume+effectiveMilkRate(state,boundaries[i-1])*(boundaries[i]-boundaries[i-1])/HOUR))
  }
  syncLactation(state)
  return state.body.lactation
}

export function releaseMilk(state,{action='express',durationMin=10}={},now=Date.now()) {
  if(!Object.hasOwn(MILK_RELEASE_RATES,action))throw Error('LACTATION_INVALID_ACTION')
  if(action==='express'&&!(state.unlockedItems||[]).includes('milk_pump'))throw Error('MILK_PUMP_REQUIRED：机器榨乳需要拥有挤奶器，未拥有时可手挤或吸乳')
  const duration=Number(durationMin)
  if(!Number.isFinite(duration)||duration<=0||duration>300)throw Error('LACTATION_INVALID_DURATION')
  const l=syncLactation(state), before=l.milkVolume
  const sensitivity=clamp(num(state.body.breasts.sensitivity,20),0,100)
  const factor=.5+sensitivity/100
  const releasedMl=precise(Math.min(before,MILK_RELEASE_RATES[action]*factor*duration))
  accountMilkRelease(state,l,before,releasedMl,now)
  return {action,durationMin:duration,sensitivity,sensitivityFactor:factor,releasedMl,beforeMl:before,afterMl:state.body.lactation.milkVolume,productionRate:state.body.lactation.productionRate}
}

function accountMilkRelease(state,l,before,releasedMl,now){
  l.milkVolume=precise(before-releasedMl)
  l.totalReleasedMl=precise(l.totalReleasedMl+releasedMl)
  if(releasedMl>0){
    l.lastReleaseAt=new Date(now).toISOString()
    const today=day(now), g=l.growth
    if(g.day!==today){g.day=today;g.releasedMl=0}
    g.releasedMl=precise(num(g.releasedMl)+releasedMl)
    if(g.releasedMl>=LACTATION_RULES.minDailyRelease){
      // First qualifying day establishes evidence; later days can grow once each.
      if(g.lastEligibleDay && g.lastEligibleDay!==today)l.productionRate=precise(Math.min(12,l.productionRate+.25))
      g.lastEligibleDay=today
      l.lastEffectiveReleaseAt=new Date(now).toISOString()
    }
  }
  syncLactation(state)
}
export function releaseMilkVolume(state,{volumeMl,action='spray'}={},now=Date.now()){
 const volume=Number(volumeMl);if(!Number.isFinite(volume)||volume<0)throw Error('LACTATION_INVALID_VOLUME');const l=syncLactation(state),before=l.milkVolume,releasedMl=precise(Math.min(before,volume));accountMilkRelease(state,l,before,releasedMl,now);return {action,durationMin:0,releasedMl,beforeMl:before,afterMl:l.milkVolume,productionRate:l.productionRate}
}
