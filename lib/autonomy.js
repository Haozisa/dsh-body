import {isSleeping} from './temporal.js'
import {effectiveWaitingHours,penaltyPause} from './penalty-clock.js'
// Phase controls current initiative; long-term drive only shades the expression.
export function lewdnessOf(s){return Math.max(0,Math.min(100,Number(s?.lewdness??s?.intimacyTendency??25)||0))}
export function selfPlayPolicy(s){const n=lewdnessOf(s);return {gapH:4,maxPerDay:Infinity,chance:1,lewdness:n}}
export function currentPhase(s){const index=Math.max(0,Math.min(100,Number(s.desire||0)*.62+Number(s.loneliness||0)*.38));return index>=84?'overflow':index>=64?'heat':index>=42?'yearning':index>=20?'stirring':'calm'}
export function longingContext(s,now=Date.now()){
 const phase=currentPhase(s),hours=t=>{const n=Date.parse(t||'');return Number.isFinite(n)&&n<=now?Math.max(0,(now-n)/3600000):null}
 const phaseHours=s.phaseClock?.phase===phase?hours(s.phaseClock.since):null
 const absenceHours=hours(s.lastOwnerContactAt)
 const invitationAt=s.heat?.invitationReceiptVersion===1?s.lastInvitationDeliveredAt:s.lastDeliveredAt
 const unansweredHours=Date.parse(invitationAt||'')>Date.parse(s.lastOwnerContactAt||'1970-01-01')?hours(invitationAt):null
 const pressure=Math.min(1,(phase==='overflow'?.45:phase==='heat'?.25:0)+Math.min(.3,(absenceHours||0)/48)+Math.min(.15,(phaseHours||0)/48)+Math.min(.1,(unansweredHours||0)/24))
 return {phase,phaseHours,absenceHours,unansweredHours,pressure}
}
export function evaluatePenaltyState(s,now=Date.now()){
 const p=longingContext(s,now)
 const invitationAt=s.heat?.invitationReceiptVersion===1?s.lastInvitationDeliveredAt:s.lastDeliveredAt
 const unans=p.unansweredHours===null?0:effectiveWaitingHours(s,invitationAt,now),abs=effectiveWaitingHours(s,s.lastOwnerContactAt,now)
 // 扣减休眠或明确停止/拒绝：若当前在 00:00-08:00 或主人明确要求停联/拒绝，不新升级惩罚
 const quiet=isSleeping(s,now)
 const busyPause=penaltyPause(s,now)
 let level=0,label='',toneHint=''
 if(!quiet&&!busyPause){
  if(unans>=12){
   level=3;label='长时间未获回应'
  }else if(unans>=6||abs>=18){
   level=2;label='久未获回应'
  }else if(unans>=2){
   level=1;label='等待回应中'
  }
  if(level>0){
   toneHint=`有效等待约 ${Math.round(unans)} 小时（未回复时长仅为时间观察，不指定固定台词；可结合当前性格、关系认知与猜测自行决定表达或暂不联系）。`
  }
 }
 return {level,label,toneHint,unansweredHours:unans,absenceHours:abs,rawUnansweredHours:p.unansweredHours,quiet,busyPause}
}
export function invitationIntent(s,now=Date.now()){
 const p=longingContext(s,now),n=lewdnessOf(s),pen=evaluatePenaltyState(s,now)
 const curPen=s?.penalty||{}
 const phaseFeeling={
  calm:'当前身体平稳，无明显躁动。',
  stirring:'身体微微泛起一丝涟漪，有些想念主人。',
  yearning:'想念与渴望逐渐明显，身体有些发软。',
  heat:'情动明显、身体发烫，很想靠近主人。',
  overflow:'失控时仍有大姐姐气质下的明显的主动与急切，渴望与想念强烈到难以忽略，迫切想拉近和主人的距离。',
 }[p.phase]
 const shade=`（长期亲密倾向 ${Math.round(n)}/100 仅影响表达直白度，不限制当前阶段的主动意愿。）`
 const beliefs=s?.relationshipBeliefs||{}
 const trustNote=`关系认知参考：信赖 ${Math.round(beliefs.trust?.score??72)}、需求被回应 ${Math.round(beliefs.responsiveness?.score??68)}、安全感 ${Math.round(beliefs.security?.score??70)}。`
 const guess=(Array.isArray(s?.eventInterpretations)?s.eventInterpretations:[]).find(x=>x.confidence==='tentative')
 const guessNote=guess?`（暂定猜测：${guess.guess}）`:''
 const timeObs=(p.absenceHours??0)>=12?`很久没收到主人消息（已约 ${Math.round(p.absenceHours)} 小时）。`:(p.unansweredHours??0)>=2?`上一条主动消息已等待约 ${Math.round(p.unansweredHours)} 小时。`:''
 const duration=(p.phaseHours??0)>=6?`当前阶段已持续较久（约 ${Math.round(p.phaseHours)} 小时）。`:''
 const penaltyObs=pen.quiet||pen.busyPause?'':(pen.level>0?pen.toneHint:(Number(curPen.coaxNeeded||0)>0?`刚恢复联系，还留有余波待真诚互动逐步消解。`:''))
 const choices='你可以结合此刻心情与性格自由选择：主动表达想念/亲近、轻松问候、延续未完话题，或觉得不合适而暂不联系（可通过 body_submit_appraisal 提交 wait / private_contact 决策）。'
 return phaseFeeling+shade+trustNote+guessNote+timeObs+duration+penaltyObs+choices+'意图不是已发生事实；忙碌、稍后、未来计划或未回复只是理解对话的依据，不构成程序性不联系；明确拒绝时尊重其回应，不杜撰故意冷落或已获答应。'
}
