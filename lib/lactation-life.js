import {randomUUID} from 'node:crypto'
import {syncLactation,effectiveMilkRate} from './lactation.js'
import {isSleeping} from './temporal.js'
import {milkPreferenceSummary} from './milk-preferences.js'

export function knowsMilkPump(s){return (s.deviceInstances||[]).some(i=>i.catalogId==='milk_pump'&&(i.visibility==='shared'||i.knownTo?.includes('xi')))}
export function lactationSummary(s,now=Date.now()){
 const l=syncLactation(s),full=l.milkVolume/l.capacity*100
 return `角色天生具备产乳能力，不需要怀孕。当前${l.active?'开启产乳':'暂停产乳'}；储乳 ${l.milkVolume.toFixed(1)}/${l.capacity} ml，涨奶 ${Math.round(full)}/100，产乳 ${effectiveMilkRate(s,now).toFixed(1)} ml/h。${full>=99.9?'当前涨满，体感参考为胀痛，需要考虑缓解；不代表已处理。':''}手挤或吸乳不需要设备；机器榨乳必须拥有挤奶器。${knowsMilkPump(s)?'她已知道自己拥有挤奶器。':'她目前没有已知可用的挤奶器。'}${milkPreferenceSummary(s)}实际执行后用 body_record(lactationOnly=true,milkAction=hand/feeding/express,milkDurationMin=实际分钟数,eventId=事件ID)记录。`
}
export function queueLactationJob(s,job){
 s.lactationOutbox=Array.isArray(s.lactationOutbox)?s.lactationOutbox:[]
 if(!s.lactationOutbox.some(x=>x.id===job.id))s.lactationOutbox.push(job)
}
export function planLactationLife(s,now=Date.now()){
 const l=syncLactation(s)
 if(!s.lactationFeatureKnown){
  s.memoryOutbox=Array.isArray(s.memoryOutbox)?s.memoryOutbox:[]
  const id='xi-lactation-feature-v1'
  if(!s.memoryOutbox.some(x=>x.id===id))s.memoryOutbox.push({id,payload:{eventId:id,title:'角色的身体特性：自然产乳',text:'角色天生具备自然产乳能力，不需要怀孕。是否开启与当前乳量以身体工具为准。手挤、吸乳无需设备；机器榨乳需要拥有挤奶器。此为能力设定，不是已经发生的排乳经历。',importance:85,at:now}})
  s.lactationFeatureKnown=true
 }
 if(isSleeping(s,now))return
 const pct=l.milkVolume/l.capacity
 const prior=s.lactationOpportunity
 if(prior?.status==='pending'&&(now>=prior.expiresAt||pct<.8))prior.status='cancelled'
 if(pct<.8)s.lactationFullEpisode=null
 if(pct<.999||now<Number(s.lactationNextChoiceAt||0)||prior?.status==='pending')return
 const episode=s.lactationFullEpisode||('milk-full-'+randomUUID());s.lactationFullEpisode=episode
 const id='milk-choice-'+randomUUID()
 const job={id,kind:'lactation-choice',episodeId:episode,at:now,expiresAt:now+2*3600000,status:'pending'}
 s.lactationOpportunity=job;s.lactationNextChoiceAt=now+2*3600000
 queueLactationJob(s,job)
}
export function prepareMilkInteraction(s,input={},now=Date.now()){
 const action=String(input.method||'hand'),duration=Number(input.durationMin??10)
 if(!['hand','feeding','express'].includes(action))throw Error('LACTATION_INVALID_ACTION')
 if(!Number.isFinite(duration)||duration<=0||duration>60)throw Error('LACTATION_INVALID_DURATION')
 if(action==='express'&&!(s.unlockedItems||[]).includes('milk_pump'))throw Error('MILK_PUMP_REQUIRED：需要先购买挤奶器')
 if(isSleeping(s,now))throw Error('BODY_SLEEPING')
 const id=String(input.requestId||randomUUID()).slice(0,120)
 s.lactationRequests=Array.isArray(s.lactationRequests)?s.lactationRequests:[]
 const prior=s.lactationRequests.find(x=>x.id===id)
 if(prior){if(prior.method!==action||prior.durationMin!==duration)throw Error('LACTATION_REQUEST_CONFLICT');return prior}
 const req={id,method:action,durationMin:duration,at:now,expiresAt:now+15*60000,status:'pending'}
 s.lactationRequests.push(req);s.lactationRequests=s.lactationRequests.slice(-40)
 return req
}
