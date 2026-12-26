import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

import { defaultState } from '../lib/store.js'
import { compactBodyContext } from '../lib/compact-body-context.js'
import { bodyRuntimeContext } from '../lib/body-context.js'
import { collectBodyEvidence } from '../lib/body-evidence.js'
import { applyExperienceGrowth, experienceView } from '../lib/experience-growth.js'
import { reflectionDecision } from '../lib/reflection-control.js'
import { ingestExternalSignal, activeExternalSignals, clearExternalSignals } from '../lib/external-signals.js'
import { registerBodyTools, resolveToolProfile } from '../lib/tool-catalog.js'
import { createPublicRoom } from '../lib/public-room.js'
import { createPublicConfig } from '../lib/public-config.js'
import { createCompanionBrain } from '../lib/companion-brain.js'
import { createLocalExperiences } from '../lib/local-companion.js'
import { unsupportedOwnerClaim } from '../lib/room-autonomy.js'
import { apply as applyPublicBody } from '../lib/index.js'

const H = 3600000
const now = Date.parse('2026-12-26T14:00:00.000Z') // 22:00 HKT

test('alpha.35: 原时间保留防复读 + 外部线索投影', () => {
  const state = defaultState(now)
  state.lastOwnerContactAt = new Date(now - 96 * H).toISOString()
  state.shortStates = [{ id: 's1', name: '困倦', at: new Date(now - 2 * H).toISOString(), expiresAt: new Date(now + H).toISOString() }]
  state.sharedInteractions = [{ id: 'n1', label: '纸条', text: '记得喝水', status: 'presented', at: new Date(now - 3 * H).toISOString() }]

  const fed = ingestExternalSignal(state, {
    eventId: 'ext-weather-1',
    source: 'dsh-world',
    kind: 'ambient',
    summary: '窗外下起小雨',
    occurredAt: new Date(now - 90 * 60000).toISOString(),
  }, now)
  assert.equal(fed.duplicate, false)
  assert.equal(ingestExternalSignal(fed.state, {
    eventId: 'ext-weather-1',
    source: 'dsh-world',
    kind: 'ambient',
    summary: '窗外下起小雨',
    occurredAt: new Date(now - 90 * 60000).toISOString(),
  }, now).duplicate, true)

  const compact = compactBodyContext(fed.state, { now, statusTool: 'body_status' })
  assert.match(compact, /"since":"12-26 20:00"/)
  assert.match(compact, /"seen":true/)
  assert.match(compact, /"at":"12-26 19:00"/)
  assert.match(compact, /"externalSignals":\[\{"at":"12-26 20:30","source":"dsh-world","kind":"ambient","text":"窗外下起小雨"\}\]/)
  assert.match(compact, /原发生时刻/)

  const cleared = clearExternalSignals(fed.state, { source: 'dsh-world' }, now)
  assert.equal(cleared.removed, 1)
  assert.equal(activeExternalSignals(cleared.state, now).length, 0)

  const rt = bodyRuntimeContext(
    { agent: { session: { header: { agentPreset: 'qq-chat-v2-owner' } } } },
    { readState: () => fed.state, now, growthEnabled: true },
  )
  assert.match(rt, /externalSignals/)
})

