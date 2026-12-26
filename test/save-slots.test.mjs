import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { apply } from '../lib/index.js'
import { loadState, saveState } from '../lib/store.js'

function fixture(t) {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'body-save-slots-'))
  const routes = new Map()
  const disposers = []
  const host = {
    webServer: { register(r) { routes.set(`${r.method || 'GET'} ${r.path}`, r); return () => routes.delete(`${r.method || 'GET'} ${r.path}`) } },
    connection: { requestRejection: () => null },
    tools: { register() { return () => {} }, getAll: () => [] },
    systemPrompt: { section() { return () => {} }, context() { return () => {} } },
    agentPresets: { register() { return () => {} } },
    effect(fn) { const d = fn?.(); if (typeof d === 'function') disposers.push(d); return () => {} },
    on() { return () => {} },
    get() { return null },
  }
  apply(host, { home, character: 'slotdemo', publicMode: true })
  const stateFile = path.join(home, 'body-public', 'slotdemo', 'runtime', 'surfcore', 'characters', 'slotdemo', 'body', 'state.json')
  t.after(() => {
    for (const d of disposers.reverse()) try { d() } catch {}
    assert.ok(path.resolve(home).startsWith(path.resolve(os.tmpdir()) + path.sep))
    fs.rmSync(home, { recursive: true, force: true })
  })
  async function get(url) {
    const pathname = new URL(url, 'http://localhost').pathname
    const r = routes.get(`GET ${pathname}`)
    assert.ok(r, `Missing GET ${pathname}`)
    const res = await r.handler(new Request('http://localhost' + url), null, { signal: { aborted: false } })
    return { status: res.status, text: await res.text() }
  }
  async function post(url, body = {}) {
    const r = routes.get(`POST ${url}`)
    assert.ok(r, `Missing POST ${url}`)
    const req = new Request('http://localhost' + url, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    })
    const res = await r.handler(req, null, { signal: { aborted: false } })
    return JSON.parse(await res.text())
  }
  return { home, stateFile, get, post }
}

test('默认 save 目录支持 1-12 号游戏存档槽位、备注、覆盖、下载、删除与读档保留会话绑定', async (t) => {
  const f = fixture(t)
  const saveDir = path.join(f.home, 'body-public', 'slotdemo', 'save')

  // Configure character state, bound session, and mood
  await f.post('/body/public/settings', {
    displayName: '星海',
    ownerName: '船长',
    bindings: { sessions: ['session-keep-me'], presets: [] },
    ui: { theme: 'dark', motion: 'on', sfx: 'on', emergency: false, customTheme: 'yandere' },
  })
  const st = loadState(f.stateFile)
  st.desire = 72
  st.loneliness = 45
  saveState(f.stateFile, st)

  // Save to Slot #1 with custom note
  const rSave1 = await f.post('/body/public/backup', { slot: 1, label: '告白前留档' })
  assert.equal(rSave1.ok, true)
  assert.equal(rSave1.backup.id, 'slot-01.json')
  assert.equal(rSave1.backup.slot, 1)
  assert.equal(rSave1.backup.kind, 'slot')
  assert.equal(rSave1.backup.label, '告白前留档')
  assert.equal(rSave1.backup.displayName, '星海')
  assert.equal(rSave1.backup.phase, 'heat')
  assert.equal(rSave1.backup.phaseLabel, '发情')
  assert.equal(rSave1.backup.theme, 'yandere')
  assert.equal(rSave1.backup.themeLabel, '病娇')
  assert.equal(fs.existsSync(path.join(saveDir, 'slot-01.json')), true)
  assert.equal(fs.existsSync(path.join(saveDir, 'index.json')), true)

  // Reject out-of-range slots
  const rBadSlot = await f.post('/body/public/backup', { slot: 99 })
  assert.equal(rBadSlot.ok, false)

  // Rename slot #1
  const rRen = await f.post('/body/public/backup/rename', { id: 'slot-01.json', label: '病娇线分歧点' })
  assert.equal(rRen.ok, true)
  assert.equal(rRen.backup.label, '病娇线分歧点')

  // Download slot #1 raw JSON
  const dl = await f.get('/body/public/backup/download?id=slot-01.json')
  assert.equal(dl.status, 200)
  const parsedDl = JSON.parse(dl.text)
  assert.equal(parsedDl.format, 'dsh-body-save')
  assert.equal(parsedDl.settings.displayName, '星海')

  // Reject downloading index.json or path traversal
  assert.equal((await f.get('/body/public/backup/download?id=index.json')).status, 400)
  assert.equal((await f.get('/body/public/backup/download?id=../../secret.json')).status, 400)

  // Mutate character name + add another bound session, then load slot #1 with keepBindings: true
  await f.post('/body/public/settings', {
    displayName: '改名后',
    bindings: { sessions: ['session-keep-me', 'session-new-2'], presets: [] },
  })
  const rLoad = await f.post('/body/public/restore', { id: 'slot-01.json', keepBindings: true })
  assert.equal(rLoad.ok, true)
  assert.equal(rLoad.bindingsPreserved, true)
  assert.equal(rLoad.state.publicProfile.displayName, '星海')
  assert.deepEqual(rLoad.state.publicProfile.boundSessions, ['session-keep-me', 'session-new-2'])
  // Safety auto-backup was created in save/
  assert.ok(rLoad.backups.some((b) => b.kind === 'auto' && b.label === '读档前自动保护'))

  // Overwrite slot #1 cleanly (still single slot-01.json)
  const rOver = await f.post('/body/public/backup', { slot: 1, label: '覆盖后的档' })
  assert.equal(rOver.ok, true)
  assert.equal(rOver.backups.filter((b) => b.id === 'slot-01.json').length, 1)

  // Delete slot #1
  const rDel = await f.post('/body/public/backup/delete', { id: 'slot-01.json' })
  assert.equal(rDel.ok, true)
  assert.equal(fs.existsSync(path.join(saveDir, 'slot-01.json')), false)
  assert.equal(rDel.backups.some((b) => b.id === 'slot-01.json'), false)
})

