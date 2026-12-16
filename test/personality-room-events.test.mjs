import test from 'node:test'
import assert from 'node:assert/strict'
import { defaultState } from '../lib/store.js'
import { applyExperienceGrowth } from '../lib/experience-growth.js'
import {
  PERSONALITY_ROOM_EVENT_POOLS,
  resolveConfirmedPersonalityForRoomEvents,
  personalityRoomEventsPrompt,
} from '../lib/personality-room-events.js'
import { bodyRuntimeContext } from '../lib/body-context.js'

const DAY = 86400000

function buildFixture(kind, { singleDayOnly = false, now = Date.parse('2026-12-15T12:00:00+08:00') } = {}) {
  const external = [
    { id: 'owner-a', role: 'owner', scope: 'owner', kind: 'host-message', at: new Date(now - 5 * DAY).toISOString(), text: '我们多次讨论了彼此的相处方式。' },
    { id: 'owner-b', role: 'owner', scope: 'owner', kind: 'host-message', at: new Date(now - DAY).toISOString(), text: '今天再次明确表达了对这种相处方式的想法。' },
  ]
  const baseInput = {
    action: 'synthesize',
    stageTitle: `根据经历形成的阶段-${kind}`,
    summary: `经历沉淀后的 ${kind} 气质。`,
    personaText: '角色从持续相处的独立经历中形成了鲜明稳定的表达方式，更愿意按自己的性格回应日常与亲密互动，同时仍保留原本的身份、记忆连续性以及对当前情境的判断。',
    reason: '跨时间经历支持这一阶段。',
    sourceIds: external.map((e) => e.id),
    personalityAssessment: { kind, stage: 'dominant', reason: '本次核心人格体现了这种持续气质。' },
  }
  const earlier = now - 24 * 3600000
  let state = applyExperienceGrowth(defaultState(now - 6 * DAY), { ...baseInput, requestId: `first-${kind}` }, { external, now: earlier }).state
  if (!singleDayOnly) {
    const fresh = { id: 'owner-c', role: 'owner', scope: 'owner', kind: 'host-message', at: new Date(now - 3600000).toISOString(), text: '另一日期的独立新经历确认了相处方式。' }
    external.push(fresh)
    state = applyExperienceGrowth(state, { ...baseInput, requestId: `second-${kind}`, sourceIds: [external[0].id, fresh.id] }, { external, now }).state
  }
  return { state, now }
}

test('隔离校验：单纯手动切换/预览主题绝不解锁任何性格专属房间事件', () => {
  const { state, now } = buildFixture('ordinary')
  for (const previewTheme of Object.keys(PERSONALITY_ROOM_EVENT_POOLS)) {
    state.selfGrowth.uiThemeOverride = previewTheme
    state.activeUiTheme = previewTheme
    const res = resolveConfirmedPersonalityForRoomEvents(state, now, { growthEnabled: true })
    assert.equal(res.unlocked, false, `preview ${previewTheme} must NOT unlock room events`)
    assert.equal(personalityRoomEventsPrompt(state, { preset: 'xi-room', now, growthEnabled: true }), '')
  }
})

test('公开版补丁：未开启性格变化（features.growth = false）时，性格侧专属事件自动禁用', () => {
  for (const kind of Object.keys(PERSONALITY_ROOM_EVENT_POOLS)) {
    const { state, now } = buildFixture(kind)
    // 1. 显式传入 growthEnabled: false
    const byFlag = resolveConfirmedPersonalityForRoomEvents(state, now, { growthEnabled: false })
    assert.equal(byFlag.unlocked, false)
    assert.equal(byFlag.reason, 'growth-feature-disabled')
    assert.equal(personalityRoomEventsPrompt(state, { preset: 'xi-room', now, growthEnabled: false }), '')
    assert.equal(
      personalityRoomEventsPrompt(state, { preset: 'body-public-companion', roomPresets: ['xi-room', 'body-public-companion'], now, growthEnabled: false }),
      '',
    )
    const roomCtxOff = bodyRuntimeContext(
      { agent: { session: { header: { agentPreset: 'body-public-companion' } } } },
      { readState: () => state, now, presets: ['body-public-companion'], roomPresets: ['xi-room', 'body-public-companion'], growthEnabled: false },
    )
    assert.ok(!roomCtxOff.includes('房间专属自主活动灵感'))

    // 2. state.publicFeatures.growth === false 自动禁用
    const stateDisabled = structuredClone(state)
    stateDisabled.publicFeatures = { growth: false }
    const byState = resolveConfirmedPersonalityForRoomEvents(stateDisabled, now)
    assert.equal(byState.unlocked, false)
    assert.equal(byState.reason, 'growth-feature-disabled')
    assert.equal(personalityRoomEventsPrompt(stateDisabled, { preset: 'xi-room', now }), '')
  }
})