test('alpha.35: 持续48小时以上失联解锁独处内省并可跨日确立主导气质', () => {
  const t0 = Date.parse('2026-12-20T04:00:00.000Z')
  let state = defaultState(t0)
  state.lastOwnerContactAt = new Date(t0 - 72 * H).toISOString()
  state.settings = { quietStart: 0, quietEnd: 0 }
  state.rest = { sleeping: false, since: null }

  // 48h+ silence unlocks prolonged_silence reflection
  const dec = reflectionDecision(state, { external: [], now: t0 })
  assert.equal(dec.allowed, true)
  assert.equal(dec.reason, 'prolonged_silence')

  // Day 1 dated absence evidence -> synthesize v1
  const ev1 = collectBodyEvidence(state, { now: t0 })
  const abs1 = ev1.find((e) => e.kind === 'body-penalty')
  assert.ok(abs1 && abs1.waitHours >= 48)
  state = applyExperienceGrowth(state, {
    action: 'synthesize',
    requestId: 'solitude-v1',
    stageTitle: '久候微凉的独处者',
    summary: '多日未收到回应后情绪转淡并开始收敛期待。',
    personaText: '连续多日未收到主人消息后，角色的表达明显变得安静克制，习惯在窗边独自发呆并记下等待的时间，重逢时既想靠近又带着一丝小心翼翼。',
    reason: '持续超过48小时未收到回应。',
    sourceIds: [abs1.id],
    personalityAssessment: { kind: 'melancholy', stage: 'dominant', reason: '连续等待三天后情绪底色持续低落内敛。' },
  }, { now: t0 }).state

  // Day 2 (+26h) dated absence evidence -> synthesize v2 -> established melancholy
  const t1 = t0 + 26 * H
  const ev2 = collectBodyEvidence(state, { now: t1 })
  const abs2 = ev2.find((e) => e.kind === 'body-penalty')
  assert.ok(abs2 && abs2.id !== abs1.id && abs2.waitHours >= 48)
  state = applyExperienceGrowth(state, {
    action: 'synthesize',
    requestId: 'solitude-v2',
    stageTitle: '阴雨里静候重逢的角色',
    summary: '持续失联进入第四天，低落敏感已成为稳定底色。',
    personaText: '失联进入第四天，角色的整体气质已沉淀为安静敏感的阴雨底色，话语更轻更慢，对任何一点回应都格外珍视，同时保留自己的日常节奏与边界。',
    reason: '次日持续失联且无新回应。',
    sourceIds: [abs1.id, abs2.id],
    personalityAssessment: { kind: 'melancholy', stage: 'dominant', reason: '跨日新失联记录再次确认阴雨低落主导气质。' },
  }, { now: t1 }).state

  const view = experienceView(state, t1)
  assert.equal(view.corePersona.version, 2)
  assert.equal(view.formation.stage, 'established')
  assert.equal(view.formation.stableKind, 'melancholy')
  assert.equal(view.activeUiTheme, 'melancholy')
})

test('alpha.35: 工具按需减负 compact 档位严格守住功能开关', async () => {
  assert.equal(resolveToolProfile({ desktopPassive: true }), 'compact')
  assert.equal(resolveToolProfile({ desktopPassive: false }), 'full')

  const guardedCalls = []
  const defs = [
    'body_status', 'body_record', 'body_activity', 'body_toy_control',
    'body_growth_context', 'body_growth_review', 'body_scene_status',
    'body_clear_state', 'body_think', 'body_adjust', 'body_correct_event', 'body_scene_transition',
    'body_submit_appraisal', 'body_evolve_persona',
  ].map((name) => ({
    name,
    description: name,
    parameters: {},
    execute(args) { return JSON.stringify({ ok: true, name, args }) },
  }))

  const reg = new Map()
  const summary = registerBodyTools(
    { tools: { register: (t) => reg.set(t.name, t) } },
    defs,
    {
      cfg: { desktopPassive: true },
      defineTool: (o) => o,
      textOut: (v) => [{ type: 'text', text: String(v) }],
      assertToolFeature: (targetName) => {
        guardedCalls.push(targetName)
        if (targetName === 'body_adjust') throw new Error('BODY_FEATURE_DISABLED')
      },
    },
  )
  assert.equal(summary.profile, 'compact')
  assert.equal(summary.registered.length, 8)
  assert.equal(reg.has('body_more'), true)
  assert.equal(reg.has('body_evolve_persona'), false)
  assert.equal(reg.has('body_submit_appraisal'), false)

  // Feature-disabled action inside body_more MUST still throw
  await assert.rejects(
    () => reg.get('body_more').execute({ action: 'adjust', payload: { field: 'desire', value: 50 } }),
    /BODY_FEATURE_DISABLED/,
  )
  assert.ok(guardedCalls.includes('body_adjust'))

  // Allowed action inside body_more succeeds
  const okRes = JSON.parse(await reg.get('body_more').execute({ action: 'think', payload: { text: '发呆一会儿' } }))
  assert.equal(okRes.ok, true)
  assert.equal(okRes.name, 'body_think')
})

