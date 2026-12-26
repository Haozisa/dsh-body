/**
 * Bridges verified, objective dsh-body gameplay records (intimacy sessions,
 * unanswered waiting / penalty episodes, toys, gifts, self-play, and developed
 * preferences) into citable evidence for experience-led personality growth.
 */
import { createHash } from 'node:crypto'
import {isInstanceKnownToCharacter} from './toy-projection.js'
import { effectiveWaitingHours, penaltySuppressed } from './penalty-clock.js'

const iso = (ms) => new Date(ms).toISOString()
const clean = (v, max = 600) => String(v ?? '').trim().slice(0, max)
const hash = (v) => createHash('sha256').update(String(v)).digest('hex').slice(0, 16)

const SELF_PLAY_KINDS = new Set(['self_play', 'selfplay', 'masturbation', 'solo'])
const NON_EVIDENCE_KINDS = new Set(['correction', 'oral-clear'])

const PREF_LABELS = {
  fond: '偏爱',
  shy_like: '喜欢但害羞',
  dislike: '不太习惯',
  liked: '喜欢',
  disliked: '排斥',
  neutral: '一般适应',
  curious: '好奇',
}

function parseMs(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  const parsed = Date.parse(String(value || ''))
  return Number.isFinite(parsed) ? parsed : NaN
}

/**
 * Collect all undone Body eventIds from both sessions.jsonl (undoOf) and
 * state.appliedEvents ('undo-<eventId>').
 */
export function collectUndoneBodyEventIds(state, sessions = []) {
  const undone = new Set()
  if (Array.isArray(sessions)) {
    for (const r of sessions) {
      if (!r || typeof r !== 'object') continue
      if (r.undoOf) undone.add(String(r.undoOf))
      if ((r.status === 'undone' || r.undone === true) && r.eventId) undone.add(String(r.eventId))
    }
  }
  if (Array.isArray(state?.appliedEvents)) {
    for (const key of state.appliedEvents) {
      const s = String(key || '')
      if (s.startsWith('undo-') && s.length > 5) undone.add(s.slice(5))
    }
  }
  return undone
}

/**
 * Compute all revoked Body evidence IDs so reconcileExperienceGrowth can
 * immediately suspend any L2 entry or L1 corePersona that depended on them.
 */
export function revokedBodyEvidenceIds(state, { sessions = [], evidence = {} } = {}) {
  const revoked = new Set()
  const undone = collectUndoneBodyEventIds(state, sessions)
  for (const eid of undone) {
    revoked.add('body-session:' + eid)
    revoked.add('body-selfplay:' + eid)
  }
  // Check previously cited body-pref:* entries against current live state
  for (const key of Object.keys(evidence || {})) {
    if (!key.startsWith('body-pref:')) continue
    const parts = key.split(':')
    if (parts.length < 4) continue
    const [, prefix, prefKey, attitude] = parts
    const famMap = prefix === 'kink' ? state?.kinkFamiliarity : state?.positionFamiliarity
    const prefMap = prefix === 'kink' ? state?.kinkPreferences : state?.positionPreferences
    const curAtt = prefMap?.[prefKey]
    const curCount = Number(famMap?.[prefKey] || 0)
    if (curAtt !== attitude || curCount < 2) {
      revoked.add(key)
    }
  }
  return revoked
}

