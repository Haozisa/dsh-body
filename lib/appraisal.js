/**
 * Stage 1 & 2: Appraisal schema, deterministic validation, and idempotent commit.
 * Facts & constraints are owned by deterministic code; interpretation & choice come from model Appraisal.
 */

export const PROPOSED_ACTIONS = Object.freeze([
  'wait',
  'room_activity',
  'private_contact',
  'diary_reflection',
])

export const INTERPRETATION_SOURCES = Object.freeze([
  'guess',
  'owner_claim',
  'verified',
])

export const APPRAISAL_SCOPES = Object.freeze([
  'owner-private',
  'xi-room',
])

const FORBIDDEN_KEYS = new Set([
  'permissions',
  'maxPerDay',
  'contactDailyLimit',
  'ownerQQ',
  'tools',
  'toolConfig',
])

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, Number(v) || 0))

export function computeTriggerFingerprint(state, shared = null, now = Date.now()) {
  const s = state || {}
  const pendingIds = (Array.isArray(s.sharedInteractions) ? s.sharedInteractions : [])
    .filter((it) => it.status === 'received' || it.status === 'presented')
    .map((it) => it.id)
    .sort()
  const scene = shared?.scene || s.contactPolicy?.scene || {}
  const payload = {
    phase: s.phase || 'stirring',
    lastOwnerContactAt: s.lastOwnerContactAt || null,
    lastInvitationDeliveredAt: s.lastInvitationDeliveredAt || null,
    pendingIds,
    lactationContact: s.lactationContact?.status==='pending'?s.lactationContact.id:null,
    sceneKind: scene.kind || 'idle',
    sceneUpdatedAt: Number(scene.updatedAt || 0),
    deferExpired: Boolean(scene.deferUntil && now >= Number(scene.deferUntil)),
  }
  const str = JSON.stringify(payload)
  // Lightweight deterministic hash (no node:crypto dependency needed in pure module)
  let h = 2166136261
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return {
    fingerprint: 'fp-' + (h >>> 0).toString(16),
    payload,
  }
}

export function findReusableDecision(state, fingerprint, now = Date.now()) {
  const list = Array.isArray(state?.appraisalDecisions) ? state.appraisalDecisions : []
  for (const d of list) {
    if (!d || d.triggerFingerprint !== fingerprint) continue
    const exp = Date.parse(d.expiresAt || '') || 0
    if (exp > now && d.proposedAction?.type === 'wait') {
      return { reusable: true, decision: d }
    }
  }
  return { reusable: false, decision: null }
}

export function buildAppraisalContext(state, { triggerEventIds = [], now = Date.now() } = {}) {
  const s = state || {}
  const interactions = Array.isArray(s.sharedInteractions) ? s.sharedInteractions : []
  const pendingNotes = interactions
    .filter((it) => it.status === 'received' || it.status === 'presented')
    .slice(-5)
    .map((it) => ({
      id: it.id,
      action: it.action,
      label: it.label,
      text: it.text || '',
      at: it.at,
      status: it.status,
    }))
  return {
    now,
    stateRevision: Number(s.revision || 0),
    phase: s.phase || 'stirring',
    desire: Math.round(Number(s.desire || 0)),
    loneliness: Math.round(Number(s.loneliness || 0)),
    lewdness: Math.round(Number(s.lewdness ?? s.intimacyTendency ?? 25)),
    beliefs: s.relationshipBeliefs || {},
    pendingInteractions: pendingNotes,
    recentInterpretations: (Array.isArray(s.eventInterpretations) ? s.eventInterpretations : []).slice(0, 4),
    triggerEventIds: Array.isArray(triggerEventIds) ? triggerEventIds : [],
  }
}