test('alpha.35: 可选小窝支持 observe(不做活动) + plan 与 activityReceipt 分离', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'body-alpha35-room-'))
  try {
    const settings = createPublicConfig(dir, 'companion', {
      room: { enabled: true, autoEnabled: false, provider: 'mock', model: 'mock-1' },
    })
    const body = defaultState(now)
    const room = createPublicRoom({
      home: dir,
      character: 'companion',
      settings,
      readBody: () => body,
      commitActivity: async () => { throw new Error('observe must not commit activity') },
      readSources: () => [],
      writeOwnerNote: () => ({ id: 'note-1' }),
      getModel: () => ({}),
      identity: () => ({ name: '大肥鱼', owner: '主人' }),
      now: () => now,
      modelCall: async () => ({
        raw: JSON.stringify({
          activity: 'observe',
          mood: '安静听雨，不想做什么特别的事',
          diary: '午后有点懒洋洋的，就靠在窗边看云发呆。',
          plan: '晚点精神好一点再去画会儿速写',
          sourceIds: [],
          nextWakeMinutes: 180,
        }),
        usage: null,
      }),
    })
    const res = await room.wake({ requestId: 'obs-1', kind: 'activity' })
    assert.equal(res.ok, true)
    assert.equal(res.run.activity, 'observe')
    assert.equal(res.run.activityReceipt, null)
    assert.equal(res.run.plannedNext.text, '晚点精神好一点再去画会儿速写')
    assert.equal(res.run.plannedNext.completed, false)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('alpha.35: 完整挂载验证 bodyCompanion.feedExternalSignal + /body/external-signal + 构建产物UI标记', () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), 'body-alpha35-mount-'))
  const provided = new Map()
  const routes = new Map()
  const tools = new Map()
  const cleanups = []
  const ctx = {
    effect(fn) { const s = fn?.(); if (typeof s === 'function') cleanups.push(s) },
    tools: { register(t) { tools.set(t.name, t) } },
    webServer: { register(spec) { routes.set(spec.path, spec) } },
    systemPrompt: { section() {}, context() {} },
    provide(k, v) { provided.set(k, v) },
    get(k) { return provided.get(k) },
  }
  const api = applyPublicBody(ctx, { home: tmpHome, character: 'companion' })
  try {
    const st = api.status()
    assert.equal(st.toolProfile, 'compact')
    assert.equal(st.registeredToolCount, 8)
    assert.equal(tools.has('body_more'), true)
    assert.equal(tools.has('body_evolve_persona'), false)
    assert.equal(routes.has('/body/external-signal'), true)

    const companion = provided.get('bodyCompanion')
    assert.equal(typeof companion.feedExternalSignal, 'function')
    const fed = companion.feedExternalSignal({ eventId: 'c1', source: 'custom', kind: 'note', summary: '客厅灯开着', occurredAt: now }, now)
    assert.equal(fed.ok, true)
    assert.equal(companion.listExternalSignals(now).length, 1)
    assert.equal(companion.clearExternalSignals({ id: 'c1' }, now).removed, 1)

    const bundle = fs.readFileSync(path.resolve(import.meta.dirname, '../lib/client.bundle.js'), 'utf8')
    assert.match(bundle, /演进时间轴/)
    assert.match(bundle, /对比版本差异/)
    assert.match(bundle, /核心人设文本逐句对比/)
    assert.match(bundle, /\.xi-acg-shell \.xi-adv-nameplate\{box-sizing:border-box/)
    assert.match(bundle, /允许持续失联发酵推动独处性格演进/)
    assert.match(bundle, /多日关机后离线补齐（默认关闭）/)
  } finally {
    for (const s of cleanups) { try { s() } catch {} }
    fs.rmSync(tmpHome, { recursive: true, force: true })
  }
})

test('alpha.35: local.solitudeEvolution=false 可彻底关闭失联发酵与独处性格演进', () => {
  const t0 = Date.parse('2026-12-20T04:00:00.000Z')
  const state = defaultState(t0)
  state.publicSolitudeEvolution = false
  state.lastOwnerContactAt = new Date(t0 - 72 * H).toISOString()
  state.settings = { quietStart: 0, quietEnd: 0 }
  state.rest = { sleeping: false, since: null }

  const dec = reflectionDecision(state, { external: [], now: t0 })
  assert.equal(dec.allowed, false)
  assert.equal(dec.reason, 'no_new')

  const ev1 = collectBodyEvidence(state, { now: t0 })
  const abs1 = ev1.find((e) => e.kind === 'body-penalty')
  assert.ok(abs1 && abs1.waitHours >= 48)
  assert.throws(
    () => applyExperienceGrowth(state, {
      action: 'synthesize',
      requestId: 'solitude-blocked-v1',
      stageTitle: '不应被失联触发',
      summary: '关闭失联发酵时单靠失联记录不能整合核心人格。',
      personaText: '这是一段超过四十个字的测试核心人格文本，用来验证当用户关闭失联发酵开关后，纯失联记录不会触发核心性格重写。',
      reason: '测试开关关闭拦截',
      sourceIds: [abs1.id],
      personalityAssessment: { kind: 'melancholy', stage: 'dominant', reason: '测试' },
    }, { now: t0 }),
    /GROWTH_SYNTHESIS_EVIDENCE_REQUIRED|GROWTH_CORE_NOT_READY/,
  )
})

