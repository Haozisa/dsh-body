/**
 * 装备被动佩戴效果 vs 无线玩具主动运行效果拆分与按时间区间分段结算（P2）。
 *
 * 核心不变量：
 * 1. 被动佩戴与主动震动严格分离并各自按 item/instance 去重；停止振动后，绝不再按启动状态持续上涨。
 * 2. 主动震动按真实时间切片 [lastAccountedAt, toMs]（受 stopAt 与休眠时间截断）与当前运行强度/模式累计，
 *    切换档位或停止前先结算前一段，绝不按轮询次数叠加，也不在重放/重启时补算离线增长。
 */

import { getToyCapabilities, getEquipmentItem, isTimedVibrationSupported, REMOTE_MODES } from './toy-catalog.js'
import { ensureToyState,resetManualInflation } from './toy-state.js'
import { isSleeping } from './temporal.js'

const HOUR = 3600 * 1000
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d)
const round1 = (v) => Math.round(v * 10) / 10

export function computePassiveWearEffects(equipped = [], runtimes = null) {
  const uniqueIds = [...new Set((Array.isArray(equipped) ? equipped : []).map(String))]
  const out = {
    desireRate: 0,
    lonelinessRate: 0,
    wetnessTargetBonus: 0,
    cuntSensBonus: 0,
    breastTargetBonus: 0,
    breastSensBonus: 0,
    buttFullnessFloor: 0,
    buttSorenessRate: 0,
  }
  for (const id of uniqueIds) {
    let p = getToyCapabilities(id)?.passiveEffects
    if(id==='inflatable_plug'&&runtimes){const rt=Object.values(runtimes).find(r=>r.catalogId===id),level=Math.max(0,Math.min(100,Number(rt?.inflationLevel)||0))/100;p={...p,buttFullnessFloor:35+47*level,buttSorenessRate:4*level}} 
    if (!p) continue
    out.desireRate += num(p.desireRate)
    out.lonelinessRate += num(p.lonelinessRate)
    out.wetnessTargetBonus += num(p.wetnessTargetBonus)
    out.cuntSensBonus += num(p.cuntSensBonus)
    out.breastTargetBonus += num(p.breastTargetBonus)
    out.breastSensBonus += num(p.breastSensBonus)
    out.buttFullnessFloor = Math.max(out.buttFullnessFloor, num(p.buttFullnessFloor))
    out.buttSorenessRate += num(p.buttSorenessRate)
  }
  return out
}

export function activeRatesForRuntime(rt) {
  const zero = {
    desireRate: 0,
    wetnessRate: 0,
    wetnessTargetBonus: 0,
    cuntSensRate: 0,
    cuntSensBonus: 0,
    breastRate: 0,
    breastTargetBonus: 0,
    breastSensRate: 0,
    breastSensBonus: 0,
  }
  if (!rt || !rt.enabled || num(rt.level) <= 0 || !isTimedVibrationSupported(rt.catalogId)) return zero
  const ae = getToyCapabilities(rt.catalogId)?.activeEffects
  if (!ae) return zero
  const intensity = clamp(num(rt.level) / 100, 0, 1)
  const modeFactor = REMOTE_MODES[rt.mode]?.rateFactor ?? 1.0
  const scale = intensity * modeFactor
  return {
    desireRate: num(ae.desireRateMax) * scale,
    wetnessRate: num(ae.wetnessRateMax) * scale,
    wetnessTargetBonus: num(ae.wetnessTargetBonusMax) * intensity,
    cuntSensRate: num(ae.cuntSensRateMax) * scale,
    cuntSensBonus: num(ae.cuntSensBonusMax) * intensity,
    breastRate: num(ae.breastRateMax) * scale,
    breastTargetBonus: num(ae.breastTargetBonusMax) * intensity,
    breastSensRate: num(ae.breastSensRateMax) * scale,
    breastSensBonus: num(ae.breastSensBonusMax) * intensity,
  }
}

export function computeActiveWearTargets(state) {
  const out = { wetnessTargetBonus: 0, cuntSensBonus: 0, breastTargetBonus: 0, breastSensBonus: 0 }
  const equipped = new Set((Array.isArray(state?.equipment) ? state.equipment : []).map(String))
  const seenCatalogs = new Set()
  for (const rt of Object.values(state?.deviceRuntime || {})) {
    if (!rt || !rt.enabled || num(rt.level) <= 0) continue
    if (!equipped.has(rt.catalogId) || seenCatalogs.has(rt.catalogId)) continue
    seenCatalogs.add(rt.catalogId)
    const r = activeRatesForRuntime(rt)
    out.wetnessTargetBonus += r.wetnessTargetBonus
    out.cuntSensBonus += r.cuntSensBonus
    out.breastTargetBonus += r.breastTargetBonus
    out.breastSensBonus += r.breastSensBonus
  }
  return out
}

