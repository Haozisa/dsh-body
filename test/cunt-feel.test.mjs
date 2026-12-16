import test from 'node:test'
import assert from 'node:assert/strict'
import {
  advance,
  settle,
  promptSection,
  describe,
  cuntReadiness,
  cuntSensitivityEffect,
  nextCuntSensitivity,
  recordCuntShift,
  cuntPromptHint,
} from '../lib/engine.js'
import { defaultState } from '../lib/store.js'

const HOUR = 3600000

test('湿润度作为准备状态与舒适度参考，不同档位清晰且不代表意愿', () => {
  const dry = cuntReadiness(12)
  assert.equal(dry.level, 'dry')
  assert.equal(dry.comfort, 'low')
  assert.match(dry.guidance, /润滑|放慢|暂缓/)

  const warm = cuntReadiness(40)
  assert.equal(warm.level, 'warming')
  assert.equal(warm.comfort, 'moderate')

  const ready = cuntReadiness(78)
  assert.equal(ready.level, 'ready')
  assert.equal(ready.comfort, 'high')
  assert.match(ready.guidance, /不等于想继续|自动同意/)
})

test('敏感度影响同一互动的体感强弱，且高敏感/高潮后会回落而不是一直上涨', () => {
  const mild = cuntSensitivityEffect(20, 3)
  const normal = cuntSensitivityEffect(45, 3)
  const over = cuntSensitivityEffect(90, 3)

  assert.ok(mild.effectiveIntensity < normal.effectiveIntensity)
  assert.ok(over.effectiveIntensity > normal.effectiveIntensity)
  assert.equal(over.band, 'over')
  assert.match(over.guidance, /放轻|维持|暂停/)

  // 高敏感 + 高潮后不再继续上涨，而是进入过载保护回落
  const afterPeak = nextCuntSensitivity(88, { intensity: 4, orgasms: 1, afterglow: true })
  assert.ok(afterPeak < 88, `expected sensitivity to cool down from 88, got ${afterPeak}`)

  // settle 集成验证：高敏感高潮后敏感度回落，并记录明显变化
  const now = Date.parse('2026-12-04T04:00:00Z') // 固定清醒时刻，避免夜间运行误判为休眠
  const s = defaultState(now)
  s.body.cunt.sensitivity = 90
  s.body.cunt.wetness = 75
  const { state: afterSettle } = settle(s, { kind: 'vaginal', intensity: 4, orgasms: 1, durationMin: 20 }, now)
  assert.ok(afterSettle.body.cunt.sensitivity < 90)
  assert.ok(afterSettle.cuntShift)
  assert.match(afterSettle.cuntShift.summary, /回落/)

  // afterglow 期间自然时间推进也会让高敏感度回落
  const cooled = advance(afterSettle, now, now + 2 * HOUR, {})
  assert.ok(cooled.body.cunt.sensitivity <= afterSettle.body.cunt.sensitivity)
})

test('守住三条红线：不等于喜好/性癖，日常静默不废话，只反馈明显变化且不规定台词', () => {
  const now = Date.parse('2026-12-04T04:00:00Z') // 固定清醒时刻，避免夜间运行误判为休眠
  const base = defaultState(now)
  // 平静基准态：不刷存在感
  assert.equal(cuntPromptHint(base, now), '')

  // 高湿润 + 高敏感：进入现有 promptSection，但不改偏好/淫乱值，也不输出固定台词
  const high = defaultState(now)
  high.contactPolicy = { scene: { kind: 'intimate', updatedAt: now } }
  const lewdBefore = high.lewdness
  const prefBefore = JSON.stringify(high.positionPreferences)
  high.body.cunt.wetness = 82
  high.body.cunt.sensitivity = 88

  const hint = cuntPromptHint(high, now)
  assert.match(hint, /湿润度高/)
  assert.match(hint, /敏感度极高/)
  assert.match(hint, /不代表意愿、好感或性癖/)
  assert.equal(high.lewdness, lewdBefore)
  assert.equal(JSON.stringify(high.positionPreferences), prefBefore)

  // 唤起中但湿润不足：提示准备不足与调整建议
  const dryAroused = defaultState(now)
  dryAroused.contactPolicy = { scene: { kind: 'intimate', updatedAt: now } }
  dryAroused.desire = 65
  dryAroused.body.cunt.wetness = 10
  assert.match(promptSection(dryAroused, now), /准备不足/)

  // 明显变化超过 2 小时后自动淡出，避免反复唠叨
  const shifted = defaultState(now)
  shifted.contactPolicy = { scene: { kind: 'intimate', updatedAt: now } }
  shifted.body.cunt.wetness = 40
  shifted.body.cunt.sensitivity = 45
  recordCuntShift(shifted, { wetness: 10, sensitivity: 22 }, { wetness: 40, sensitivity: 45 }, { at: now, source: 'rose_lube' })
  assert.match(cuntPromptHint(shifted, now + 10 * 60000), /湿润度明显上升/)
  assert.equal(cuntPromptHint(shifted, now + 3 * HOUR), '')

  // describe(organLines) 也同步展示准备度与体感标签
  assert.match(describe(high, now), /过度敏感/)
  assert.match(describe(high, now), /充分湿润/)
})