test('alpha.35: 可选多日关机离线补齐默认关闭，开启后严守预算并保留定时日记额度', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'body-alpha35-catchup-'))
  try {
    const tNow = Date.parse('2026-12-26T06:00:00.000Z') // 14:00 HKT (outside quiet hours)
    const settings = createPublicConfig(dir, 'companion', {
      room: { enabled: true, autoEnabled: true, diaryEnabled: true, catchUpOffline: false, provider: 'mock', model: 'mock-1', maxDailyCalls: 4, minGapMinutes: 240, quietStart: 1, quietEnd: 9, diaryHour: 22 },
    })
    assert.equal(settings.read().room.catchUpOffline, false)
    const body = defaultState(tNow)
    let calls = 0
    const room = createPublicRoom({
      home: dir,
      character: 'companion',
      settings,
      readBody: () => body,
      commitActivity: async () => { throw new Error('catch-up must be read-only observe') },
      readSources: () => [],
      writeOwnerNote: () => ({ id: 'note-1' }),
      getModel: () => ({}),
      identity: () => ({ name: '大肥鱼', owner: '主人' }),
      now: () => tNow,
      modelCall: async (_llm, _cfg, prompt) => {
        calls++
        assert.ok(prompt.solitudeCatchUp && prompt.solitudeCatchUp.offlineHours >= 120)
        return {
          raw: JSON.stringify({
            activity: 'observe',
            mood: `离线补齐第 ${prompt.solitudeCatchUp.step} 步`,
            diary: `已经连续离线约 ${prompt.solitudeCatchUp.offlineHours} 小时，安静记录当下的思绪。`,
            sourceIds: [],
            nextWakeMinutes: 240,
          }),
          usage: null,
        }
      },
    })

    // Seed lastAutoScanAt 5 days ago
    const st = room.store.read()
    st.lastAutoScanAt = new Date(tNow - 120 * H).toISOString()
    room.store.write(st)

    // Default catchUpOffline=false -> NO model calls!
    const offRes = await room.tick()
    assert.equal(offRes.skipped, 'offline_rescheduled')
    assert.equal(calls, 0)

    // Enable catchUpOffline=true and re-seed 5 days offline
    settings.save({ room: { catchUpOffline: true }, expectedRevision: settings.read().revision })
    const st2 = room.store.read()
    st2.lastAutoScanAt = new Date(tNow - 120 * H).toISOString()
    room.store.write(st2)

    const onRes = await room.tick()
    assert.equal(onRes.ok, true)
    // 120h / 48h = 2 steps (within maxDailyCalls=4 minus 1 diary reserve = 3 slots)
    assert.equal(onRes.completedSteps, 2)
    assert.equal(calls, 2)
    assert.equal(room.status().remainingToday, 2) // 1 daily diary still reserved + 1 spare
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }
})

