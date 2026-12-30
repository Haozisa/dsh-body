import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { apply } from '../lib/index.js'

function createFixture(t, { mockSessions = [], registry } = {}) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'body-session-bind-'))
  t.after(() => fs.rmSync(home, { recursive: true, force: true }))
  const routes = new Map()
  const tools = new Map()
  const sections = []
  const contexts = []
  const listeners = new Map()
  const effects = []
  const host = {
    get(name) {
      if (name === 'sessionController') return { async list() { return mockSessions } }
      if (name === 'workspaceRegistry') {
        if (registry) return registry
        return {
          list: () => [{ id: 'ws-1', title: '日常聊天工作区', path: path.join(home, 'ws1'), sessionIds: mockSessions.map((x) => x.sessionId) }],
          archivedSessionIds: [],
        }
      }
      return null
    },
    effect: (fn) => { if (typeof fn === 'function') { const d = fn(); if (typeof d === 'function') effects.push(d) } },
    on: (ev, fn) => {
      const list = listeners.get(ev) || []
      list.push(fn)
      listeners.set(ev, list)
      return () => {}
    },
    provide: () => {},
    inject: () => {},
    tools: { register: (def) => { tools.set(def.name, def); return () => {} } },
    systemPrompt: {
      section: (spec) => { sections.push(spec); return () => {} },
      context: (spec) => { contexts.push(spec); return () => {} },
    },
    webServer: { register: (spec) => { routes.set(spec.path, spec); return () => {} } },
    connection: { requestRejection: () => null },
  }
  t.after(async () => { for (const d of effects.reverse()) { try { await d() } catch {} } })
  apply(host, { home, character: 'demo', desktopPassive: true })
  const peer = { signal: { aborted: false } }
  const post = async (route, body) => {
    const req = {
      method: 'POST',
      url: route,
      headers: { host: '127.0.0.1:3000', origin: 'http://127.0.0.1:3000' },
      async json() { return body },
    }
    const resp = await routes.get(route).handler(req, null, peer)
    return resp.json()
  }
  const get = async (route) => {
    const req = { method: 'GET', url: route, headers: { host: '127.0.0.1:3000' } }
    const resp = await routes.get(route).handler(req, null, peer)
    return resp.json()
  }
  return { home, post, get, tools, sections, contexts, listeners }
}

