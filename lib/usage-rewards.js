import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { randomUUID } from 'node:crypto'

const read = (p) => { try { return fs.readFileSync(p, 'utf8') } catch { return '' } }
const day = (t) => new Date(Number(t) + 8 * 3600000).toISOString().slice(0, 10)

export function effectiveTokensFromUsage(usage) {
  if (!usage || typeof usage !== 'object') return 0
  const uncachedIn = Math.max(0, Number(usage.inputTokens ?? usage.uncachedInputTokens ?? usage.cacheMiss) || 0)
  const out = Math.max(0, Number(usage.outputTokens ?? usage.output) || 0)
  return Math.round(uncachedIn + out)
}

function lastStreamUsage(stream) {
  if (!Array.isArray(stream)) return undefined
  for (let i = stream.length - 1; i >= 0; i--) {
    const chunk = stream[i]
    if (chunk && chunk.type === 'usage' && chunk.usage) return chunk.usage
  }
  return undefined
}

export function extractSessionEventUsage(session, event) {
  if (!event || (event.type !== 'assistant/message' && event.type !== 'assistant/attempt')) return null
  const data = event.data && typeof event.data === 'object' ? event.data : {}
  const usage = event.type === 'assistant/message' && data.usage !== undefined
    ? data.usage
    : lastStreamUsage(data.stream)
  if (!usage || typeof usage !== 'object') return null
  const effectiveTokens = effectiveTokensFromUsage(usage)
  if (effectiveTokens <= 0) return null
  const sid = String(session?.id || data.sessionId || 'session')
  const key = data.turn != null && data.step != null
    ? `s:${sid}:t${data.turn}:p${data.step}`
    : event.seq != null
      ? `s:${sid}:seq${event.seq}`
      : `s:${sid}:id${String(event.id || randomUUID())}`
  const at = Number.isFinite(Number(event.ts)) ? Number(event.ts) : Date.now()
  return { key, effectiveTokens, at }
}

function readLedger(file) {
  if (!file) return { version: 1, days: {} }
  try {
    const raw = JSON.parse(read(file))
    if (raw && raw.version === 1 && raw.days && typeof raw.days === 'object') return raw
  } catch {}
  return { version: 1, days: {} }
}

function writeLedger(file, doc) {
  if (!file) return
  try {
    fs.mkdirSync(path.dirname(file), { recursive: true })
    const tmp = `${file}.tmp-${randomUUID()}`
    try {
      fs.writeFileSync(tmp, JSON.stringify(doc))
      fs.renameSync(tmp, file)
    } finally {
      if (fs.existsSync(tmp)) fs.unlinkSync(tmp)
    }
  } catch {}
}

export function recordNativeUsageSample(file, sample, now = Date.now()) {
  if (!file || !sample || !sample.key || !(sample.effectiveTokens > 0)) return false
  const targetDay = day(Number.isFinite(sample.at) ? sample.at : now)
  const doc = readLedger(file)
  const bucket = doc.days[targetDay] && typeof doc.days[targetDay] === 'object' ? doc.days[targetDay] : {}
  if (bucket[sample.key] === sample.effectiveTokens) return false
  bucket[sample.key] = sample.effectiveTokens
  doc.days[targetDay] = bucket
  // Retain only the 3 most recent days to keep ledger compact
  const keys = Object.keys(doc.days).sort()
  while (keys.length > 3) delete doc.days[keys.shift()]
  writeLedger(file, doc)
  return true
}

export function recordSessionEventUsage(file, session, event, now = Date.now()) {
  try {
    const sample = extractSessionEventUsage(session, event)
    if (!sample) return false
    return recordNativeUsageSample(file, sample, now)
  } catch {
    return false
  }
}

