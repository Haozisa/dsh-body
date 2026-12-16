/**
 * Read-only, deterministic personality trait projection.
 * Converts verified, active selfGrowth entries into 5 neutral bipolar spectrums
 * and concrete interest tags with zero extra LLM calls.
 *
 * Strictly one-way UI telemetry: NEVER injected back into system prompts.
 */
import { bodyCatalystSnapshot } from './body-evidence.js'

export const TRAIT_DIMENSIONS = Object.freeze([
  {
    id: 'expression_style',
    label: '表达风格',
    leftLabel: '含蓄委婉',
    rightLabel: '直率坦诚',
    description: '表达喜好、在意与边界时，偏向留白委婉还是直接坦率。',
  },
  {
    id: 'interaction_rhythm',
    label: '互动节奏',
    leftLabel: '安静呼应',
    rightLabel: '主动发起',
    description: '相处中偏向安静接住话题，还是主动分享与挑起交流。',
  },
  {
    id: 'autonomy_boundary',
    label: '主见边界',
    leftLabel: '顺应配合',
    rightLabel: '坚持主见',
    description: '出现不同看法或节奏冲突时，偏向迁就照顾还是守住自身立场。',
  },
  {
    id: 'closeness_posture',
    label: '亲近姿态',
    leftLabel: '礼貌留白',
    rightLabel: '放松亲近',
    description: '面对主人时的心理距离，偏向保持分寸还是卸下防备自然贴近。',
  },
  {
    id: 'emotional_coping',
    label: '情绪应对',
    leftLabel: '敏感外露',
    rightLabel: '沉着消化',
    description: '遇到波折、吃醋或委屈时，偏向直接外露情绪还是内部消化沟通。',
  },
])

export const TRAIT_DIMENSION_IDS = Object.freeze(TRAIT_DIMENSIONS.map((d) => d.id))

export const BAND_LABELS = Object.freeze({
  observing: '仍在观察',
  divergent: '情境分化',
  far_left: '明显偏左',
  slightly_left: '略偏左端',
  balanced: '居中均衡',
  slightly_right: '略偏右端',
  far_right: '明显偏右',
})

export const EVIDENCE_STATUS_LABELS = Object.freeze({
  observing: '仍在观察',
  tentative: '待观察线索',
  supported: '有一定依据',
  established: '多次得到支持',
  divergent: '存在反例或分化',
})

const STAGE_WEIGHT = {
  tentative: 0.35,
  trying: 0.65,
  established: 1.35,
  inherited: 0.4,
}

export function normalizeTraitSignals(signals) {
  if (!Array.isArray(signals)) return []
  const out = []
  const seen = new Set()
  for (const s of signals) {
    if (!s || typeof s !== 'object') continue
    const dimension = String(s.dimension || '').trim()
    const direction = String(s.direction || '').trim()
    if (!TRAIT_DIMENSION_IDS.includes(dimension)) continue
    if (!['left', 'right', 'balanced'].includes(direction)) continue
    if (seen.has(dimension)) continue
    seen.add(dimension)
    const intensity = s.intensity === 'strong' ? 'strong' : 'moderate'
    const reason = String(s.reason || '').trim().slice(0, 240)
    out.push({ dimension, direction, intensity, reason })
    if (out.length >= 2) break
  }
  return out
}

export function normalizeInterestTags(tags) {
  if (!Array.isArray(tags)) return []
  const out = []
  const seen = new Set()
  for (const raw of tags) {
    const tag = String(raw || '').trim().slice(0, 24)
    if (!tag || seen.has(tag)) continue
    seen.add(tag)
    out.push(tag)
    if (out.length >= 4) break
  }
  return out
}

function bandForScore(score, dim) {
  if (score <= -1.1) return { band: 'far_left', bandText: `偏${dim.leftLabel}` }
  if (score <= -0.35) return { band: 'slightly_left', bandText: `略偏${dim.leftLabel}` }
  if (score >= 1.1) return { band: 'far_right', bandText: `偏${dim.rightLabel}` }
  if (score >= 0.35) return { band: 'slightly_right', bandText: `略偏${dim.rightLabel}` }
  return { band: 'balanced', bandText: '居中均衡' }
}

function bandPosition(band) {
  switch (band) {
    case 'far_left': return 14
    case 'slightly_left': return 32
    case 'balanced': return 50
    case 'slightly_right': return 68
    case 'far_right': return 86
    default: return null
  }
}

function hasSupportingTrial(entry) {
  const ver = Number(entry?.version || 1)
  return Array.isArray(entry?.trials) && entry.trials.some((t) => Number(t?.version || 1) === ver && t?.outcome === 'supports')
}

/**
 * Pure deterministic projection from reconciled experience entries + Body catalysts.
 */