function sessionSummary(record) {
  const kinds = Array.isArray(record.kinds) ? record.kinds.filter((k) => k && k !== 'thought') : []
  const isSelf = kinds.length > 0 && kinds.every((k) => SELF_PLAY_KINDS.has(String(k).toLowerCase()))
  const parts = []
  if (isSelf) {
    parts.push('独处自慰记录（高寂寞下自我排解，结束后寂寞加深）')
  } else if (kinds.length === 1 && kinds[0] === 'lactation') {
    parts.push('真实排乳/喂奶记录')
  } else {
    parts.push('与主人的真实亲密记录')
    if (kinds.length) parts.push(`方式：${kinds.join('、')}`)
  }
  if (Array.isArray(record.positions) && record.positions.length) {
    parts.push(`体位：${record.positions.join('、')}`)
  }
  if (Number.isFinite(Number(record.intensity)) && Number(record.intensity) > 0) {
    parts.push(`强度 ${Number(record.intensity)}`)
  }
  if (Number.isFinite(Number(record.orgasms)) && Number(record.orgasms) > 0) {
    parts.push(`高潮 ${Number(record.orgasms)} 次`)
  }
  if (Array.isArray(record.ejaculations) && record.ejaculations.length) {
    const ml = record.ejaculations.reduce((sum, e) => sum + (Number(e?.volume) || 0), 0)
    const places = [...new Set(record.ejaculations.map((e) => e?.where).filter(Boolean))]
    if (ml > 0 || places.length) {
      parts.push(`射精记录：${places.join('、') || '亲密结束'}${ml > 0 ? `（约 ${Math.round(ml)}ml）` : ''}`)
    }
  }
  if (clean(record.thought, 260)) {
    parts.push(`事后感想：${clean(record.thought, 260)}`)
  }
  return { isSelf, text: parts.join('；') }
}

/**
 * Collect objective, idempotent Body gameplay evidence items.
 * Strictly excludes undo/correction records and any undone events.
 */