function findOrCreateSessionForRuntime(state, rt, fromMs, commandId = null) {
  if (!Array.isArray(state.toyUseSessions)) state.toyUseSessions = []
  let sess = rt.sessionId ? state.toyUseSessions.find((s) => s.sessionId === rt.sessionId) : null
  if (!sess) {
    const sid = rt.sessionId || `toy-sess-${fromMs}-${rt.catalogId}`
    rt.sessionId = sid
    sess = {
      sessionId: sid,
      instanceId: rt.instanceId,
      catalogId: rt.catalogId,
      status: 'active',
      startedAt: new Date(rt.startedAt || fromMs).toISOString(),
      endedAt: null,
      endReason: null,
      durationMs: 0,
      peakLevel: num(rt.level),
      avgLevel: num(rt.level),
      _weightedLevelMs: 0,
      modesUsed: rt.mode ? [rt.mode] : ['constant'],
      segments: [],
      sourceEvidenceIds: commandId ? [commandId] : [],
      bodyAccounted: true,
      memoryQueued: false,
      roomEventId: null,
    }
    state.toyUseSessions.push(sess)
    if (state.toyUseSessions.length > 200) state.toyUseSessions = state.toyUseSessions.slice(-200)
  }
  return sess
}

function recordSessionSegment(sess, { fromMs, toMs, level, mode }) {
  const dt = Math.max(0, toMs - fromMs)
  if (!dt) return
  sess.durationMs = num(sess.durationMs) + dt
  sess._weightedLevelMs = num(sess._weightedLevelMs) + num(level) * dt
  sess.avgLevel = sess.durationMs > 0 ? round1(sess._weightedLevelMs / sess.durationMs) : 0
  sess.peakLevel = Math.max(num(sess.peakLevel), num(level))
  if (mode && !sess.modesUsed.includes(mode)) sess.modesUsed.push(mode)
  if (!Array.isArray(sess.segments)) sess.segments = []
  const last = sess.segments[sess.segments.length - 1]
  if (last && last.toMs === fromMs && last.level === level && last.mode === mode) {
    last.toMs = toMs
  } else {
    sess.segments.push({ fromMs, toMs, level, mode })
    if (sess.segments.length > 40) sess.segments = sess.segments.slice(-40)
  }
}

export function createToyUseCompletedEvent(state, sess) {
  if (!sess || num(sess.durationMs) <= 0) return null
  if (!Array.isArray(state.toyEvents)) state.toyEvents = []
  const eventId = `use-summary-${sess.sessionId}`
  if (state.toyEvents.some((e) => e.eventId === eventId)) return null
  const eq = getEquipmentItem(sess.catalogId)
  const ev = {
    eventId,
    kind: 'toy_use_completed',
    sessionId: sess.sessionId,
    instanceId: sess.instanceId,
    catalogId: sess.catalogId,
    catalogName: eq?.name || sess.catalogId,
    toysUsed: [sess.catalogId],
    toyInstances: [sess.instanceId],
    durationMs: num(sess.durationMs),
    durationMin: round1(num(sess.durationMs) / 60000),
    peakLevel: num(sess.peakLevel),
    avgLevel: num(sess.avgLevel),
    modesUsed: Array.isArray(sess.modesUsed) ? [...sess.modesUsed] : [],
    endedAt: sess.endedAt,
    endReason: sess.endReason || 'manual',
    sourceEvidenceIds: Array.isArray(sess.sourceEvidenceIds) ? [...sess.sourceEvidenceIds] : [],
    unconfirmedOutcomes: [],
    consumerReceipts: {
      body: 'committed',
      memory: 'pending',
      room: 'pending',
      qqReaction: 'not_requested',
    },
  }
  state.toyEvents.push(ev)
  if (state.toyEvents.length > 100) state.toyEvents = state.toyEvents.slice(-100)
  return ev
}

export function closeRuntimeSession(state, rt, endedAtMs, endReason = 'manual', commandId = null) {
  if (!rt) return null
  const sid = rt.sessionId
  let sess = sid ? (state.toyUseSessions || []).find((s) => s.sessionId === sid) : null
  if (sess) {
    if (commandId && Array.isArray(sess.sourceEvidenceIds) && !sess.sourceEvidenceIds.includes(commandId)) {
      sess.sourceEvidenceIds.push(commandId)
    }
    sess.status = 'stopped'
    sess.endedAt = new Date(endedAtMs).toISOString()
    sess.endReason = endReason
    delete sess._weightedLevelMs
    createToyUseCompletedEvent(state, sess)
  }
  rt.enabled = false
  rt.activeFunction = null
  rt.level = 0
  rt.stopAt = null
  rt.startedAt = null
  rt.lastChangedAt = endedAtMs
  rt.lastAccountedAt = endedAtMs
  rt.endReason = endReason
  rt.sessionId = null
  rt.revision = num(rt.revision) + 1
  return sess
}