test('隔离校验：仅单日确认（未满2次跨日确认）或暂停/挂起/依据撤销时绝不解锁专属房间事件', () => {
  const single = buildFixture('mesugaki', { singleDayOnly: true })
  assert.equal(resolveConfirmedPersonalityForRoomEvents(single.state, single.now, { growthEnabled: true }).unlocked, false)
  assert.equal(personalityRoomEventsPrompt(single.state, { preset: 'xi-room', now: single.now, growthEnabled: true }), '')

  const est = buildFixture('mesugaki')
  assert.equal(resolveConfirmedPersonalityForRoomEvents(est.state, est.now, { growthEnabled: true }).unlocked, true)

  const paused = structuredClone(est.state)
  paused.selfGrowth.paused = true
  assert.equal(resolveConfirmedPersonalityForRoomEvents(paused, est.now, { growthEnabled: true }).unlocked, false)

  const suspended = structuredClone(est.state)
  suspended.selfGrowth.corePersona.active.suspended = true
  assert.equal(resolveConfirmedPersonalityForRoomEvents(suspended, est.now, { growthEnabled: true }).unlocked, false)

  const revoked = structuredClone(est.state)
  revoked.selfGrowth.evidence['owner-a'].revoked = true
  assert.equal(resolveConfirmedPersonalityForRoomEvents(revoked, est.now, { growthEnabled: true }).unlocked, false)
})

test('养成解锁：开启性格变化且跨日确认后，仅在房间作用域注入该性格专属事件，且不受外观皮肤预览干扰', () => {
  for (const kind of Object.keys(PERSONALITY_ROOM_EVENT_POOLS)) {
    const { state, now } = buildFixture(kind)
    state.selfGrowth.uiThemeOverride = kind === 'mesugaki' ? 'yandere' : 'mesugaki'
    const res = resolveConfirmedPersonalityForRoomEvents(state, now, { growthEnabled: true })
    assert.equal(res.unlocked, true, `${kind} should unlock`)
    assert.equal(res.kind, kind)

    const roomPrompt = personalityRoomEventsPrompt(state, {
      preset: 'body-public-companion',
      roomPresets: ['xi-room', 'body-public-companion'],
      now,
      growthEnabled: true,
    })
    assert.ok(roomPrompt.includes('已养成主导性格 · 房间专属自主活动灵感'))
    assert.ok(roomPrompt.includes(PERSONALITY_ROOM_EVENT_POOLS[kind][0]))

    // 自定义称呼替换
    const customOwnerPrompt = personalityRoomEventsPrompt(state, {
      preset: 'xi-room',
      now,
      growthEnabled: true,
      ownerName: '船长',
    })
    assert.ok(customOwnerPrompt.includes('船长'))

    // 非房间会话绝不注入
    assert.equal(personalityRoomEventsPrompt(state, { preset: 'qq-chat-v2-owner', now, growthEnabled: true }), '')
    assert.equal(personalityRoomEventsPrompt(state, { preset: 'qq-group', now, growthEnabled: true }), '')

    // 验证 bodyRuntimeContext 在房间预设正确拼入，而在私聊不拼入
    const roomCtx = bodyRuntimeContext(
      { agent: { session: { header: { agentPreset: 'body-public-companion' } } } },
      { readState: () => state, now, presets: ['body-public-companion'], roomPresets: ['xi-room', 'body-public-companion'], growthEnabled: true },
    )
    assert.ok(roomCtx.includes(PERSONALITY_ROOM_EVENT_POOLS[kind][0]))
    const ownerCtx = bodyRuntimeContext(
      { agent: { session: { header: { agentPreset: 'qq-chat-v2-owner' } } } },
      { readState: () => state, now, presets: ['qq-chat-v2-owner'], roomPresets: ['xi-room', 'body-public-companion'], growthEnabled: true },
    )
    assert.ok(!ownerCtx.includes('房间专属自主活动灵感'))
  }
})
