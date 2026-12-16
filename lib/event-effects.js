import { EQUIPMENT_CATALOG,KINK_CATALOG } from './engine.js'
import {milkReleaseSummary} from './milk-preferences.js'
import {organEventSummary} from './organ-metrics.js'
import {queueLactationJob} from './lactation-life.js'

// Persist cross-plugin work in the same event transaction as body state.
export function queueEventEffects(state,record,{historical=false}={}) {
  if(!historical&&record.lactationRelease?.releasedMl>0){
    if(state.lactationOpportunity?.status==='pending')state.lactationOpportunity={...state.lactationOpportunity,status:'cancelled',reason:'已有更新的实际排乳事件'}
    if(state.lactationContact?.status==='pending')state.lactationContact={...state.lactationContact,status:'cancelled'}
    state.lactationNextChoiceAt=Date.parse(record.occurredAt)+2*3600000
  }
  if(!historical&&record.lactationRelease?.releasedMl>0&&(record.source==='owner-panel'||record.toyRemoteOnly))queueLactationJob(state,{id:'milk-feedback-'+record.eventId,kind:'lactation-feedback',at:Date.parse(record.occurredAt),expiresAt:Date.parse(record.occurredAt)+2*3600000,eventId:record.eventId,release:record.lactationRelease})
  if(!historical&&record.oralClear?.removedMl>0&&record.source==='owner-panel')queueLactationJob(state,{id:'oral-feedback-'+record.eventId,kind:'oral-clear-feedback',at:Date.parse(record.occurredAt),expiresAt:Date.parse(record.occurredAt)+2*3600000,eventId:record.eventId,oralClear:record.oralClear})
  const toys = Array.isArray(record.toysUsed) ? record.toysUsed : []
  const toyNames = toys.map((id) => {
    const item = EQUIPMENT_CATALOG.find((x) => x.id === id)
    return item ? `${item.name}(${id})` : id
  })
  const toyText = toyNames.length ? `；使用装备：${toyNames.join('、')}` : ''
  const kinkText=(record.kinks||[]).filter(k=>['milking','breastfeeding'].includes(k)).map(k=>KINK_CATALOG.find(x=>x.id===k)?.name||k).join('、')
  const curOutbox = Array.isArray(state.memoryOutbox) ? state.memoryOutbox : []
  if (!curOutbox.some((x) => x.id === record.eventId)) {
    state.memoryOutbox=[...curOutbox,{id:record.eventId,payload:{
      title:'身体事件记录',text:'已确认事件：'+record.kinds.join('、')+toyText+(record.lactationRelease?'；乳汁'+milkReleaseSummary(record.lactationRelease):'')+(kinkText?'；已体验玩法：'+kinkText+'（不代表喜欢）':'')+(record.thought?'。'+record.thought:''),
      detail:'来源：'+record.source+'；'+organEventSummary(record),eventId:record.eventId,at:Date.parse(record.occurredAt),
      ...(toys.length ? { toysUsed: toys } : {}),
      ...(Array.isArray(record.toyInstances) && record.toyInstances.length ? { toyInstances: record.toyInstances } : {}),
      ...(Array.isArray(record.useSessionIds) && record.useSessionIds.length ? { useSessionIds: record.useSessionIds } : {}),
    }}]
  }
  if(!historical&&(!record.gameplayAction||record.gameplayAction==='climax')&&!record.kinds.includes('selfplay')&&!record.kinds.includes('lactation')&&!record.kinds.includes('oral-clear')&&record.after?.afterglowUntil) {
    const curScene = Array.isArray(state.sceneOutbox) ? state.sceneOutbox : []
    if (!curScene.some((x) => x.id === record.eventId)) {
      state.sceneOutbox=[...curScene,{id:record.eventId,kind:'afterglow',occurredAt:record.occurredAt,until:record.after.afterglowUntil}]
    }
  }
}
export function queueUndoEffects(state,record) {
  state.eventCorrections={...(state.eventCorrections||{}),[record.undoOf]:{eventId:record.undoOf,correctionId:record.eventId,at:record.occurredAt}}
  state.memoryOutbox=(state.memoryOutbox||[]).filter(x=>x.id!==record.undoOf)
  state.memoryOutbox.push({id:record.eventId,payload:{eventId:record.eventId,title:'身体记录更正',correctionOf:record.undoOf,text:'事件 '+record.undoOf+' 已撤销；原事件不得继续作为已发生事实使用。',at:Date.parse(record.occurredAt)}})
  state.sceneOutbox=(state.sceneOutbox||[]).filter(x=>x.id!==record.undoOf)
  state.sceneOutbox.push({id:record.eventId,undoOf:record.undoOf,occurredAt:record.occurredAt})
  state.roomToyOutbox=(state.roomToyOutbox||[]).filter(x=>x.id!==record.undoOf)
  state.roomToyOutbox.push({id:record.eventId,kind:'toy_event_reversed',undoOf:record.undoOf,...(Array.isArray(record.useSessionIds)&&record.useSessionIds.length?{undoUseSessionIds:record.useSessionIds}:{}),at:Date.parse(record.occurredAt)||Date.now()})
}
export function flushSceneEffects(state,coordinator,now=Date.now()) {
  if(!state.sceneOutbox?.length)return state
  const next=structuredClone(state)
  for(const job of next.sceneOutbox) {
    const scene=coordinator.view(now).scene
    if(job.undoOf) {
      if(scene.eventId===job.undoOf)coordinator.transition('conversation',{evidence:'关联身体事件已撤销，停止沿用该事件的余韵；以当前对话为准',source:'body-correction',eventId:job.id},now)
    } else {
      const at=Date.parse(job.occurredAt),until=Date.parse(job.until)
      const newerExplicit=scene.updatedAt>at&&(scene.source||scene.kind!=='idle')
      if(at<=now+1000&&until>now&&!newerExplicit)coordinator.transition('afterglow',{evidence:'已确认的亲密结束，延续当前相处的余韵与温存',source:'body-confirmed',eventId:job.id,until},now)
    }
  }
  next.sceneOutbox=[]
  return next
}
