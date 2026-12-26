import {available,preference,livedExperience} from './life-choice.mjs'

const hobbies=new Set(['draw','game','watch_video'])
const week=7*86400000

// No diary text or owner statements go into the preference stream.
export function roomChoice(room,now,grow,interests=[],body={}){
  const diaries=new Map(room.diaries.map(d=>[d.runId,d]))
  const observations=new Map(), reviewed=new Set(), votes=new Map()
  let pending=null
  for(const r of room.runs){
    const at=Date.parse(r.finishedAt)
    if(r.status!=='completed'||r.kind!=='activity'||!Number.isFinite(at)||at>now)continue
    const d=diaries.get(r.id)
    const valid=d&&!d.historical&&!d.retracted&&d.mode==='character-diary'
    const acted=!body.eventCorrections?.[r.activityReceipt]&&hobbies.has(r.activity)&&r.activityReceipt==='local-life:room-'+r.id
    const returnFrom=pending&&pending.until>=at&&pending.activity===r.activity?pending.source:null
    if(pending && acted && pending.activity===r.activity)pending=null
    if(r.revisit==='drop')pending=null
    if(r.revisit==='again'&&acted)pending=valid?{activity:r.activity,source:r.id,state:'open',after:at,until:at+week}:null
    if(!valid||!grow)continue
    const vote=r.appraisal, prior=observations.get(vote?.source)
    if(prior&&!reviewed.has(prior.id)&&[1,0,-1].includes(vote.sign)){
      prior.sign=vote.sign
      prior.reflectionId=r.id
      if(vote.summary)prior.reflection=vote.summary
      reviewed.add(prior.id)
      if(!votes.has(prior.activity))votes.set(prior.activity,[])
      votes.get(prior.activity).push({...prior,sign:vote.sign})
    }
    if(acted&&!d.sourceIds.length&&r.independent)observations.set(r.id,{id:r.id,day:r.date,at,activity:r.activity,topic:r.activity,
      receipt:r.activityReceipt,voluntary:true,returnFrom,reminded:r.reminded??true,event:d.text,feeling:r.choiceMood})
  }
  const open=available(pending?[pending]:[],now)[0]
  const review=[...observations.values()].findLast(s=>!reviewed.has(s.id)&&now-s.at<=week)
  const tendencies=[]
  for(const [activity,samples] of votes){
    const t=preference(samples)
    if(t.active)tendencies.push({activity,sign:t.sign})
  }
  const experience=grow?livedExperience([...observations.values()],now,interests):undefined
  const target=review&&livedExperience([review],now).episodes[0]
  return {revisit:open?.activity,review:review&&{id:review.id,day:review.day,at:review.at,activity:review.activity,
    event:target?.event,feeling:target?.feeling},tendencies,...(grow?{experience}:{})}
}

export function recordChoice(done,decision,offered,current,grow,ownerFresh){
  if(decision.revisit==='drop'&&offered.revisit&&current.revisit===offered.revisit)done.revisit='drop'
  if(decision.revisit==='again'&&hobbies.has(done.activity)&&done.activityReceipt==='local-life:room-'+done.id)done.revisit='again'
  if(!grow)return
  done.independent=!ownerFresh&&!decision.sourceIds.length&&decision.initiative==='self'
  if(done.independent){
    done.choiceMood=decision.mood.slice(0,96)
    done.reminded=offered.revisit===done.activity||offered.review?.activity===done.activity||
      !!offered.experience?.episodes.some(e=>e.topic===done.activity)
  }
  const v=decision.appraisal
  if(v&&offered.review&&v.source===offered.review.id&&current.review?.id===v.source&&[1,0,-1].includes(v.sign))
    done.appraisal={source:v.source,sign:v.sign,...(v.summary?{summary:v.summary}:{})}
}

// Never interpolate model-provided prose in a chat instruction.
export function choiceText(choice){
  const names={draw:'画画',game:'玩游戏',watch_video:'看视频'}
  const parts=choice.tendencies.map(t=>(t.sign===1?'喜欢':'不太喜欢')+names[t.activity])
  for(const t of choice.experience?.patterns||[]){
    if(!choice.tendencies.some(v=>v.activity===t.topic)&&names[t.topic])
      parts.push('近一个月有'+t.days+'天选择'+names[t.topic]+(t.stage==='mixed'?'，也有过负面评价':t.resumed?'，有一次延续了原来的打算':'')+'，不等于喜欢')
  }
  if(choice.revisit)parts.push('曾想再'+names[choice.revisit])
  return parts.length?'【近期独处偏好】'+parts.join('；')+'。可以改变，不代表正在做、已完成作品或与对方有约。':''
}