export function readNativeUsageToday(file, roomRuns = [], now = Date.now()) {
  const today = day(now)
  const samples = new Map()
  const doc = readLedger(file)
  const bucket = doc.days[today]
  if (bucket && typeof bucket === 'object') {
    for (const [k, v] of Object.entries(bucket)) {
      const n = Number(v)
      if (Number.isFinite(n) && n > 0) samples.set(k, n)
    }
  }
  let sessionTokens = 0
  for (const v of samples.values()) sessionTokens += v

  let roomTokens = 0
  if (Array.isArray(roomRuns)) {
    for (const r of roomRuns) {
      if (!r || !r.usage) continue
      const t = typeof r.at === 'number' ? r.at : Date.parse(r.at)
      if (!Number.isFinite(t) || day(t) !== today) continue
      const eff = effectiveTokensFromUsage(r.usage)
      if (eff <= 0) continue
      const k = `room:${String(r.id || t)}`
      if (!samples.has(k)) {
        samples.set(k, eff)
        roomTokens += eff
      }
    }
  }
  const effectiveTokens = Math.round(sessionTokens + roomTokens)
  return { day: today, effectiveTokens, sessionTokens: Math.round(sessionTokens), roomTokens: Math.round(roomTokens), sampleCount: samples.size }
}

export function todayUsage(
  surfcoreRoot,
  now = Date.now(),
  home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh'),
  { nativeLedgerFile = '', roomRuns = [], includeExternal = true } = {},
) {
  const today = day(now)
  const native = nativeLedgerFile || (Array.isArray(roomRuns) && roomRuns.length)
    ? readNativeUsageToday(nativeLedgerFile, roomRuns, now)
    : { day: today, effectiveTokens: 0, sessionTokens: 0, roomTokens: 0, sampleCount: 0 }

  let bridge = 0
  let globalTotal = 0
  if (includeExternal) {
    const samples = new Map()
    let index = 0
    for (const line of read(path.join(surfcoreRoot, 'state/token-usage.jsonl')).split(/\r?\n/)) {
      if (!line.trim()) continue
      try {
        const x = JSON.parse(line), t = Number(x.t ?? x.ts)
        if (!Number.isFinite(t) || day(t) !== today || !x.b) continue
        const id = x.k === 'turn' ? [x.k, x.sid, x.turn, x.step, x.retry ?? 0].join(':') : x.k === 'base' ? 'base:' + x.sid : 'row:' + index++
        samples.set(id, Math.max(0, Number(x.b.cacheMiss) || 0) + Math.max(0, Number(x.b.output) || 0))
      } catch {}
    }
    bridge = [...samples.values()].reduce((a, b) => a + b, 0)
    const seen = new Set()
    try {
      const doc = JSON.parse(read(path.join(home, '.dshw-usage.json')))
      for (const x of doc.events || []) {
        const t = Number(x.ts)
        if (!Number.isFinite(t) || day(t) !== today || !Number.isFinite(Number(x.tokens)) || Number(x.tokens) <= 0) continue
        const id = String(x.id || [x.ts, x.model, x.tokens].join(':'))
        if (seen.has(id)) continue
        seen.add(id)
        globalTotal += Number(x.tokens)
      }
    } catch {}
  }

  // Global totals may include the bridge and native DSH sessions. Never add overlapping ledgers.
  const estimated = Math.floor(globalTotal * 0.1)
  const externalEffective = Math.round(Math.max(bridge, estimated))
  const effectiveTokens = Math.round(Math.max(native.effectiveTokens, externalEffective))
  const useNative = native.effectiveTokens > 0 && native.effectiveTokens >= externalEffective
  const source = useNative
    ? 'dsh-native'
    : estimated > bridge
      ? 'dsh-total-estimate'
      : bridge > 0
        ? 'surfcore'
        : nativeLedgerFile
          ? 'dsh-native-ready'
          : 'none'
  return {
    day: today,
    effectiveTokens,
    source,
    nativeEffectiveTokens: native.effectiveTokens,
    bridgeEffectiveTokens: Math.round(bridge),
    dshTotalTokens: Math.round(globalTotal),
    dshConversionRate: useNative ? 1 : 0.1,
    estimated: !useNative && estimated > bridge,
  }
}