export function validateAppraisal(raw, { state, validEventIds = null, validEventsMap = null, now = Date.now() } = {}) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'APPRAISAL_INVALID_OBJECT' }
  }
  for (const fk of FORBIDDEN_KEYS) {
    if (fk in raw) return { ok: false, error: `APPRAISAL_FORBIDDEN_FIELD:${fk}` }
  }
  const decisionId = String(raw.decisionId || '').trim()
  if (!decisionId || decisionId.length > 120) {
    return { ok: false, error: 'APPRAISAL_INVALID_DECISION_ID' }
  }
  if (raw.basedOnStateRevision !== undefined && state?.revision !== undefined) {
    if (Number(raw.basedOnStateRevision) !== Number(state.revision)) {
      return { ok: false, error: 'APPRAISAL_STALE_REVISION' }
    }
  }
  const expiresAt = raw.expiresAt ? (typeof raw.expiresAt === 'number' ? raw.expiresAt : Date.parse(raw.expiresAt)) : (now + 3600000)
  if (!Number.isFinite(expiresAt) || expiresAt <= now) {
    return { ok: false, error: 'APPRAISAL_EXPIRED' }
  }
  const scope = String(raw.scope || 'owner-private')
  if (!APPRAISAL_SCOPES.includes(scope)) {
    return { ok: false, error: 'APPRAISAL_INVALID_SCOPE' }
  }
  const actionObj = raw.proposedAction && typeof raw.proposedAction === 'object' ? raw.proposedAction : null
  if (!actionObj || !PROPOSED_ACTIONS.includes(String(actionObj.type || ''))) {
    return { ok: false, error: 'APPRAISAL_INVALID_ACTION' }
  }

  const undoneIds = new Set(
    (Array.isArray(state?.activityLog) ? state.activityLog : [])
      .filter((x) => x.status === 'undone')
      .map((x) => x.id),
  )

  const observations = Array.isArray(raw.observations) ? raw.observations.slice(0, 8) : []
  for (const obs of observations) {
    const eid = String(obs?.eventId || '').trim()
    if (!eid) return { ok: false, error: 'APPRAISAL_OBSERVATION_MISSING_EVENT_ID' }
    if (undoneIds.has(eid)) return { ok: false, error: `APPRAISAL_OBSERVATION_UNDONE:${eid}` }
    if (validEventIds && !validEventIds.has(eid)) {
      return { ok: false, error: `APPRAISAL_OBSERVATION_UNKNOWN:${eid}` }
    }
  }

  const interpretations = Array.isArray(raw.interpretations) ? raw.interpretations.slice(0, 6) : []
  const cleanInterps = []
  for (const it of interpretations) {
    const src = String(it?.source || 'guess')
    if (!INTERPRETATION_SOURCES.includes(src)) {
      return { ok: false, error: `APPRAISAL_INVALID_INTERP_SOURCE:${src}（source 仅允许 guess / owner_claim / verified）` }
    }
    const eid = it?.eventId ? String(it.eventId).trim().slice(0, 120) : null
    const text = String(it?.text || it?.guess || '').trim().slice(0, 240)
    if (!text) continue
    if (src === 'verified') {
      if (!eid || !validEventIds || !validEventIds.has(eid) || undoneIds.has(eid)) {
        return { ok: false, error: `APPRAISAL_UNVERIFIED_CLAIM:${eid || 'missing'}` }
      }
      // Strict one-way containment: verified text must be a verbatim quote/substring of real event content (no fabricated extensions!)
      const evRecord = validEventsMap instanceof Map ? validEventsMap.get(eid) : null
      const evContent = String(evRecord?.text || evRecord?.evidence || evRecord?.summary || '').trim()
      if (!evContent || !evContent.includes(text)) {
        return { ok: false, error: `APPRAISAL_UNVERIFIED_CONTENT:${eid}` }
      }
    }
    cleanInterps.push({
      id: String(it?.id || `${decisionId}-${cleanInterps.length}`).slice(0, 120),
      eventId: eid,
      source: src,
      attribution: String(it?.attribution || 'uncertain').slice(0, 40),
      guess: text,
      confidence: clamp(it?.confidence ?? 0.5, 0, 1),
      needsInfo: String(it?.needsInfo || '').slice(0, 160),
    })
  }

  const emotionSummary = raw.emotionSummary && typeof raw.emotionSummary === 'object'
    ? {
        label: String(raw.emotionSummary.label || '').trim().slice(0, 40),
        valence: raw.emotionSummary.valence !== undefined ? clamp(raw.emotionSummary.valence, 0, 100) : undefined,
        arousal: raw.emotionSummary.arousal !== undefined ? clamp(raw.emotionSummary.arousal, 0, 100) : undefined,
        reason: String(raw.emotionSummary.reason || '').trim().slice(0, 180),
      }
    : null

  return {
    ok: true,
    value: {
      decisionId,
      triggerFingerprint: raw.triggerFingerprint ? String(raw.triggerFingerprint).slice(0, 64) : null,
      triggerEventIds: (Array.isArray(raw.triggerEventIds) ? raw.triggerEventIds : []).map((x) => String(x).slice(0, 120)).slice(0, 10),
      createdAt: new Date(now).toISOString(),
      basedOnStateRevision: Number(state?.revision || 0),
      sceneRevision: raw.sceneRevision !== undefined ? Number(raw.sceneRevision) : null,
      scope,
      observations: observations.map((o) => ({ eventId: String(o.eventId), summary: String(o.summary || '').slice(0, 180) })),
      interpretations: cleanInterps,
      emotionSummary,
      motives: (Array.isArray(raw.motives) ? raw.motives : []).map((m) => String(m).slice(0, 80)).slice(0, 5),
      proposedAction: {
        type: String(actionObj.type),
        targetId: actionObj.targetId ? String(actionObj.targetId).slice(0, 120) : null,
        summary: String(actionObj.summary || '').slice(0, 200),
      },
      confidence: clamp(raw.confidence ?? 0.6, 0, 1),
      expiresAt: new Date(expiresAt).toISOString(),
      status: 'committed',
    },
  }
}