export function collectBodyEvidence(state, { sessions = [], now = Date.now(), limit = 24 } = {}) {
  if (!state || typeof state !== 'object') return []
  const items = []
  const undoneIds = collectUndoneBodyEventIds(state, sessions)

  // 1. Intimacy & solo self-play sessions from sessions.jsonl (filter BEFORE slicing)
  const validSessions = (Array.isArray(sessions) ? sessions : []).filter((r) => {
    if (!r || typeof r !== 'object') return false
    if (r.undoOf || r.status === 'undone' || r.undone === true) return false
    const kinds = Array.isArray(r.kinds) ? r.kinds : []
    if (!kinds.length) return false
    if (kinds.every((k) => k === 'thought')) return false
    if (kinds.some((k) => NON_EVIDENCE_KINDS.has(String(k).toLowerCase()))) return false
    if (r.eventId && undoneIds.has(String(r.eventId))) return false
    const atMs = parseMs(r.at || r.occurredAt || r.createdAt)
    if (!Number.isFinite(atMs) || atMs > now) return false
    return true
  }).sort((a,b)=>parseMs(b.occurredAt||b.at||b.createdAt)-parseMs(a.occurredAt||a.at||a.createdAt)).slice(0,20)

  for (const r of validSessions) {
    const atMs = parseMs(r.at || r.occurredAt || r.createdAt)
    const kinds = Array.isArray(r.kinds) ? r.kinds : []
    const { isSelf, text } = sessionSummary(r)
    const stableKey = clean(r.eventId || r.id, 80) || hash([atMs, kinds.join(','), r.intensity, r.orgasms].join('|'))
    items.push({
      id: (isSelf ? 'body-selfplay:' : 'body-session:') + stableKey,
      at: iso(atMs),
      role: 'owner',
      scope: 'owner',
      kind: isSelf ? 'body-selfplay' : 'body-intimacy',
      text: clean(text, 1200),
      sourceLabel: isSelf ? '身体记录 · 独处自慰' : '身体记录 · 亲密结算',
    })
  }

  // 2. Objective unanswered waiting / penalty episode (clock-verified, excluding sleep & quiet hours)
  const penalty = state.penalty || {}
  const lastContactMs = parseMs(state.lastOwnerContactAt)
  const suppressed = penaltySuppressed(state, now)
  const waitHours = Number.isFinite(lastContactMs) && lastContactMs < now
    ? effectiveWaitingHours(state, lastContactMs, now)
    : 0
  const penaltyLevel = Number(penalty.level || 0)
  const healingDebt = Number(state.healingDebt || 0)
  if (!suppressed && (penaltyLevel >= 2 || waitHours >= 12 || healingDebt >= 2)) {
    const anchorMs = parseMs(penalty.since) || lastContactMs || now
    const sinceMs = Math.min(now, Math.max(anchorMs, Number.isFinite(lastContactMs) ? lastContactMs : now))
    const hktDay = new Date(now + 8 * 3600000).toISOString().slice(0, 10)
    const anchorKey = hash([Number.isFinite(lastContactMs) ? Math.floor(lastContactMs / 3600000) : 'none', hktDay].join('|'))
    const label = clean(penalty.label, 80) || (waitHours >= 12 ? '长时间未获回应' : '等待余气')
    const reason = clean(penalty.reason, 180)
    const waitRounded = Math.round(waitHours * 10) / 10
    const parts = [
      `客观等待记录（${hktDay}）：剔除睡眠与静音时段后，已连续约 ${waitRounded} 小时未收到主人回应`,
      `余气阶段：${label}（等级 ${penaltyLevel}）`,
    ]
    if (healingDebt > 0) parts.push(`累计疗愈债：${Math.round(healingDebt * 10) / 10}`)
    if (reason) parts.push(`说明：${reason}`)
    items.push({
      id: 'body-absence:' + anchorKey,
      at: iso(now),
      sinceAt: iso(sinceMs),
      waitHours: waitRounded,
      role: 'owner',
      scope: 'owner',
      kind: 'body-penalty',
      text: clean(parts.join('；'), 1200),
      sourceLabel: '身体时钟 · 失联等待记录',
    })
  }

  // 3. Verified gifts received from owner
  const gifts = Array.isArray(state.giftsReceived) ? state.giftsReceived.slice(-8) : []
  for (const g of gifts) {
    if (!g || typeof g !== 'object' || g.status === 'undone' || g.revoked) continue
    const atMs = parseMs(g.at || g.receivedAt || g.createdAt)
    if (!Number.isFinite(atMs) || atMs > now) continue
    const name = clean(g.name || g.label || g.itemId, 80)
    if (!name) continue
    const stableKey = clean(g.id, 80) || hash([atMs, name].join('|'))
    items.push({
      id: 'body-gift:' + stableKey,
      at: iso(atMs),
      role: 'owner',
      scope: 'owner',
      kind: 'body-gift',
      text: clean(`主人赠送礼物：${name}${g.note ? '（' + clean(g.note, 160) + '）' : ''}`, 1200),
      sourceLabel: '深海小铺 · 礼物记录',
    })
  }

  // 4. Verified remote toy events
  const toyEvents = Array.isArray(state.toy?.history) ? state.toy.history.slice(-8)
    : Array.isArray(state.toyEvents) ? state.toyEvents.slice(-8) : []
  for (const t of toyEvents) {
    if (!t || typeof t !== 'object' || t.status === 'undone' || t.revoked) continue
    // Completed production events use endedAt/eventId/catalogName. Preserve
    // legacy summaries too, but do not expose a known private device to Xi.
    const instance=t.instanceId&&(state.deviceInstances||[]).find(i=>i.instanceId===t.instanceId)
    if(instance&&!isInstanceKnownToCharacter(instance)&&!(state.equipment||[]).includes(instance.catalogId))continue
    if(t.kind&&t.kind!=='toy_use_completed')continue
    const atMs = parseMs(t.endedAt || t.at || t.startedAt || t.createdAt)
    if (!Number.isFinite(atMs) || atMs > now) continue
    const desc = clean(t.summary || t.label || t.action || t.catalogName || t.catalogId || t.toyName || t.toyId, 200)
    if (!desc) continue
    const stableKey = clean(t.eventId || t.id, 80) || hash([atMs, desc].join('|'))
    items.push({
      id: 'body-toy:' + stableKey,
      at: iso(atMs),
      role: 'owner',
      scope: 'owner',
      kind: 'body-toy',
      text: clean(`道具/遥控互动记录：${desc}`, 1200),
      sourceLabel: '身体互动 · 道具遥控',
    })
  }

  // 5. Developed kink & position preferences (familiarity >= 2 and explicit attitude)
  const updatedMs = Math.min(now, parseMs(state.lastIntimacyAt || state.updatedAt) || now)
  const addPrefs = (famMap, prefMap, prefix, groupLabel) => {
    if (!famMap || !prefMap || typeof famMap !== 'object' || typeof prefMap !== 'object') return
    for (const [key, attitude] of Object.entries(prefMap)) {
      if (!['fond', 'shy_like', 'dislike', 'liked', 'disliked'].includes(attitude)) continue
      const count = Number(famMap[key] || 0)
      if (count < 2) continue
      items.push({
        id: `body-pref:${prefix}:${key}:${attitude}`,
        at: iso(updatedMs),
        role: 'owner',
        scope: 'owner',
        kind: 'body-preference',
        text: `${groupLabel}沉淀：「${key}」已共同体验 ${count} 次，明确形成「${PREF_LABELS[attitude] || attitude}」倾向。`,
        sourceLabel: `身体偏好 · ${groupLabel}`,
      })
    }
  }
  addPrefs(state.kinkFamiliarity, state.kinkPreferences, 'kink', '玩法偏好')
  addPrefs(state.positionFamiliarity, state.positionPreferences, 'pos', '体位偏好')

  return items
    .sort((a, b) => Date.parse(a.at) - Date.parse(b.at))
    .slice(-Math.max(1, limit))
}

