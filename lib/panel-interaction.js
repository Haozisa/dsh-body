import { triggerPanelQqInteraction } from './qq.js'

export const PANEL_QQ_COOLDOWN_MS = 5 * 60 * 1000

const MILK_METHOD_LABELS = Object.freeze({
  hand: '帮她手挤乳汁',
  feeding: '直接吸乳',
  express: '用挤奶器帮她排乳',
  mammary: '胸部排乳互动',
})

const ORAL_ACTION_LABELS = Object.freeze({
  swallow: '引导她吞下口腔存留',
  spit: '让她吐出口腔存留',
  clean: '帮她清理口腔存留',
})

export function describeMilkInteraction({ method, durationMin = 10, release, eventId, milkPumpRevealed = false }) {
  const label = MILK_METHOD_LABELS[method] || String(method || '排乳')
  const released = Number(release?.releasedMl || 0).toFixed(1)
  const after = Number(release?.afterMl || 0).toFixed(1)
  return {
    roomKind: 'lactation-feedback',
    summary: `主人刚刚在面板选择了「${label}」（按 ${Number(durationMin) || 10} 分钟互动结算），释放 ${released} ml，乳房当前剩余 ${after} ml。`,
    roomReason: `事件ID ${eventId}；已确认 ${JSON.stringify(release)}；不要重复结算。`,
    activitySummary: `主人协助排乳：${release?.action || method}，释放${released}ml；仅回顾已确认事件`,
    milkPumpRevealed: Boolean(milkPumpRevealed),
  }
}

export function describeOralClearInteraction({ action, oralClear, eventId }) {
  const label = ORAL_ACTION_LABELS[action] || String(action || '口腔清理')
  const removed = Number(oralClear?.removedMl || 0).toFixed(1)
  const after = Number(oralClear?.afterMl || 0).toFixed(1)
  return {
    roomKind: 'oral-clear-feedback',
    summary: `主人刚刚在面板选择了「${label}」，处理了 ${removed} ml 口腔存留，当前口腔剩余 ${after} ml。`,
    roomReason: `事件ID ${eventId}；已确认口腔清理 ${JSON.stringify(oralClear)}；不要重复结算。`,
    activitySummary: `主人协助口腔清理：${action}，清理${removed}ml；仅回顾已确认事件`,
    milkPumpRevealed: false,
  }
}

export function resolveRoomOrigin(req, fallbackPort = process.env.DSH_PORT || process.env.PORT || 3080) {
  const headers = req?.headers
  const getHeader = (n) => (typeof headers?.get === 'function' ? headers.get(n) : headers?.[n])
  const host = String(getHeader('host') || '').trim()
  if (host) return `http://${host}`
  return `http://127.0.0.1:${Number(fallbackPort) || 3080}`
}

async function defaultWakeRoom({ roomOrigin, roomKind, eventId, roomReason, activitySummary }) {
  const res = await fetch(`${roomOrigin}/dsh-xi/room/wake`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      kind: roomKind,
      eventId,
      reason: roomReason,
      activitySummary,
      immediatePanel: true,
    }),
    signal: AbortSignal.timeout(10000),
  })
  return res.json().catch(() => ({ ok: false, error: `HTTP ${res.status}` }))
}

export async function dispatchPanelFeedback({
  state,
  saveQqTimestamp,
  surfcoreRoot,
  roomOrigin = 'http://127.0.0.1:3080',
  roomKind,
  eventId,
  summary,
  roomReason,
  activitySummary,
  milkPumpRevealed = false,
  cooldownMs = PANEL_QQ_COOLDOWN_MS,
  now = Date.now(),
  triggerQq = triggerPanelQqInteraction,
  wakeRoom = defaultWakeRoom,
}) {
  const lastQqAt = Number(state?.lastPanelQqAt) || 0
  const remaining = cooldownMs > 0 && lastQqAt > 0 ? Math.max(0, cooldownMs - (now - lastQqAt)) : 0

  const qqTask = remaining > 0
    ? Promise.resolve({ ok: true, skipped: true, reason: 'cooldown', cooldownRemainingMs: remaining })
    : Promise.resolve().then(() => triggerQq({
        surfcoreRoot,
        payload: { kind: roomKind, eventId, summary, milkPumpRevealed, cooldownMs, at: now },
      }))

  const roomTask = Promise.resolve().then(() => wakeRoom({
    roomOrigin,
    roomKind,
    eventId,
    roomReason,
    activitySummary,
  }))

  const [qqSettled, roomSettled] = await Promise.allSettled([qqTask, roomTask])
  const qqInteraction = qqSettled.status === 'fulfilled'
    ? (qqSettled.value || { ok: false, error: 'EMPTY_RESPONSE' })
    : { ok: false, reason: 'request-error', error: String(qqSettled.reason?.message || qqSettled.reason) }
  const roomInteraction = roomSettled.status === 'fulfilled'
    ? (roomSettled.value || { ok: false, error: 'EMPTY_RESPONSE' })
    : { ok: false, reason: 'request-error', error: String(roomSettled.reason?.message || roomSettled.reason) }

  if (qqInteraction.ok && qqInteraction.delivered && typeof saveQqTimestamp === 'function') {
    saveQqTimestamp(Number(qqInteraction.lastPanelQqAt) || now)
  }

  return { qqInteraction, roomInteraction }
}