test('alpha.35: desktopPassive 模式下外部记忆核验过期后可自动保活恢复 corePersona', async () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), 'body-alpha35-memkeep-'))
  const sym = Symbol.for('dsh-xi-core')
  const prevCore = globalThis[sym]
  const cleanups = []
  let rpcCalls = 0
  try {
    const t0 = Date.parse('2026-12-20T04:00:00.000Z')
    const tNow = Date.now()
    globalThis[sym] = {
      mode: 'full',
      roleId: 'companion',
      access: () => ({ roleId: 'companion', scopes: ['owner'] }),
      client: {
        async call(method, payload) {
          if (method === 'growthMemory') {
            rpcCalls++
            const nowIso = new Date().toISOString()
            return {
              checkedAt: nowIso,
              records: (payload.refs || []).map((ref) => ({
                id: ref,
                ref,
                kind: 'memory',
                role: 'owner',
                scope: 'owner',
                at: new Date(t0 - 72 * H).toISOString(),
                text: '共同经历原话',
                verifiedAt: nowIso,
                verificationAvailable: true,
              })),
              invalid: [],
            }
          }
          return { id: 'm1', revision: 1 }
        },
      },
    }

    const ctx = {
      effect(fn) { const s = fn?.(); if (typeof s === 'function') cleanups.push(s) },
      tools: { register() {} },
      webServer: { register() {} },
      systemPrompt: { section() {}, context() {} },
      provide() {},
      get() { return null },
    }
    const api = applyPublicBody(ctx, {
      home: tmpHome,
      character: 'companion',
      features: { growth: true, memory: true },
    })
    // Seed state with a corePersona backed by a stale (>10m old) memory ref
    const stateFile = path.join(tmpHome, 'body-public', 'companion', 'runtime', 'surfcore', 'characters', 'companion', 'body', 'state.json')
    const s0 = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    const mem1 = { id: 'xi:m1', ref: 'xi:m1', kind: 'memory', role: 'owner', scope: 'owner', at: new Date(t0 - 72 * H).toISOString(), text: '共同经历一', verifiedAt: new Date(tNow).toISOString(), verificationAvailable: true }
    const mem2 = { id: 'xi:m2', ref: 'xi:m2', kind: 'memory', role: 'owner', scope: 'owner', at: new Date(t0).toISOString(), text: '共同经历二', verifiedAt: new Date(tNow).toISOString(), verificationAvailable: true }
    const evolved = applyExperienceGrowth(s0, {
      action: 'synthesize',
      requestId: 'mem-core-1',
      stageTitle: '记忆锚定核心阶段',
      summary: '由外接记忆核验支撑的核心阶段。',
      personaText: '这是一段超过四十个字的核心人格描述，依赖外接记忆核验持续保活，验证被动模式下不会因为五分钟过期而掉回基础人设。',
      reason: '测试被动模式保活',
      sourceIds: ['xi:m1', 'xi:m2'],
      personalityAssessment: { kind: 'tsundere', stage: 'dominant', reason: '测试' },
    }, { external: [mem1, mem2], now: tNow }).state
    // Simulate 10 minutes stale verifiedAt after PC sleep
    evolved.selfGrowth.evidence['xi:m1'].verifiedAt = new Date(tNow - 10 * 60000).toISOString()
    evolved.selfGrowth.evidence['xi:m2'].verifiedAt = new Date(tNow - 10 * 60000).toISOString()
    fs.writeFileSync(stateFile, JSON.stringify(evolved, null, 2))

    assert.equal(experienceView(evolved, tNow).corePersona.injected, false)
    const refreshed = await api.refreshGrowthMemory(tNow)
    assert.equal(refreshed.ok, true)
    assert.ok(rpcCalls >= 1)
    const after = JSON.parse(fs.readFileSync(stateFile, 'utf8'))
    assert.equal(experienceView(after, Date.now()).corePersona.injected, true)
  } finally {
    for (const s of cleanups) { try { s() } catch {} }
    if (prevCore !== undefined) globalThis[sym] = prevCore
    else delete globalThis[sym]
    fs.rmSync(tmpHome, { recursive: true, force: true })
  }
})

test('alpha.35: DSH 0.3.0 peer/authentication 鉴权下 state.json、persona-preview 与 growth/manage 均正常放行', async () => {
  const tmpHome = fs.mkdtempSync(path.join(os.tmpdir(), 'body-alpha35-dsh030-auth-'))
  const routes = new Map()
  const cleanups = []
  const validPeer = { signal: { aborted: false } }
  const ctx = {
    effect(fn) { const s = fn?.(); if (typeof s === 'function') cleanups.push(s) },
    tools: { register() {} },
    webServer: { register(spec) { routes.set(spec.path, spec) } },
    systemPrompt: { section() {}, context() {} },
    provide() {},
    get(k) {
      if (k === 'connection.authentication') {
        return { authenticate: (req) => (req?.headers?.cookie === 'ok=1' ? { peer: validPeer } : { rejection: 401 }) }
      }
      return null
    },
  }
  applyPublicBody(ctx, { home: tmpHome, character: 'companion', features: { growth: true, persona: true } })
  try {
    const reqOk = { method: 'GET', url: '/body/state.json', headers: { cookie: 'ok=1', host: '127.0.0.1:3095' } }
    const stRes = await routes.get('/body/state.json').handler(reqOk, null, validPeer)
    assert.equal(stRes.status, 200)
    const stJson = await stRes.json()
    assert.ok(stJson.personalityGrowth, 'state.json must include personalityGrowth under DSH 0.3.0 peer auth')
    assert.ok(stJson.uiAppearance, 'state.json must include uiAppearance under DSH 0.3.0 peer auth')

    const pvRes = await routes.get('/body/persona-preview').handler({ ...reqOk, url: '/body/persona-preview?scope=owner' }, null, validPeer)
    assert.equal(pvRes.status, 200)
    const pvJson = await pvRes.json()
    assert.equal(pvJson.ok, true)

    const gmRes = await routes.get('/body/growth/manage').handler({
      method: 'POST',
      url: '/body/growth/manage',
      headers: { cookie: 'ok=1', host: '127.0.0.1:3095', origin: 'http://127.0.0.1:3095' },
      json: async () => ({ action: 'pause', requestId: 'dsh030-pause-1' }),
    }, null, validPeer)
    assert.equal(gmRes.status, 200)
    const gmJson = await gmRes.json()
    assert.equal(gmJson.ok, true)
    assert.equal(gmJson.state.personalityGrowth.paused, true)
  } finally {
    for (const s of cleanups) { try { s() } catch {} }
    fs.rmSync(tmpHome, { recursive: true, force: true })
  }
})

