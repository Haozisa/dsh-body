import {advancePersonalityBlend} from './engine.js'
import {distance,rememberReturn} from './relationship.js'
import {isSleeping} from './temporal.js'

// No replay of economic, physical, memory or outreach events.
export function syncRelationship(s,now,history,live){
  if(s.publicFeatures?.growth===false||s.publicFeatures?.body===false||s.personality?.locked||s.selfGrowth?.paused)return s
  const prev=Date.parse(s.lastOwnerContactAt)||0
  const at=Math.max(prev,history||0)
  if(at>prev&&at<=now&&at!==live?.at)s.lastOwnerContactAt=new Date(at).toISOString()
  if(!s.relationshipClock?.reviewed&&at>0&&at<=now&&!isSleeping(s,now)){
    const from=Date.parse(s.updatedAt)||now
    const end=Math.min(now,from)
    if(distance(s,end)>0&&!(live?.at>at)){
      const sim={...s,personality:structuredClone(s.personality)}
      // Four days is more than the relaxation period; never replay another
      // copy of the elapsed time that advance() will process on this tick.
      for(let t=Math.max(at+48*3600000,end-96*3600000);t<end;){
        const until=Math.min(t+3600000,end)
        sim.personality=advancePersonalityBlend(sim,(until-t)/3600000,until)
        t=until
      }
      for(const key of ['soft_dependent','tsundere','gentle_scheming','estranged_thorn','frank_desire']){
        const before=s.personality.traitWeights[key]||0,after=sim.personality.traitWeights[key]
        if(Number.isFinite(after))s.personality.traitWeights[key]=key==='soft_dependent'?after:key==='frank_desire'?Math.min(before,after):Math.max(before,after)
      }
      s.relationshipClock={...s.relationshipClock,compensatedAt:now}
    }
    s.relationshipClock={...s.relationshipClock,reviewed:true}
  }
  if(live?.at>Math.max(prev,Date.parse(s.lastOwnerContactAt)||0)&&live.at<=now){
    const previous=Date.parse(s.lastOwnerContactAt)||0
    if(!isSleeping(s,now)&&!isSleeping(s,live.at))rememberReturn(s,previous,live.at,live.repair)
    s.lastOwnerContactAt=new Date(live.at).toISOString()
  }
  return s
}