test('旧 backups 目录中的历史备份自动兼容读取、自动保护备份超过12份自动清理且前端含游戏读存档UI', async (t) => {
  const f = fixture(t)
  const legacyDir = path.join(f.home, 'body-public', 'slotdemo', 'backups')
  fs.mkdirSync(legacyDir, { recursive: true })

  // Create a valid save and drop it into legacy backups/
  const exported = JSON.parse((await f.get('/body/public/export')).text)
  const legacyId = '2026-12-20T08-00-00-000Z-11111111-1111-1111-1111-111111111111.json'
  fs.writeFileSync(path.join(legacyDir, legacyId), JSON.stringify(exported, null, 2))

  // Also save slot #2 and generate 14 auto backups to verify auto-pruning caps at 12 while keeping slot #2 & legacy
  await f.post('/body/public/backup', { slot: 2, label: '手动长留档' })
  for (let i = 0; i < 14; i++) {
    await f.post('/body/public/backup', { kind: 'auto', label: `自动保护-${i}` })
  }

  const listRes = JSON.parse((await f.get('/body/public/backups')).text)
  assert.equal(listRes.ok, true)
  assert.ok(listRes.saveDir.endsWith(path.sep + 'save'))
  assert.equal(listRes.slotCount, 12)
  assert.equal(listRes.backups.filter((b) => b.kind === 'auto').length, 12)
  assert.equal(listRes.backups.some((b) => b.id === 'slot-02.json'), true)
  assert.equal(listRes.backups.some((b) => b.id === legacyId && b.legacy === true), true)

  // Can delete legacy backup cleanly too
  const delLegacy = await f.post('/body/public/backup/delete', { id: legacyId })
  assert.equal(delLegacy.ok, true)
  assert.equal(fs.existsSync(path.join(legacyDir, legacyId)), false)

  // Verify compiled client.bundle.js contains the game save/load UI & top-level settings tab
  const bundle = fs.readFileSync(new URL('../lib/client.bundle.js', import.meta.url), 'utf8')
  assert.ok(bundle.includes('存档模式 (SAVE)') && bundle.includes('读档模式 (LOAD)'))
  assert.ok(bundle.includes('默认 save 文件夹') && bundle.includes('本机读档保留已绑定会话'))
  assert.ok(bundle.includes("id:'saves',label:'存档与读档'"))
  assert.equal(bundle.includes('saveOpen'), false)
})