export function projectPersonalityTraits(state, growthView, now = Date.now()) {
  const entries = Array.isArray(growthView?.entries) ? growthView.entries : []
  const activeEntries = entries.filter(
    (e) =>
      ['inherited', 'tentative', 'trying', 'established'].includes(e.stage) &&
      e.memoryReady !== false
  )

  const buckets = Object.fromEntries(
    TRAIT_DIMENSIONS.map((d) => [d.id, { leftWeight: 0, rightWeight: 0, balancedWeight: 0, establishedCount: 0, supportedCount: 0, tentativeCount: 0, evidence: [], latestAt: null }])
  )
  const interestMap = new Map()

  for (const entry of activeEntries) {
    const isEstablished = entry.stage === 'established'
    const isSupported = !isEstablished && entry.stage === 'trying' && hasSupportingTrial(entry)
    const effectiveStage = isEstablished ? 'established' : isSupported ? 'trying' : 'tentative'
    const baseWeight = STAGE_WEIGHT[effectiveStage] || 0
    const signals = normalizeTraitSignals(entry.traitSignals)
    for (const sig of signals) {
      const b = buckets[sig.dimension]
      if (!b) continue
      const mult = sig.intensity === 'strong' ? 1.25 : 1
      const w = baseWeight * mult
      if (sig.direction === 'left') b.leftWeight += w
      else if (sig.direction === 'right') b.rightWeight += w
      else b.balancedWeight += w

      if (isEstablished) b.establishedCount += 1
      else if (isSupported) b.supportedCount += 1
      else b.tentativeCount += 1

      if (!b.latestAt || Date.parse(entry.updatedAt || '') > Date.parse(b.latestAt || '')) {
        b.latestAt = entry.updatedAt || null
      }
      b.evidence.push({
        growthId: entry.id,
        title: entry.title,
        stage: entry.stage,
        stageLabel: entry.stageLabel,
        direction: sig.direction,
        intensity: sig.intensity,
        reason: sig.reason || entry.understanding,
        updatedAt: entry.updatedAt,
        sourceCount: (entry.sources || []).length,
      })
    }

    for (const tag of normalizeInterestTags(entry.interestTags)) {
      const existing = interestMap.get(tag) || {
        tag,
        status: 'observing',
        growthIds: [],
        updatedAt: entry.updatedAt || null,
      }
      existing.growthIds.push(entry.id)
      if (isEstablished) existing.status = 'established'
      else if (isSupported && existing.status !== 'established') existing.status = 'supported'
      if (!existing.updatedAt || Date.parse(entry.updatedAt || '') > Date.parse(existing.updatedAt || '')) {
        existing.updatedAt = entry.updatedAt || null
      }
      interestMap.set(tag, existing)
    }
  }

  const dimensions = TRAIT_DIMENSIONS.map((dim) => {
    const b = buckets[dim.id]
    const totalWeight = b.leftWeight + b.rightWeight + b.balancedWeight
    if (!b.evidence.length || totalWeight <= 0) {
      return {
        ...dim,
        band: 'observing',
        bandText: '仍在观察',
        position: null,
        spread: null,
        status: 'observing',
        statusLabel: EVIDENCE_STATUS_LABELS.observing,
        conflict: false,
        updatedAt: null,
        evidence: [],
      }
    }

    // Only tentative signals with no verified trying/established support stay in observing band
    const verifiedWeight = b.establishedCount + b.supportedCount
    if (verifiedWeight === 0) {
      return {
        ...dim,
        band: 'observing',
        bandText: '待进一步验证',
        position: null,
        spread: null,
        status: 'tentative',
        statusLabel: EVIDENCE_STATUS_LABELS.tentative,
        conflict: false,
        updatedAt: b.latestAt,
        evidence: b.evidence,
      }
    }

    // Do not average opposing strong signals into a fake "balanced" midpoint
    const hasConflict = b.leftWeight >= 0.65 && b.rightWeight >= 0.65
    if (hasConflict) {
      return {
        ...dim,
        band: 'divergent',
        bandText: '情境分化（两端均有依据）',
        position: null,
        spread: 'wide',
        status: 'divergent',
        statusLabel: EVIDENCE_STATUS_LABELS.divergent,
        conflict: true,
        leftCount: b.evidence.filter((e) => e.direction === 'left').length,
        rightCount: b.evidence.filter((e) => e.direction === 'right').length,
        updatedAt: b.latestAt,
        evidence: b.evidence,
      }
    }

    const netScore = b.rightWeight - b.leftWeight
    const { band, bandText } = bandForScore(netScore, dim)
    const status = b.establishedCount > 0 ? 'established' : 'supported'
    return {
      ...dim,
      band,
      bandText,
      position: bandPosition(band),
      spread: status === 'established' ? 'narrow' : 'medium',
      status,
      statusLabel: EVIDENCE_STATUS_LABELS[status],
      conflict: false,
      updatedAt: b.latestAt,
      evidence: b.evidence,
    }
  })

  return {
    version: 1,
    readOnlyTelemetry: true,
    dimensions,
    interests: [...interestMap.values()].slice(0, 12),
    catalysts: bodyCatalystSnapshot(state, now),
    verificationState: growthView?.memoryLink?.status || 'pending',
  }
}