export function commitAppraisal(state, validated, now = Date.now()) {
  const next = structuredClone(state)
  const list = Array.isArray(next.appraisalDecisions) ? next.appraisalDecisions : []
  const existingIdx = list.findIndex((d) => d.decisionId === validated.decisionId)
  if (existingIdx >= 0) {
    const existing = list[existingIdx]
    const exp = Date.parse(existing.expiresAt || '') || 0
    const isExpiredWait = exp <= now && existing.proposedAction?.type === 'wait'
    if (!isExpiredWait) {
      return { state: next, duplicate: true, decision: existing }
    }
    // Supersede expired wait decision cleanly instead of getting stuck on duplicate ID
    list.splice(existingIdx, 1)
  }

  const iso = new Date(now).toISOString()
  next.appraisalDecisions = [validated, ...list].slice(0, 20)

  // Merge model interpretations (keeping explicit source: guess / owner_claim / verified)
  if (validated.interpretations.length) {
    const curInterps = Array.isArray(next.eventInterpretations) ? [...next.eventInterpretations] : []
    for (const it of validated.interpretations) {
      const idx = curInterps.findIndex((x) => x.id === it.id)
      const entry = {
        id: it.id,
        eventType: 'appraisal',
        fact: it.eventId ? `关联事件 ${it.eventId}` : '模型情境理解',
        attribution: it.attribution,
        source: it.source,
        guess: it.guess,
        confidence: it.source === 'verified' ? 'confirmed' : (it.source === 'owner_claim' ? 'revised' : 'tentative'),
        numericConfidence: it.confidence,
        needsInfo: it.needsInfo,
        reason: it.source === 'owner_claim' ? '主人自述' : (it.source === 'verified' ? '已核实事实' : '模型暂定猜测'),
        at: iso,
        revisedAt: it.source === 'owner_claim' ? iso : null,
      }
      if (idx >= 0) curInterps[idx] = { ...curInterps[idx], ...entry }
      else curInterps.unshift(entry)
    }
    next.eventInterpretations = curInterps.slice(0, 24)
  }

  // Update mood softly from appraisal emotionSummary without overwriting long-term personality
  if (validated.emotionSummary?.label) {
    const prevMood = next.mood || { current: 'calm_happy', label: '心情舒畅', valence: 72, arousal: 35, history: [] }
    next.mood = {
      ...prevMood,
      label: validated.emotionSummary.label,
      valence: validated.emotionSummary.valence ?? prevMood.valence,
      arousal: validated.emotionSummary.arousal ?? prevMood.arousal,
      reason: validated.emotionSummary.reason || prevMood.reason,
      source: 'appraisal',
      appraisalDecisionId: validated.decisionId,
      appraisalExpiresAt: validated.expiresAt,
      reasonAt: iso,
      updatedAt: iso,
      history: [{
        mood: prevMood.current,
        label: validated.emotionSummary.label,
        reason: validated.emotionSummary.reason || '情境理解更新',
        at: iso,
      }, ...(prevMood.history || [])].slice(0, 15),
    }
  }

  // Submission alone only marks interactions as presented, never responded; real delivery/execution transitions to responded.
  if (Array.isArray(next.sharedInteractions) && validated.triggerEventIds.length) {
    const refSet = new Set(validated.triggerEventIds)
    next.sharedInteractions = next.sharedInteractions.map((si) => {
      if (refSet.has(si.id) && si.status === 'received') {
        return {
          ...si,
          status: 'presented',
          presentedAt: si.presentedAt || iso,
        }
      }
      return si
    })
  }

  next.updatedAt = iso
  return { state: next, duplicate: false, decision: validated }
}

export function markInteractionsResponded(state, interactionIds = [], now = Date.now()) {
  const next = structuredClone(state)
  const refSet = new Set(Array.isArray(interactionIds) ? interactionIds : [])
  if (!refSet.size || !Array.isArray(next.sharedInteractions)) return next
  const iso = new Date(now).toISOString()
  next.sharedInteractions = next.sharedInteractions.map((si) => {
    if (refSet.has(si.id) && (si.status === 'received' || si.status === 'presented')) {
      return { ...si, status: 'responded', respondedAt: iso }
    }
    return si
  })
  return next
}