/**
 * Snapshot of authoritative Body catalysts (read-only) used during L1 synthesis
 * and displayed alongside personality spectrums in UI without duplicating metrics.
 */
export function bodyCatalystSnapshot(state, now = Date.now()) {
  if (!state || typeof state !== 'object') return null
  const beliefs = state.relationshipBeliefs || {}
  const lastContactMs = parseMs(state.lastOwnerContactAt)
  const waitHours = Number.isFinite(lastContactMs) && lastContactMs < now
    ? Math.round(effectiveWaitingHours(state, lastContactMs, now) * 10) / 10
    : 0
  const likedKinks = Object.entries(state.kinkPreferences || {})
    .filter(([, v]) => ['fond', 'shy_like', 'liked'].includes(v))
    .map(([k]) => k)
  const likedPositions = Object.entries(state.positionPreferences || {})
    .filter(([, v]) => ['fond', 'shy_like', 'liked'].includes(v))
    .map(([k]) => k)
  return {
    capturedAt: iso(now),
    intimacyTendency: Math.round(Number(state.intimacyTendency ?? state.lewdness ?? 0)),
    desire: Math.round(Number(state.desire ?? 0)),
    loneliness: Math.round(Number(state.loneliness ?? 0)),
    phase: clean(state.phase || 'calm', 40),
    sessions: Number(state.stats?.sessions || 0),
    selfPlay: Number(state.stats?.selfPlay || 0),
    orgasms: Number(state.stats?.orgasms || 0),
    creampie: Number(state.stats?.creampie || 0),
    lactationActive: Boolean(state.body?.lactation?.active),
    likedKinks,
    likedPositions,
    penaltyLevel: Number(state.penalty?.level || 0),
    penaltyLabel: clean(state.penalty?.label || '', 60),
    effectiveWaitingHours: waitHours,
    healingDebt: Math.round(Number(state.healingDebt || 0) * 10) / 10,
    beliefs: {
      trust: Math.round(Number(beliefs.trust?.score ?? 70)),
      responsiveness: Math.round(Number(beliefs.responsiveness?.score ?? 68)),
      security: Math.round(Number(beliefs.security?.score ?? 70)),
      intimacySafety: Math.round(Number(beliefs.intimacySafety?.score ?? 66)),
    },
  }
}