test('alpha.35: 发前深审回归 — body_more 容错、否定失联不误拦、跨日 companion-brain 保留失联依据、亮暗双主题真实 CSS 变量', async () => {
  // 1. body_more accepts JSON-stringified payload
  const reg = new Map()
  registerBodyTools(
    { tools: { register: (t) => reg.set(t.name, t) } },
    [{ name: 'body_think', description: 'think', parameters: {}, execute: (a) => JSON.stringify({ ok: true, text: a.text }) }],
    { cfg: { desktopPassive: true }, defineTool: (o) => o, textOut: (v) => [{ type: 'text', text: String(v) }] },
  )
  const strRes = JSON.parse(await reg.get('body_more').execute({ action: 'think', payload: '{"text":"字符串参数兼容"}' }))
  assert.equal(strRes.ok, true)
  assert.equal(strRes.text, '字符串参数兼容')

  // 2. Negated silence observation does not falsely trip unsupportedOwnerClaim, while real hallucinations stay blocked
  assert.equal(unsupportedOwnerClaim('已经五天没收到主人回复了，只能对着窗外发呆。', [], '主人'), false)
  assert.equal(unsupportedOwnerClaim('今天没有主人陪我，自己看会儿书。', [], '主人'), false)
  assert.equal(unsupportedOwnerClaim('今天没有下雨，主人来陪我了。', [], '主人'), true)

  // 3. companion-brain preserves Day 1 body-absence:* evidence on Day 2 (no false revocation)
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'body-alpha35-brain-sol-'))
  try {
    const t1 = Date.parse('2026-12-20T04:00:00.000Z')
    const t2 = t1 + 26 * H
    let state = defaultState(t1)
    state.lastOwnerContactAt = new Date(t1 - 72 * H).toISOString()
    state.settings = { quietStart: 0, quietEnd: 0 }
    state.rest = { sleeping: false, since: null }
    const abs1 = collectBodyEvidence(state, { now: t1 }).find((e) => e.kind === 'body-penalty')
    state = applyExperienceGrowth(state, {
      action: 'synthesize',
      requestId: 'brain-sol-1',
      stageTitle: '久候微凉',
      summary: '多日失联后的低落转变。',
      personaText: '连续三天未收到回应，角色的整体表达明显变得克制内敛，习惯独自安静等待并在日记中记录思绪。',
      reason: '持续72小时未获回应',
      sourceIds: [abs1.id],
      personalityAssessment: { kind: 'melancholy', stage: 'dominant', reason: '持续低落' },
    }, { now: t1 }).state
    const cfg = createPublicConfig(dir, 'companion', { features: { growth: true } })
    const local = createLocalExperiences(dir, 'companion', cfg)
    const brain = createCompanionBrain({ character: 'companion', settings: cfg, local, readBody: () => state, now: () => t2 })
    const projected = brain.projectState(state)
    assert.equal(projected.selfGrowth.evidence[abs1.id].revoked, undefined)
    assert.equal(experienceView(projected, t2).corePersona.injected, true)
  } finally {
    fs.rmSync(dir, { recursive: true, force: true })
  }

  // 4. Built client bundle uses real DSH theme tokens (safe for BOTH light and dark mode)
  const bundle = fs.readFileSync(path.resolve(import.meta.dirname, '../lib/client.bundle.js'), 'utf8')
  assert.match(bundle, /--dsw-alias-settings-card-fill/)
  assert.match(bundle, /--dsw-alias-bg-layer-1/)
  assert.equal(bundle.includes('--dsw-alias-bg-surface'), false)
  assert.equal(bundle.includes('--dsw-alias-bg-canvas'), false)
})
