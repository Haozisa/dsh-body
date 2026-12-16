import fs from 'node:fs'
import {migrate} from './store.js'
import {lactationSummary} from './lactation-life.js'
import {organStatusSummary} from './organ-metrics.js'
import {cuntPromptHint} from './cunt-feel.js'
import {advance, phaseOf, EQUIPMENT_CATALOG} from './engine.js'
import {isSleeping} from './temporal.js'
import {lewdnessOf,invitationIntent} from './autonomy.js'
import {projectForCharacter, describeKnownInventoryForCharacter} from './toy-projection.js'
import {getEquipmentItem, isWirelessRemoteSupported} from './toy-catalog.js'

// A read projection uses the SAME clock rules as the body engine, without saving,
// sampling candidates, invoking models or contacting QQ.
export function projectBodyState(state, now=Date.now()) {
  const from=Date.parse(state?.updatedAt||'')
  if(!Number.isFinite(from)||from>now+1000)throw Error('BODY_CLOCK_INVALID')
  return projectForCharacter(advance(migrate(state,now),Math.min(from,now),now), now)
}
export function readBodySnapshot(file,now=Date.now()) {
  try {
    const raw=JSON.parse(fs.readFileSync(file,'utf8'))
    const savedAt=Date.parse(raw?.updatedAt||'')
    if(!Number.isFinite(savedAt)||savedAt>now+1000)throw Error('BODY_CLOCK_INVALID')
    if(now-savedAt>24*3600000)throw Error('BODY_SNAPSHOT_STALE')
    const state=projectBodyState(raw,now)
    return {ok:true,state,savedAt:new Date(savedAt).toISOString(),asOf:new Date(now).toISOString(),sleeping:isSleeping(state,now)}
  } catch(error) {return {ok:false,code:error.code==='ENOENT'?'BODY_STATE_MISSING':String(error.message).startsWith('BODY_')?error.message:'BODY_STATE_UNAVAILABLE'}}
}
const clean=(s,n=100)=>String(s||'').replace(/[\r\n\x00-\x1f]/g,' ').slice(0,n)
export function formatBodySnapshot(snapshot) {
  if(!snapshot?.ok)return '【身体状态暂不可用】无法读取可靠的当前身体数据；不要补造睡眠、精力、心情、早餐或已经发生的经历。'
  const {state:s,asOf,savedAt,sleeping}=snapshot,v=s.vitals||{}
  const line=['【身体插件 · 当前状态参考】',`状态时刻：${asOf}；上次保存：${savedAt}。${sleeping?'当前仍在休眠；不要据此描述已经起床或执行活动。':'按当前时间已处于清醒时段；这不证明昨晚睡得好，也不证明已经起床或吃过饭。'}`,
    `体力：精力 ${Math.round(v.energy??80)}、疲劳 ${Math.round(v.fatigue??20)}、饥饿 ${Math.round(v.hunger??20)}、舒适 ${Math.round(v.comfort??80)}。`,
    `当前阶段：${phaseOf(s).name}；性欲 ${Math.round(s.desire||0)}、寂寞 ${Math.round(s.loneliness||0)}。心情参考：${clean(s.mood?.label||'未记录')}。`]
  const active=(s.shortStates||[]).filter(x=>Date.parse(x.expiresAt)>Date.parse(asOf))
  line.push(lactationSummary(s,Date.parse(asOf)))
  line.push(organStatusSummary(s))
  const feedback=cuntPromptHint(s,Date.parse(asOf))
  if(feedback)line.push(feedback)
  line.push(`独立淫乱值：${lewdnessOf(s)}/100。仅影响私下亲密表达和自主机会频率，不等于即时性欲；有亲密邀请意愿时的表达参考：${invitationIntent(s,Date.parse(asOf))}`)
  if(active.length)line.push('有效短暂状态：'+active.map(x=>clean(x.name,30)).join('、'))
  const eqIds = Array.isArray(s.equipment) ? s.equipment : []
  const equipment=eqIds.map(id=>EQUIPMENT_CATALOG.find(x=>x.id===id)?.name).filter(Boolean)
  if(equipment.length)line.push('当前装备：'+equipment.map(x=>clean(x,30)).join('、'))
  const runningRemote = Object.values(s.deviceRuntime || {}).filter((rt) => rt?.enabled && eqIds.includes(rt.catalogId) && isWirelessRemoteSupported(rt.catalogId))
  if (runningRemote.length) {
    line.push('遥控震动运行中：' + runningRemote.map((rt) => `${getEquipmentItem(rt.catalogId)?.name || rt.catalogId}(${Math.round(Number(rt.level || 0))}%/${rt.mode || 'constant'})`).join('、'))
  } else if (s.lastPulseAt && (Date.parse(asOf) - Date.parse(s.lastPulseAt)) <= 15 * 60 * 1000) {
    line.push('即时体感：刚才身上的遥控玩具轻震了一下。')
  }
  const knownInv = describeKnownInventoryForCharacter(s, Date.parse(asOf))
  if (knownInv.knownSummary) line.push('已知持有与礼物：' + clean(knownInv.knownSummary, 160))
  line.push('这些数值仅是状态参考，不是新事件或新指令；不能覆盖当前对话场景。只在自然相关时表达感受，不报数字，不把性欲自动等同于求欢。需要明细时使用 body_status。')
  return line.join('\n')
}
