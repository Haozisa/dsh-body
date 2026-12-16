import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {
  effectiveTokensFromUsage,
  extractSessionEventUsage,
  recordSessionEventUsage,
  readNativeUsageToday,
  todayUsage,
} from '../lib/usage-rewards.js'

test('有效 Token 按未命中缓存输入 + 输出计算，不计入 cacheReadTokens', () => {
  assert.equal(effectiveTokensFromUsage({ inputTokens: 800, outputTokens: 450, cacheReadTokens: 20000 }), 1250)
  assert.equal(effectiveTokensFromUsage({ uncachedInputTokens: 300, outputTokens: 200, cacheReadTokens: 9000 }), 500)
  assert.equal(effectiveTokensFromUsage(null), 0)
})

test('原生 DSH session/event 记账：支持 assistant/message 与 stream usage，同 turn+step 幂等不重复叠加', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'body-usage-'))
  try {
    const ledger = path.join(tmp, 'token-usage-ledger.json')
    const now = Date.parse('2026-12-15T12:00:00+08:00')
    const session = { id: 'sess-1' }

    // 1. attempt stream chunk
    const ok1 = recordSessionEventUsage(ledger, session, {
      type: 'assistant/attempt',
      seq: 10,
      ts: now,
      data: { turn: 1, step: 1, stream: [{ type: 'text-delta', text: 'hi' }, { type: 'usage', usage: { inputTokens: 700, outputTokens: 300, cacheReadTokens: 5000 } }] },
    }, now)
    assert.equal(ok1, true)

    // 2. final assistant/message for same turn+step overwrites rather than doubles
    const ok2 = recordSessionEventUsage(ledger, session, {
      type: 'assistant/message',
      seq: 11,
      ts: now + 1000,
      data: { turn: 1, step: 1, usage: { inputTokens: 700, outputTokens: 500, cacheReadTokens: 5000 } },
    }, now)
    assert.equal(ok2, true)

    // 3. second step in another session
    recordSessionEventUsage(ledger, { id: 'sess-2' }, {
      type: 'assistant/message',
      seq: 3,
      ts: now + 2000,
      data: { turn: 1, step: 1, usage: { inputTokens: 1200, outputTokens: 600, cacheReadTokens: 10000 } },
    }, now)

    // 4. autonomous room run usage (today + yesterday)
    const roomRuns = [
      { id: 'room-today', at: new Date(now).toISOString(), usage: { inputTokens: 600, outputTokens: 400, cacheReadTokens: 8000 } },
      { id: 'room-yesterday', at: new Date(now - 86400000).toISOString(), usage: { inputTokens: 9000, outputTokens: 1000 } },
    ]

    const native = readNativeUsageToday(ledger, roomRuns, now)
    assert.equal(native.sessionTokens, 1200 + 1800)
    assert.equal(native.roomTokens, 1000)
    assert.equal(native.effectiveTokens, 4000)

    // Standalone DSH without QQ or .dshw-usage.json gets full 1:1 effective tokens (4K -> 4 tickets)
    const summary = todayUsage(path.join(tmp, 'no-surfcore'), now, tmp, {
      nativeLedgerFile: ledger,
      roomRuns,
      includeExternal: false,
    })
    assert.equal(summary.effectiveTokens, 4000)
    assert.equal(summary.source, 'dsh-native')
    assert.equal(summary.estimated, false)
    assert.equal(summary.dshConversionRate, 1)
    assert.equal(Math.floor(summary.effectiveTokens / 1000), 4)
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true })
  }
})

test('extractSessionEventUsage 忽略非助手事件或无有效用量事件', () => {
  assert.equal(extractSessionEventUsage({ id: 's' }, { type: 'user/message', data: {} }), null)
  assert.equal(extractSessionEventUsage({ id: 's' }, { type: 'assistant/message', data: { usage: { inputTokens: 0, outputTokens: 0, cacheReadTokens: 5000 } } }), null)
})