test('关闭小窝后按会话 ID 绑定普通 standard 会话：立刻获得 Body 工具、规则与实时体感，未绑定工作会话完全隔离', async (t) => {
  const f = createFixture(t, {
    mockSessions: [
      { sessionId: 'session-chat-my-gf', title: '和她日常聊天', agentPreset: 'standard', updatedAt: Date.now() },
      { sessionId: 'session-work-code', title: '写代码工作窗口', agentPreset: 'standard', updatedAt: Date.now() - 1000 },
    ],
  })

  // Disable builtin room explicitly
  const rRoomOff = await f.post('/body/public/settings', { room: { enabled: false } })
  assert.equal(rRoomOff.ok, true)

  const boundCtx = { agent: { session: { id: 'session-chat-my-gf', header: { agentPreset: 'standard' } } } }
  const workCtx = { agent: { session: { id: 'session-work-code', header: { agentPreset: 'standard' } } } }

  // Before binding: BOTH standard sessions are denied tools & prompt injection
  const statusTool = f.tools.get('body_status')
  assert.ok(statusTool)
  await assert.rejects(() => statusTool.execute({}, boundCtx), /BODY_PRIVATE_SCOPE_REQUIRED/)
  await assert.rejects(() => statusTool.execute({}, workCtx), /BODY_PRIVATE_SCOPE_REQUIRED/)

  const rulesSec = f.sections.find((s) => s.name === 'body-public-rules')
  const stateCtx = f.contexts.find((c) => c.name === 'body-public-state')
  const roomModeSec = f.sections.find((s) => s.name === 'body-public-room-mode')
  assert.equal(rulesSec.text(boundCtx), '')
  assert.equal(stateCtx.text(boundCtx), '')

  // List bindable sessions via GET /body/public/sessions
  const list0 = await f.get('/body/public/sessions')
  assert.equal(list0.ok, true)
  assert.equal(list0.available, true)
  assert.equal(list0.sessions.length, 2)
  assert.equal(list0.sessions.every((s) => !s.bound), true)

  // Bind ONLY session-chat-my-gf
  const rBind = await f.post('/body/public/settings', { bindings: { sessions: ['session-chat-my-gf'] } })
  assert.equal(rBind.ok, true)
  assert.deepEqual(rBind.profile.bindings.sessions, ['session-chat-my-gf'])

  // Bound session now gets full Body tools + rules + live runtime snapshot, WITHOUT forcing room-mode!
  const toolRes = await statusTool.execute({}, boundCtx)
  assert.ok(typeof toolRes === 'string' && toolRes.length > 0)
  assert.match(rulesSec.text(boundCtx), /身体工具规则/)
  assert.match(stateCtx.text(boundCtx), /当前运行时快照/)
  assert.equal(roomModeSec.text(boundCtx), '', 'bound external standard session must NOT be forced into room-mode')

  // Unbound work session MUST remain 100% isolated!
  await assert.rejects(() => statusTool.execute({}, workCtx), /BODY_PRIVATE_SCOPE_REQUIRED/)
  assert.equal(rulesSec.text(workCtx), '')
  assert.equal(stateCtx.text(workCtx), '')

  // Verify system-prompt/assemble filter keeps Body tools for bound session and strips them for work session
  const assembleHook = (f.listeners.get('system-prompt/assemble') || [])[0]
  assert.ok(assembleHook)
  const fakeTools = [{ name: 'body_status' }, { name: 'read_file' }]
  const boundAssembled = await assembleHook({}, boundCtx, async () => ({ tools: fakeTools }))
  const workAssembled = await assembleHook({}, workCtx, async () => ({ tools: fakeTools }))
  assert.equal(boundAssembled.tools.some((x) => x.name === 'body_status'), true)
  assert.equal(workAssembled.tools.some((x) => x.name === 'body_status'), false)

  // Verify session/event captures local experience from bound session ONLY
  const evHook = (f.listeners.get('session/event') || [])[0]
  evHook(boundCtx.agent.session, { type: 'user/message', time: Date.now(), data: { id: 'm-bound-1', source: { kind: 'user' }, content: [{ type: 'text', text: '今天记得早点睡哦' }] } })
  evHook(workCtx.agent.session, { type: 'user/message', time: Date.now(), data: { id: 'm-work-1', source: { kind: 'user' }, content: [{ type: 'text', text: '帮我修个 tsconfig 报错' }] } })
  const localList = await f.get('/body/public/local')
  assert.equal(localList.records.some((r) => r.text.includes('今天记得早点睡')), true)
  assert.equal(localList.records.some((r) => r.text.includes('tsconfig')), false)

  // Unbind immediately revokes access
  const rUnbind = await f.post('/body/public/settings', { bindings: { sessions: [] } })
  assert.equal(rUnbind.ok, true)
  await assert.rejects(() => statusTool.execute({}, boundCtx), /BODY_PRIVATE_SCOPE_REQUIRED/)
  assert.equal(rulesSec.text(boundCtx), '')
})

test('进阶预设绑定拒绝全局 standard，允许自定义预设；导出迁移包自动剥离本机 sessionId 并保留自定义预设', async (t) => {
  const f = createFixture(t)

  // Binding 'standard' preset directly MUST fail closed!
  const rBad = await f.post('/body/public/settings', { bindings: { presets: ['standard'] } })
  assert.equal(rBad.ok, false)
  assert.match(rBad.error, /BINDING_STANDARD_PRESET_FORBIDDEN/)

  // Custom preset binding works immediately
  const rOk = await f.post('/body/public/settings', { bindings: { sessions: ['session-local-1'], presets: ['my-custom-companion'] } })
  assert.equal(rOk.ok, true)
  const customCtx = { agent: { session: { id: 'session-any-custom', header: { agentPreset: 'my-custom-companion' } } } }
  const statusTool = f.tools.get('body_status')
  const out = await statusTool.execute({}, customCtx)
  assert.ok(out.length > 0)

  // Exported migration bundle strips machine-local sessionIds while keeping portable custom presets
  const exported = await f.get('/body/public/export')
  assert.equal(exported.format, 'dsh-body-save')
  assert.deepEqual(exported.settings.bindings.sessions, [])
  assert.deepEqual(exported.settings.bindings.presets, ['my-custom-companion'])
})

test('无标题 v3 工作区使用主目录名，失效环境不影响后续会话',async t=>{
 const registry={
  list:()=>['missing','main'].map(id=>({id,defaultEnvironmentId:id,sessionIds:[id]})),
  environments:{mainDirectory(id){if(id==='missing')throw Error('missing');return path.resolve('test-room')}}
 }
 const f=createFixture(t,{registry,mockSessions:['main','missing'].map(sessionId=>({sessionId,agentPreset:'standard'}))})
 const {sessions}=await f.get('/body/public/sessions')
 assert.equal(sessions.find(x=>x.sessionId==='main').workspaceTitle,'test-room')
 assert.equal(sessions.find(x=>x.sessionId==='missing').workspaceTitle,'missing')
})
