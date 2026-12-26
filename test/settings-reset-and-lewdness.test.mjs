import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { apply } from '../lib/index.js'
import { DEFAULT_BODY_SETTINGS } from '../lib/engine.js'

function createFixture(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'body-settings-lewd-'))
  t.after(() => fs.rmSync(home, { recursive: true, force: true }))
  const routes = new Map()
    const effects = []
  const host = {
    get: () => null,
    effect: (fn) => { if (typeof fn === 'function') { const d = fn(); if (typeof d === 'function') effects.push(d) } },
    on: () => () => {},
    provide: () => {},
    inject: () => {},
    tools: { register: () => () => {} },
    systemPrompt: { section: () => () => {}, context: () => () => {} },
    webServer: { register: (spec) => { routes.set(spec.path, spec); return () => {} } },
    connection: { requestRejection: () => null },
  }
  t.after(async () => { for (const d of effects.reverse()) { try { await d() } catch {} } })
  apply(host, { home, character: 'demo', desktopPassive: true })
  const peer = { signal: { aborted: false } }
  const post = async (route, body) => {
    const spec = routes.get(route)
    assert.ok(spec, 'route missing: ' + route)
    const req = {
      method: 'POST',
      url: route,
      headers: { host: '127.0.0.1:3000', origin: 'http://127.0.0.1:3000' },
      async json() { return body },
    }
    const resp = await spec.handler(req, null, peer)
    return resp.json()
  }
  const get = async (route) => {
    const spec = routes.get(route)
    assert.ok(spec, 'route missing: ' + route)
    const req = { method: 'GET', url: route, headers: { host: '127.0.0.1:3000' } }
    const resp = await spec.handler(req, null, peer)
    return resp.json()
  }
  return { home, post, get }
}

test('调参设置的 quietStart/quietEnd/maxReachPerDay 持久化且不被 tick() 覆写，且支持 reset:true 恢复默认', async (t) => {
  const f = createFixture(t)
  const rSave = await f.post('/body/settings', {
    growthMin: 2.5,
    growthMax: 7.5,
    quietStart: 2,
    quietEnd: 9,
    maxReachPerDay: 3,
    sensitiveOverride: true,
  })
  assert.equal(rSave.ok, true)
  assert.equal(rSave.state.settings.growthMin, 2.5)
  assert.equal(rSave.state.settings.growthMax, 7.5)
  assert.equal(rSave.state.settings.quietStart, 2)
  assert.equal(rSave.state.settings.quietEnd, 9)
  assert.equal(rSave.state.settings.maxReachPerDay, 3)

  // Subsequent GET /body/state.json runs tick() -> must preserve saved quietStart/End & growth settings!
  const afterTick = await f.get('/body/state.json')
  assert.equal(afterTick.settings.growthMin, 2.5)
  assert.equal(afterTick.settings.growthMax, 7.5)
  assert.equal(afterTick.settings.quietStart, 2)
  assert.equal(afterTick.settings.quietEnd, 9)
  assert.equal(afterTick.settings.maxReachPerDay, 3)
  assert.equal(afterTick.sensitiveOverride, true)

  // Reset tuning settings via { reset: true }
  const rReset = await f.post('/body/settings', { reset: true })
  assert.equal(rReset.ok, true)
  assert.equal(rReset.reset, true)
  assert.equal(rReset.state.settings.growthMin, DEFAULT_BODY_SETTINGS.growthMin)
  assert.equal(rReset.state.settings.growthMax, DEFAULT_BODY_SETTINGS.growthMax)
  assert.equal(rReset.state.settings.quietStart, DEFAULT_BODY_SETTINGS.quietStart)
  assert.equal(rReset.state.settings.quietEnd, DEFAULT_BODY_SETTINGS.quietEnd)
  assert.equal(rReset.state.settings.maxReachPerDay, DEFAULT_BODY_SETTINGS.maxReachPerDay)
  assert.equal(rReset.state.sensitiveOverride, null)
})

test('调节淫乱值（含蓄20/自然50/直白80/自定义值）与姿态偏好持久化，且日常模式关闭 body 时明确提示拒绝', async (t) => {
  const f = createFixture(t)
  for (const val of [80, 50, 20, 67]) {
    const r = await f.post('/body/preferences', { intimacyTendency: val })
    assert.equal(r.ok, true)
    assert.equal(r.state.lewdness, val)
    assert.equal(r.state.intimacyTendency, val)
    const g = await f.get('/body/state.json')
    assert.equal(g.lewdness, val)
  }

  // Switch to daily preset (body: false) -> /body/preferences returns BODY_FEATURE_DISABLED
  const rDaily = await f.post('/body/public/settings', { preset: 'daily' })
  assert.equal(rDaily.ok, true)
  const rBlocked = await f.post('/body/preferences', { intimacyTendency: 80 })
  assert.equal(rBlocked.ok, false)
  assert.equal(rBlocked.code, 'BODY_FEATURE_DISABLED')
})

test('POST /body/public/settings-reset 自动备份并重置所有公开配置与调参，同时保留已有角色状态与历史', async (t) => {
  const f = createFixture(t)
  await f.post('/body/preferences', { intimacyTendency: 77 })
  await f.post('/body/settings', { growthMin: 3, growthMax: 8, quietStart: 1, quietEnd: 7, maxReachPerDay: 2 })
  const cfgSave = await f.post('/body/public/settings', {
    displayName: '测试鱼',
    ownerName: '指挥官',
    preset: 'daily',
    local: { dailyLimit: 24 },
  })
  assert.equal(cfgSave.ok, true)
  assert.equal(cfgSave.profile.displayName, '测试鱼')
  assert.equal(cfgSave.profile.preset, 'daily')

  const rReset = await f.post('/body/public/settings-reset', { expectedRevision: cfgSave.profile.revision })
  assert.equal(rReset.ok, true)
  assert.equal(rReset.reset, true)
  assert.ok(rReset.backup?.id, 'must auto-create backup before resetting all settings')
  assert.equal(rReset.profile.displayName, '大肥鱼')
  assert.equal(rReset.profile.ownerName, '主人')
  assert.equal(rReset.profile.preset, 'full')
  assert.equal(rReset.profile.local.dailyLimit, 12)
  assert.equal(rReset.state.settings.growthMin, DEFAULT_BODY_SETTINGS.growthMin)
  assert.equal(rReset.state.settings.quietStart, DEFAULT_BODY_SETTINGS.quietStart)
  // Character state (lewdness) is preserved, not wiped!
  assert.equal(rReset.state.lewdness, 77)
})

test('公开版前端不再含私有 /xi-memory/ 死链', () => {
  const bundle = fs.readFileSync(new URL('../lib/client.bundle.js', import.meta.url), 'utf8')
  assert.equal(bundle.includes('/xi-memory/'), false, 'public client.bundle.js must not link to private /xi-memory/')
  assert.ok(bundle.includes('重置所有设置'), 'public client.bundle.js must include 重置所有设置 button')
  assert.ok(bundle.includes('恢复默认调参'), 'public client.bundle.js must include 恢复默认调参 button')
  assert.ok(bundle.includes('自定义淫乱值'), 'public client.bundle.js must include custom lewdness input')
})
