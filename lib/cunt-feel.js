// Wetness (readiness/comfort) and sensitivity (stimulus amplification + cooldown) helpers for body.cunt.
// Strictly physiological reference only: never modifies preferences, affection, or consent.

import {isSleeping} from './temporal.js'
import {getToyCapabilities} from './toy-catalog.js'

const HOUR = 3600000
const SHIFT_TTL = 2 * HOUR
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d)
const clamp = (v, min, max) => Math.min(max, Math.max(min, v))
const round1 = (v) => Math.round(v * 10) / 10

/**
 * Classify vaginal wetness into physiological readiness & comfort reference.
 * @param {number} wetness 0-100
 */
export function cuntReadiness(wetness) {
  const w = clamp(num(wetness, 0), 0, 100)
  if (w < 25) {
    return {
      level: 'dry',
      comfort: 'low',
      label: '准备不足',
      guidance: '当前还偏干涩、准备度不足，直接或偏快互动容易不适；可结合性格与心情提出放慢前戏、使用润滑道具或暂缓互动',
    }
  }
  if (w < 55) {
    return {
      level: 'warming',
      comfort: 'moderate',
      label: '初步润泽',
      guidance: '有初步湿润度，轻柔节奏尚可，是否继续或加快仍取决于当下心情与意愿',
    }
  }
  return {
    level: 'ready',
    comfort: 'high',
    label: w >= 75 ? '充分湿润' : '已经湿了',
    guidance: '生理准备与舒适度充足、顺滑，但只代表身体准备状态，不等于想继续或自动同意',
  }
}

/**
 * Compute how current sensitivity amplifies/softens the same interaction's perceived intensity.
 * @param {number} sensitivity 5-100
 * @param {number} intensity 1-5
 */
export function cuntSensitivityEffect(sensitivity, intensity = 3) {
  const s = clamp(num(sensitivity, 22), 5, 100)
  const raw = clamp(num(intensity, 3), 1, 5)
  let band = 'normal'
  let label = '体感清晰'
  let feelMultiplier = 1.0
  let guidance = ''

  if (s < 30) {
    band = 'mild'
    label = '体感温和'
    feelMultiplier = 0.8
  } else if (s >= 85) {
    band = 'over'
    label = '过度敏感'
    feelMultiplier = 1.45
    guidance = '目前过于敏感，同一触碰会被明显放大且容易酸麻吃不消，可能要求放轻、维持或暂停缓一缓'
  } else if (s >= 65) {
    band = 'keen'
    label = '敏感偏高'
    feelMultiplier = 1.25
    guidance = '同一互动体感会比平时更强烈，可能主动要求放轻、维持节奏或先停一下'
  }

  return {
    sensitivity: round1(s),
    band,
    label,
    feelMultiplier,
    effectiveIntensity: round1(clamp(raw * feelMultiplier, 0.5, 7.5)),
    guidance,
  }
}

/**
 * Update cunt sensitivity after an intimacy event without letting it monotonically climb forever.
 * High sensitivity combined with orgasm or strong stimulation triggers post-peak cooldown/desensitization.
 */
export function nextCuntSensitivity(before, { intensity = 3, orgasms = 0, afterglow = false } = {}) {
  const cur = clamp(num(before, 22), 5, 100)
  const rawIntensity = clamp(num(intensity, 3), 1, 5)
  const org = Math.max(0, Math.round(num(orgasms, 0)))

  // Overstimulated / post-peak cooldown: recede instead of staying pinned at 100.
  if (cur >= 80 && (org > 0 || rawIntensity >= 4)) {
    const drop = 5 + Math.min(3, org) * 4 + (afterglow ? 3 : 0)
    return round1(clamp(cur - drop, 5, 100))
  }

  // Smooth diminishing gain as sensitivity rises; orgasm at moderate-high level tempers further spike.
  const headroom = Math.max(0.15, (100 - cur) / 85)
  const peakDamp = org > 0 && cur >= 60 ? 0.55 : 1
  const gain = rawIntensity * 6 * headroom * peakDamp
  return round1(clamp(cur + gain, 5, 100))
}

/**
 * Record a notable shift in wetness or sensitivity so the next existing chat/room turn can reflect it naturally.
 */
export function recordCuntShift(state, beforeCunt = {}, afterCunt = {}, { at = Date.now(), source = 'event', eventId = null } = {}) {
  if (!Number.isFinite(at)) return null
  const wetBefore = round1(clamp(num(beforeCunt.wetness, 0), 0, 100))
  const wetAfter = round1(clamp(num(afterCunt.wetness, 0), 0, 100))
  const sensBefore = round1(clamp(num(beforeCunt.sensitivity, 22), 5, 100))
  const sensAfter = round1(clamp(num(afterCunt.sensitivity, 22), 5, 100))

  const wetDelta = round1(wetAfter - wetBefore)
  const sensDelta = round1(sensAfter - sensBefore)
  const rBefore = cuntReadiness(wetBefore)
  const rAfter = cuntReadiness(wetAfter)
  const sBefore = cuntSensitivityEffect(sensBefore)
  const sAfter = cuntSensitivityEffect(sensAfter)

  const notableWet = Math.abs(wetDelta) >= 18 || (rBefore.level !== rAfter.level && (rBefore.level === 'dry' || rAfter.level === 'ready'))
  const notableSens = Math.abs(sensDelta) >= 12 || (sBefore.band !== sAfter.band && (sAfter.band === 'keen' || sAfter.band === 'over' || sBefore.band === 'over'))

  if (!notableWet && !notableSens) return null

  const parts = []
  if (notableWet) {
    if (wetDelta > 0) parts.push(`湿润度明显上升（${rAfter.label}）`)
    else parts.push(`湿润度明显回落（${rAfter.label}）`)
  }
  if (notableSens) {
    if (sensDelta < 0) parts.push('敏感度明显回落')
    else parts.push(`敏感度明显升高（${sAfter.label}）`)
  }

  const shift = {
    version: 1,
    at: new Date(at).toISOString(),
    expiresAt: new Date(at + SHIFT_TTL).toISOString(),
    eventId: eventId ? String(eventId).slice(0, 160) : null,
    source,
    wetBefore,
    wetAfter,
    sensBefore,
    sensAfter,
    readiness: rAfter.level,
    sensBand: sAfter.band,
    summary: parts.join('，'),
  }
  state.cuntShift = shift
  return shift
}

