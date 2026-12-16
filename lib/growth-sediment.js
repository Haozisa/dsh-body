/**
 * Stage 4: Long-term personality sedimentation & evidence audit.
 * Piggybacks on existing diary / memory consolidation turns; never runs background model loops,
 * never polarizes from unverified guesses or idle time without new external interactions.
 */

import {evidenceGate,SHIFT_ACTIVITIES,reconcileGrowthEvidence} from './personality-evidence.js'
const HOUR = 3600000

export function evaluateLongTermGrowth(state, { now = Date.now(), reason = 'diary_reflection' } = {}) {
  if(state.selfGrowth?.mode==='experience')return {state:structuredClone(state),changed:false,promoted:[],reason:'experience_led_model_review'}
  const next = structuredClone(state)
  Object.assign(next,reconcileGrowthEvidence(next,now))
  const iso = new Date(now).toISOString()

  const activeActs = (Array.isArray(next.activityLog) ? next.activityLog : [])
    .filter((a) => a && a.status !== 'undone')
  const respondedNotes = (Array.isArray(next.sharedInteractions) ? next.sharedInteractions : [])
    .filter((si) => si && (si.status === 'responded' || si.status === 'resolved'))

  // Only count real external interactions (not pure model guesses)
  const lastReflectMs = Date.parse(next.lastGrowthReflectionAt || '') || 0
  const newRealActs = activeActs.filter((a) => (Date.parse(a.at || '') || 0) > lastReflectMs)
  const newRealNotes = respondedNotes.filter((n) => (Date.parse(n.respondedAt || n.at || '') || 0) > lastReflectMs)

  if (newRealActs.length === 0 && newRealNotes.length === 0) {
    // No new external interactions -> do not polarize or invent growth from guesses/idle time
    next.lastGrowthReflectionAt = iso
    next.pendingGrowthReflection = null
    return { state: next, changed: false, promoted: [], reason: 'no_new_external_evidence' }
  }

  // Gather counter-example & repair context
  const conflicts = activeActs.filter((a) => a.activity === 'conflict')
  const repairs = activeActs.filter((a) => ['chat', 'tease', 'eat'].includes(a.activity) && conflicts.some((c) => Date.parse(a.at) > Date.parse(c.at)))

  const shifts = Array.isArray(next.behavioralShifts) ? [...next.behavioralShifts] : []
  const sediments = Array.isArray(next.personaSediments) ? [...next.personaSediments] : []
  const promoted = []

  const verifiedMap = new Map()
  for (const a of activeActs) {
    verifiedMap.set(a.id, { id: a.id, activity: a.activity, evidence: a.evidence || '', at: Date.parse(a.at || '') || 0 })
  }
  for (const n of respondedNotes) {
    verifiedMap.set(n.id, { id: n.id, activity: 'note', evidence: n.text || n.label || '', at: Date.parse(n.respondedAt || n.at || '') || 0 })
  }

  const SHIFT_ACTIVITY_MAP = {
    shift_open_talk: ['chat', 'watch_video', 'note'],
    shift_bold_affection: ['tease', 'chat'],
  }

  for (const sh of shifts) {
    if (!sh || !sh.id || sediments.some((sd) => sd.id === sh.id)) continue

    // Verify supporting evidence against real, non-undone events in state; compute count & span from actual events
    const supportingIds = Array.isArray(sh.supportingEventIds) ? sh.supportingEventIds : (Array.isArray(sh.sources)?sh.sources:[])
    const allowedActs = Array.isArray(sh.relatedActivities) ? sh.relatedActivities : (SHIFT_ACTIVITIES[sh.id] || null)
    const matchedById = new Map()
    if (supportingIds.length) {
      for (const sid of supportingIds) {
        const ev = verifiedMap.get(sid)
        if (ev && (!allowedActs || allowedActs.includes(ev.activity))) matchedById.set(ev.id, ev)
      }
    } else if (allowedActs) {
      for (const ev of verifiedMap.values()) {
        if (allowedActs.includes(ev.activity)) matchedById.set(ev.id, ev)
      }
    }
    const gate=evidenceGate(next,[...matchedById.keys()],{now,minimum:4,spanHours:48,activities:allowedActs})
    const matchedEvents=gate.events
    const realCount=gate.count,realSpanH=gate.spanHours

    // Requires >=4 actual verified matching events AND >=48h actual span between first and latest verified event
    if (gate.eligible) {
      const entry = {
        id: sh.id,
        text: sh.habitText,
        source: matchedEvents.slice(0, 4).map((e) => `${e.id}:${e.evidence}`).join('；'),
        supportingEventIds: matchedEvents.map((e) => e.id),
        evidenceStatus:'verified',
        stabilityCount: realCount,
        spanHours: Math.round(realSpanH),
        counterExampleCount: conflicts.length,
        repairCount: repairs.length,
        confidence: Math.min(0.95, 0.55 + realCount * 0.06),
        formedAt: iso,
        reflectionReason: reason,
        revisions: [{ at: iso, action: 'sedimented', note: reason }],
      }
      sediments.unshift(entry)
      promoted.push(entry)
    }
  }

  next.personaSediments = sediments.slice(0, 12)
  next.lastGrowthReflectionAt = iso
  next.pendingGrowthReflection = null
  next.updatedAt = iso

  return {
    state: next,
    changed: promoted.length > 0,
    promoted,
    evidenceSummary: {
      newRealActs: newRealActs.length,
      newRealNotes: newRealNotes.length,
      conflicts: conflicts.length,
      repairs: repairs.length,
    },
  }
}
