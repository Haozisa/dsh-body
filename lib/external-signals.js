import crypto from 'node:crypto'

export const MAX_EXTERNAL_SIGNALS = 24
export const DEFAULT_SIGNAL_TTL_MS = 6 * 3600000
export const MAX_SIGNAL_TTL_MS = 72 * 3600000

const ALLOWED_KINDS = new Set(['world_event', 'schedule', 'presence', 'ambient', 'note', 'custom'])

function cleanText(value, maxLen = 200) {
  return String(value ?? '').replace(/[\r\n\x00-\x1f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLen)
}

function parseTimestamp(value, fallbackMs) {
  if (value === undefined || value === null || value === '') return fallbackMs
  if (typeof value === 'number' && Number.isFinite(value)) return value
  const parsed = Date.parse(String(value))
  return Number.isFinite(parsed) ? parsed : fallbackMs
}

export function normalizeExternalSignal(input, now = Date.now()) {
  if (!input || typeof input !== 'object') {
    throw new Error('EXTERNAL_SIGNAL_INVALID：需要提供对象格式的外部线索')
  }
  const source = cleanText(input.source || 'external', 48)
  const rawKind = cleanText(input.kind || 'ambient', 32).toLowerCase()
  const kind = ALLOWED_KINDS.has(rawKind) ? rawKind : 'custom'
  const summary = cleanText(input.summary ?? input.text ?? '', 200)
  if (!summary) {
    throw new Error('EXTERNAL_SIGNAL_EMPTY：summary/text 不能为空')
  }
  const occurredMs = Math.min(now + 5 * 60000, parseTimestamp(input.occurredAt ?? input.at, now))
  const ttlRaw = Number(input.ttlMs)
  const ttlMs = Number.isFinite(ttlRaw) && ttlRaw > 0
    ? Math.min(MAX_SIGNAL_TTL_MS, Math.max(60000, Math.round(ttlRaw)))
    : DEFAULT_SIGNAL_TTL_MS
  const expiresMs = Math.max(now + 60000, occurredMs + ttlMs)
  const rawId = cleanText(input.eventId || input.id || '', 80)
  const id = rawId || ('ext-' + crypto.createHash('sha1').update(`${source}|${kind}|${occurredMs}|${summary}`).digest('hex').slice(0, 12))
  return {
    id,
    source,
    kind,
    summary,
    occurredAt: new Date(occurredMs).toISOString(),
    ingestedAt: new Date(now).toISOString(),
    expiresAt: new Date(expiresMs).toISOString(),
  }
}

export function pruneExternalSignals(state, now = Date.now()) {
  const list = Array.isArray(state?.externalSignals) ? state.externalSignals : []
  return list
    .filter((item) => item && typeof item === 'object' && item.summary && Date.parse(item.expiresAt || '') > now)
    .slice(-MAX_EXTERNAL_SIGNALS)
}

export function ingestExternalSignal(state, input, now = Date.now()) {
  const signal = normalizeExternalSignal(input, now)
  const current = pruneExternalSignals(state, now)
  const existing = current.find((item) => item.id === signal.id)
  if (existing) {
    return { state, duplicate: true, signal: existing, activeCount: current.length }
  }
  const nextList = [...current, signal]
    .sort((a, b) => Date.parse(a.occurredAt) - Date.parse(b.occurredAt))
    .slice(-MAX_EXTERNAL_SIGNALS)
  const nextState = { ...state, externalSignals: nextList }
  return { state: nextState, duplicate: false, signal, activeCount: nextList.length }
}

export function clearExternalSignals(state, { id = '', source = '' } = {}, now = Date.now()) {
  const current = pruneExternalSignals(state, now)
  const targetId = cleanText(id, 80)
  const targetSource = cleanText(source, 48)
  const kept = current.filter((item) => {
    if (targetId && item.id === targetId) return false
    if (targetSource && item.source === targetSource) return false
    if (!targetId && !targetSource) return false
    return true
  })
  return {
    state: { ...state, externalSignals: kept },
    removed: current.length - kept.length,
    activeCount: kept.length,
  }
}

export function activeExternalSignals(state, now = Date.now(), { limit = 4 } = {}) {
  const list = pruneExternalSignals(state, now)
  const cap = Math.max(1, Math.min(MAX_EXTERNAL_SIGNALS, Number(limit) || 4))
  return list.slice(-cap)
}