// Old unversioned transient records were not part of event undo/history snapshots.
// Keep them on disk for inspection, but do not replay them as current facts.
export function recentCuntShift(state, now = Date.now()) {
  const shift = state?.cuntShift
  if (shift?.version !== 1 || !Number.isFinite(now)) return null
  const at = Date.parse(shift.at), expiresAt = Date.parse(shift.expiresAt)
  if (!Number.isFinite(at) || !Number.isFinite(expiresAt) || at > now || now - at > SHIFT_TTL || expiresAt <= now || expiresAt > at + SHIFT_TTL) return null
  if (shift.eventId && state?.eventCorrections?.[shift.eventId]) return null
  return shift
}

// Export only recorded numbers; never turn suggested reactions into past actions.
export function cuntShiftEventSummary(record) {
  const shift = record?.cuntShift
  if (shift?.version !== 1 || !record.eventId || shift.eventId !== record.eventId) return ''
  const keys = ['wetBefore', 'wetAfter', 'sensBefore', 'sensAfter']
  if (keys.some(key => !Number.isFinite(shift[key]) || shift[key] < 0 || shift[key] > 100)) return ''
  const parts = []
  if (shift.wetBefore !== shift.wetAfter) parts.push(`湿润度 ${shift.wetBefore}→${shift.wetAfter}`)
  if (shift.sensBefore !== shift.sensAfter) parts.push(`敏感度 ${shift.sensBefore}→${shift.sensAfter}`)
  return parts.length ? `本次局部状态变化：${parts.join('，')}（游戏数值；不代表意愿、偏好或额外行动）` : ''
}

const timestamp = value => typeof value === 'number' ? value : Date.parse(value || '')
function hasRelatedContext(state, now) {
  const scene = state?.contactPolicy?.scene
  const changedAt = timestamp(scene?.updatedAt)
  const until = timestamp(scene?.until)
  if (['intimate', 'afterglow'].includes(scene?.kind) && Number.isFinite(changedAt) && changedAt <= now && now - changedAt <= SHIFT_TTL && (!scene.until || (Number.isFinite(until) && until > now))) return true
  const equipped = new Set(Array.isArray(state?.equipment) ? state.equipment : [])
  return Object.values(state?.deviceRuntime || {}).some(rt => rt?.enabled === true
    && Number(rt.level) > 0 && equipped.has(rt.catalogId)
    && getToyCapabilities(rt.catalogId)?.targetOrgan === 'cunt'
    && (!rt.startedAt || timestamp(rt.startedAt) <= now)
    && (!rt.stopAt || timestamp(rt.stopAt) > now))
}

/**
 * Concise prompt hint injected into existing chat/room turns ONLY when readiness/sensitivity
 * is relevant to the current scene/device or an explicit query. High values alone
 * do not make an ordinary conversation relevant.
 * Never prescribes fixed lines; explicitly separates physiology from consent/liking.
 */
export function cuntPromptHint(state, now = Date.now(), { explicit = false } = {}) {
  if (!Number.isFinite(now) || isSleeping(state, now)) return ''
  if (!explicit && !hasRelatedContext(state, now)) return ''
  const cunt = state?.body?.cunt || {}
  const wet = clamp(num(cunt.wetness, 0), 0, 100)
  const sens = clamp(num(cunt.sensitivity, 22), 5, 100)
  const readiness = cuntReadiness(wet)
  const sensInfo = cuntSensitivityEffect(sens)

  const recentShift = recentCuntShift(state, now)

  const notes = []
  if (readiness.level === 'ready') {
    notes.push(`湿润度高（${readiness.label}，舒适顺滑）`)
  } else if (readiness.level === 'dry') {
    notes.push(`湿润度偏低（准备不足，直接互动易发涩，可考虑放慢、用道具或暂缓）`)
  }

  if (sensInfo.band === 'over') {
    notes.push(`敏感度极高（轻微触碰体感也会很强，可能要求放轻、维持或暂停）`)
  } else if (sensInfo.band === 'keen') {
    notes.push(`敏感度偏高（同一互动体感放大，可能要求放轻或暂缓）`)
  }

  if (recentShift?.summary && !notes.some((n) => n.includes('敏感度') || n.includes('湿润度'))) {
    notes.push(recentShift.summary)
  } else if (recentShift?.summary && recentShift.sensAfter < recentShift.sensBefore) {
    notes.push(recentShift.summary)
  }

  if (!notes.length) return ''
  return `【局部状态参考】${notes.join('；')}（仅供结合性格心情自由表达，不代表意愿、好感或性癖；不必每轮提及，不证明已采取行动，也不为此单独联系主人）。`
}

export function cuntOrganDetail(cunt = {}) {
  const r = cuntReadiness(cunt.wetness)
  const s = cuntSensitivityEffect(cunt.sensitivity)
  return { readiness: r, sensitivity: s }
}