/** Strict receipt binding: only marks interactions responded if receipt's runId/decisionId/intentId explicitly matches a bound signal or non-expired decision. */
export function reconcileOutboundReceipt(state, receipt, now = Date.now()) {
  const unmatched = { state, matchedIds: [], matchedPending: false, matchedDecision: false }
  if (!receipt || !Number.isFinite(Date.parse(receipt.sentAt || ''))) return unmatched
  const transportIds = [receipt.intentId, receipt.runId].filter(Boolean).map(String)
  const decisionId = receipt.decisionId ? String(receipt.decisionId) : null
  if (!transportIds.length && !decisionId) return unmatched
  const pending = state?.pendingBodySignal
  if (pending) {
    // A decision can be reused across attempts. The concrete attempt ID takes priority.
    const pendingRunId = pending.runId ? String(pending.runId) : null
    if (decisionId && pending.decisionId && decisionId !== String(pending.decisionId)) return unmatched
    const matched = pendingRunId && transportIds.length
      ? transportIds.includes(pendingRunId)
      : decisionId && decisionId === pending.decisionId && (!pendingRunId || pendingRunId === pending.decisionId)
    if (!matched) return unmatched
    const matchedIds = Array.isArray(pending.interactionIds) ? pending.interactionIds : []
    return { state: markInteractionsResponded(state, matchedIds, now), matchedIds, matchedPending: true, matchedDecision: false }
  }
  const dec = (Array.isArray(state?.appraisalDecisions) ? state.appraisalDecisions : []).find((d) =>
    (decisionId ? d.decisionId === decisionId : transportIds.includes(d.runId || d.decisionId)) &&
    (!d.runId || !transportIds.length || transportIds.includes(String(d.runId))) &&
    d.proposedAction?.type === 'private_contact' &&
    (Date.parse(d.expiresAt || '') || 0) > now,
  )
  if (!dec) return unmatched
  const matchedIds = Array.isArray(dec.triggerEventIds) ? dec.triggerEventIds : []
  return { state: markInteractionsResponded(state, matchedIds, now), matchedIds, matchedPending: false, matchedDecision: true }
}

/** Strict purpose-result binding: requires intentId / runId (never timestamp alone) to clear pendingBodySignal. */
export function reconcileBodyPurposeResult(state, purposeRes, { fingerprint = null } = {}) {
  const pending = state?.pendingBodySignal
  if (!pending || !purposeRes?.at) return { state, matched: false }
  const prAt = Date.parse(purposeRes.at)
  if (!Number.isFinite(prAt) || prAt <= Date.parse(state.lastBodyPurposeResultAt || '1970-01-01')) {
    return { state, matched: false }
  }
  const pendingRunId = pending.runId ? String(pending.runId) : null
  const pendingDecisionId = pending.decisionId ? String(pending.decisionId) : null
  const resIntentId = purposeRes.intentId ? String(purposeRes.intentId) : null
  const resRunId = purposeRes.runId ? String(purposeRes.runId) : null
  const resDecisionId = purposeRes.decisionId ? String(purposeRes.decisionId) : null

  let idMatched = false
  if (pendingRunId && (resIntentId || resRunId)) {
    if (resIntentId) {
      idMatched = (resIntentId === pendingRunId || resRunId === pendingRunId)
    } else if (resRunId === pendingRunId) {
      idMatched = true
    } else if (pendingDecisionId && pendingRunId === pendingDecisionId && resDecisionId === pendingDecisionId) {
      idMatched = true
    }
  } else if (pendingDecisionId && resDecisionId && (!pendingRunId || pendingRunId === pendingDecisionId)) {
    idMatched = (resDecisionId === pendingDecisionId)
  }
  if (!idMatched) return { state, matched: false }

  const next = structuredClone(state)
  next.lastBodyPurposeResult = {
    result: purposeRes.result,
    label: purposeRes.label || '',
    reason: purposeRes.reason || '',
    decisionId: resDecisionId || pendingDecisionId,
    intentId: resIntentId || null,
    runId: resRunId || pendingRunId,
    at: purposeRes.at,
  }
  next.lastBodyPurposeResultAt = purposeRes.at
  next.pendingBodySignal = null
  if (purposeRes.result === 'waiting') {
    next.bodyWaitCooldown = {
      triggerFingerprint: pending.triggerFingerprint || fingerprint || null,
      until: new Date(prAt + 2 * 3600000).toISOString(),
      decisionId: resDecisionId || pendingDecisionId,
      intentId: resIntentId || pendingRunId,
      reason: purposeRes.reason || '自主等待',
    }
  } else if (purposeRes.result === 'failed') {
    next.bodyFailBackoffUntil = new Date(prAt + 60 * 60000).toISOString()
  }
  return { state: next, matched: true }
}