export function settleRuntimeTo(state, rt, targetMs, { accountEffects = true, bumpUpdatedAt = false, skipEquipCheck = false } = {}) {
  if (!rt || !rt.enabled || num(rt.level) <= 0) return { settledMs: 0, expired: false, closedSession: null }
  const equipped = Array.isArray(state?.equipment) ? state.equipment : []
  if (!skipEquipCheck && !equipped.includes(rt.catalogId)) {
    const closedSession = closeRuntimeSession(state, rt, targetMs, 'unequip')
    return { settledMs: 0, expired: true, closedSession }
  }
  const segFrom = Math.max(0, num(rt.lastAccountedAt || rt.startedAt || targetMs))
  const limitMs = rt.stopAt ? Math.min(targetMs, num(rt.stopAt)) : targetMs
  let settledMs = 0
  if (accountEffects && limitMs > segFrom && !isSleeping(state, segFrom)) {
    const segHours = (limitMs - segFrom) / HOUR
    const rates = activeRatesForRuntime(rt)
    state.desire = clamp(num(state.desire) + rates.desireRate * segHours, 0, 100)
    if (state.body?.cunt) {
      state.body.cunt.wetness = clamp(num(state.body.cunt.wetness) + rates.wetnessRate * segHours, 0, 100)
      state.body.cunt.sensitivity = clamp(num(state.body.cunt.sensitivity) + rates.cuntSensRate * segHours, 5, 100)
    }
    if (state.body?.breasts) {
      state.body.breasts.sensitivity = clamp(num(state.body.breasts.sensitivity) + rates.breastSensRate * segHours, 5, 100)
    }
    const sess = findOrCreateSessionForRuntime(state, rt, segFrom)
    recordSessionSegment(sess, { fromMs: segFrom, toMs: limitMs, level: rt.level, mode: rt.mode })
    settledMs = limitMs - segFrom
  }
  rt.lastAccountedAt = Math.max(segFrom, limitMs)
  if (bumpUpdatedAt && targetMs > (Date.parse(state.updatedAt || '') || 0)) {
    state.updatedAt = new Date(targetMs).toISOString()
  }
  if (rt.stopAt && targetMs >= num(rt.stopAt)) {
    const closedSession = closeRuntimeSession(state, rt, num(rt.stopAt), rt.endReason==='challenge_ready'?'edging_climax':'timer')
    return { settledMs, expired: true, closedSession }
  }
  return { settledMs, expired: false, closedSession: null }
}

export function applyActiveRuntimeSlice(state, fromMs, toMs) {
  if (!state?.deviceRuntime || typeof state.deviceRuntime !== 'object') return { settledMs: 0, expiredSessions: [] }
  let totalMs = 0
  const expiredSessions = []
  for (const rt of Object.values(state.deviceRuntime)) {
    if (!rt || !rt.enabled) continue
    if (rt.lastAccountedAt && rt.lastAccountedAt < fromMs) {
      // Never backfill across an already-skipped offline blackout; clamp segment start to fromMs.
      rt.lastAccountedAt = Math.max(fromMs, rt.startedAt || fromMs)
    }
    const res = settleRuntimeTo(state, rt, toMs, { accountEffects: true })
    totalMs += res.settledMs
    if (res.closedSession) expiredSessions.push(res.closedSession)
  }
  return { settledMs: totalMs, expiredSessions }
}

export function stopRunningDevicesInState(state, atMs = Date.now(), endReason = 'sleep') {
  ensureToyState(state, atMs)
  let stoppedCount = resetManualInflation(state,null,atMs,endReason)
  const closedSessions = []
  for (const rt of Object.values(state.deviceRuntime || {})) {
    if (!rt || !rt.enabled) continue
    const closed = closeRuntimeSession(state, rt, atMs, endReason)
    if (closed) closedSessions.push(closed)
    stoppedCount++
  }
  for (const sess of (state.toyUseSessions || [])) {
    if (sess && sess.status === 'active') {
      sess.status = 'stopped'
      sess.endedAt = new Date(atMs).toISOString()
      sess.endReason = endReason
      delete sess._weightedLevelMs
      createToyUseCompletedEvent(state, sess)
    }
  }
  return { stoppedCount, closedSessions }
}
