import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import {agreements, agreementView, hints} from '../lib/agreements.mjs'
import {agreementContext, agreementText} from '../lib/agreements-view.js'
import {fitRoomContext} from '../lib/context-budget.js'
import {createPublicRoom, normalizeRoom} from '../lib/public-room.js'

const T0 = Date.parse('2026-12-19T08:52:55.812+08:00')
const T1830 = Date.parse('2026-12-19T18:30:00+08:00')
const T2021 = Date.parse('2026-12-19T20:21:55.812+08:00')
const T2230 = Date.parse('2026-12-19T22:30:00+08:00')
const T_NEXT_20 = Date.parse('2026-12-20T20:00:00+08:00')

test('#13 复现：建立晚上八点约定、单双句回访履约、仅到家未开聊不误销与到点不自动判失约', () => {
  const openMsg = {id: 'in-13', role: 'owner', at: T0, text: '我今天要出去一趟，说好了晚上八点回来聊聊。'}
  const b0 = agreements([openMsg], T0)
  assert.equal(b0.open.length, 1)
  assert.equal(b0.open[0].kind, 'chat')
  assert.equal(b0.open[0].task, '回来聊聊')
  assert.equal(new Date(b0.open[0].targetAt + 8 * 3600000).toISOString().slice(0, 16), '2026-12-19T20:00')

  // 超过截止时间未核实：保持 open，视图 status 为 unverified，不凭时钟自动判 broken
  const lateView = agreementView(agreements([openMsg], T2230), T2230)
  assert.equal(lateView[0].status, 'unverified')

  // 单句回访与双句回访均正常结案
  for (const text of [
    '我回来了，今天过得怎么样？',
    '我回来了。今天过得怎么样？',
    '我回来了，你吃饭了吗？聊聊吧。'
  ]) {
    const b = agreements([openMsg, {id: 'in-22', role: 'owner', at: T2021, text}], T2021)
    assert.equal(b.open.length, 0, text)
    assert.equal(b.settled.length, 1, text)
    assert.equal(b.settled[0].outcome, 'fulfilled')
    assert.equal(b.settled[0].timing, 'within')
    assert.equal(b.settled[0].offsetMinutes, 21)
  }

  // 仅到家或明确拒绝聊天：不误销 chat 约定
  for (const text of ['我回来了。', '我回来了。今天太累不能聊，先睡了。']) {
    const b = agreements([openMsg, {id: 'in-nochat', role: 'owner', at: T2021, text}], T2021)
    assert.equal(b.open.length, 1, text)
    assert.equal(b.settled.length, 0, text)
  }
})

test('改期、取消、显式失约、早到/迟到时机及跨逗号日期继承', () => {
  const base = {id: 'p1', role: 'owner', at: T0, text: '我今天要出去一趟，说好了晚上八点回来聊聊。'}

  // 改期到次日晚九点
  const post = agreements([
    base,
    {id: 'p2', role: 'owner', at: T1830, text: '今晚八点的约定改到明天晚上九点了。'}
  ], T1830)
  assert.equal(post.open.length, 1)
  assert.equal(post.open[0].postponed, 1)
  assert.equal(post.open[0].changes[0].id, 'p2')
  assert.equal(post.open[0].changes[0].wasOverdue, false)
  assert.equal(new Date(post.open[0].targetAt + 8 * 3600000).toISOString().slice(0, 16), '2026-12-20T21:00')

  // 取消 vs 显式失约
  const cancelled = agreements([base, {id: 'c1', role: 'owner', at: T1830, text: '今晚八点来不了了，先取消吧。'}], T1830)
  assert.equal(cancelled.settled[0].outcome, 'cancelled')
  const broken = agreements([base, {id: 'b1', role: 'owner', at: T2230, text: '抱歉，今晚八点我失约了。'}], T2230)
  assert.equal(broken.settled[0].outcome, 'broken')

  // 提前与迟到时机
  const early = agreements([base, {id: 'e1', role: 'owner', at: T1830, text: '我提前回来了，来聊聊吧。'}], T1830)
  assert.equal(early.settled[0].timing, 'early')
  const late = agreements([base, {id: 'l1', role: 'owner', at: T2230, text: '我回来了，来聊聊今天的事吧。'}], T2230)
  assert.equal(late.settled[0].timing, 'late')

  // 跨逗号继承明天日期
  const tomorrow = agreements([{id: 'tm1', role: 'owner', at: T0, text: '我明天要出去一趟，说好了晚上八点回来聊聊。'}], T0)
  assert.equal(tomorrow.open.length, 1)
  assert.equal(tomorrow.open[0].targetAt, T_NEXT_20)
})

test('任务型约定剥离前导“前”与交付确认，普通来信或否定句不误销', () => {
  const ask = {id: 't1', role: 'owner', at: T0, text: '我今晚八点前把报告发给你。'}
  const b0 = agreements([ask], T0)
  assert.equal(b0.open.length, 1)
  assert.equal(b0.open[0].kind, 'task')
  assert.equal(b0.open[0].subject, '报告')

  // 普通回来与否定句都不结案
  const b1 = agreements([
    ask,
    {id: 'r1', role: 'owner', at: T2021, text: '我回来了，聊聊吧。'},
    {id: 'r2', role: 'assistant', at: T2021 + 60000, text: '我还没收到你的报告呢。', delivered: true}
  ], T2021 + 60000)
  assert.equal(b1.open.length, 1)
  assert.equal(b1.settled.length, 0)

  // 对方明确确认收到报告才结案
  const b2 = agreements([
    ask,
    {id: 'r3', role: 'assistant', at: T2021 + 120000, text: '收到你的报告了，谢谢。', delivered: true}
  ], T2021 + 120000)
  assert.equal(b2.open.length, 0)
  assert.equal(b2.settled.length, 1)
  assert.equal(b2.settled[0].outcome, 'fulfilled')

  // 长定语句与修饰词剥离：「把整理好的照片发给你」提取 subject="照片" 并可被「收到你的照片了」结案
  const longAsk = {id: 't2', role: 'owner', at: T0, text: '我今天下午四点前把整理好的照片发给你。'}
  const b3 = agreements([longAsk], T0)
  assert.equal(b3.open.length, 1)
  assert.equal(b3.open[0].subject, '照片')
  const b4 = agreements([
    longAsk,
    {id: 'r4', role: 'assistant', at: T1830, text: '收到你的照片了！', delivered: true}
  ], T1830)
  assert.equal(b4.open.length, 0)
  assert.equal(b4.settled.length, 1)
})

test('不确定、疑问、否定、转述、引号、第二人称指派与多约定歧义反例', () => {
  const negatives = [
    '如果今晚八点有空就回来聊聊。',
    '我尽量今晚八点回来聊聊。',
    '今晚八点回来聊聊好吗？',
    '我今晚八点不给你发报告。',
    '说好了今晚八点你发给我报告。',
    '他说今晚八点一定回来。',
    '“我今晚八点一定回来聊聊”',
    '昨天说好了今晚八点回来聊聊。'
  ]
  for (const [i, text] of negatives.entries()) {
    const b = agreements([{id: 'n' + i, role: 'owner', at: T0, text}], T0)
    assert.equal(b.open.length, 0, 'should not open: ' + text)
  }

  // 多约定歧义：不误销其中任何一项，进入 unresolved
  const multi = agreements([
    {id: 'm1', role: 'owner', at: T0, text: '我一定今晚八点回来聊聊。'},
    {id: 'm2', role: 'owner', at: T0 + 60000, text: '我一定今晚九点回来聊聊。'},
    {id: 'm3', role: 'owner', at: T2021, text: '我回来了，聊聊吧。'}
  ], T2021)
  assert.equal(multi.open.length, 2)
  assert.equal(multi.settled.length, 0)
  assert.ok(multi.unresolved.includes('m3'))
})

test('agreementContext 作用域过滤、未送达/撤回排除与 agreementHints 防伪造', () => {
  const records = [
    {id: 'u1', scope: 'owner', role: 'owner', source: 'native-private', preset: 'body-public-demo', at: new Date(T0).toISOString(), text: '今晚八点回来聊聊。'},
    {id: 'bad-scope', scope: 'group', role: 'owner', source: 'native-private', preset: 'body-public-demo', at: new Date(T0).toISOString(), text: '我一定今晚九点回来聊聊。'},
    {id: 'undelivered', scope: 'owner', role: 'assistant', source: 'bridge-private', delivered: false, at: new Date(T0).toISOString(), text: '我保证今晚十点发报告。'},
    {id: 'wake-noise', scope: 'owner', role: 'owner', source: 'native-private', preset: 'body-public-demo', at: new Date(T0).toISOString(), text: '【房间唤醒】今晚十点一定回来。'}
  ]
  const ctx0 = agreementContext(records, [], T0 + 1000, r => r.preset === 'body-public-demo')
  assert.equal(ctx0.items.length, 0)
  assert.equal(ctx0.review.length, 1)
  assert.equal(ctx0.review[0].id, 'u1')

  // 合法 hints 仅接受可见原文子串；伪造 source/quote/task 一律忽略
  const saved = hints([
    {source: 'u1', quote: '今晚八点回来聊聊。', task: '回来聊聊'},
    {source: 'u1', quote: '伪造原句', task: '伪造'},
    {source: 'missing', quote: '今晚八点回来聊聊。', task: '回来聊聊'}
  ], ctx0.review)
  assert.equal(saved.length, 1)

  // 带入已完成 run 的 agreementHints 后，约定建账并进入提示文本；撤回原消息后立即消失
  const runs = [{id: 'r1', status: 'completed', historical: false, finishedAt: new Date(T0 + 2000).toISOString(), agreementHints: saved}]
  const ctx1 = agreementContext(records, runs, T0 + 3000, r => r.preset === 'body-public-demo')
  assert.equal(ctx1.items.length, 1)
  assert.match(agreementText(ctx1), /回来聊聊/)

  records[0].revoked = true
  const ctx2 = agreementContext(records, runs, T0 + 4000, r => r.preset === 'body-public-demo')
  assert.equal(ctx2.items.length, 0)
  assert.equal(agreementText(ctx2), '')
})

test('公开小窝集成：agreementHints 落账、撤回日记失效与 fitRoomContext 预算裁剪', async () => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'body-agree-'))
  try {
    let clock = T0 + 60000
    const records = [
      {id: 'u-room', scope: 'owner', role: 'owner', source: 'native-private', preset: 'body-public-demo', at: new Date(T0).toISOString(), text: '今晚八点回来聊聊。'}
    ]
    const profile = {
      features: {growth: true, body: true},
      local: {life: true, interests: ['draw'], experiences: true},
      room: normalizeRoom({enabled: true, provider: 'p', model: 'm', maxDailyCalls: 4})
    }
    const settings = {read: () => profile}
    let room
    const readAgreements = (now = clock) => {
      const state = room?.store.read()
      const retracted = new Set((state?.diaries || []).filter(d => d.retracted).map(d => d.runId))
      return agreementContext(records, (state?.runs || []).filter(r => !retracted.has(r.id)), now, () => true)
    }
    room = createPublicRoom({
      home,
      character: 'demo',
      settings,
      now: () => clock,
      readBody: () => ({vitals: {energy: 80, fatigue: 10, comfort: 90, hunger: 20}, selfGrowth: {paused: false, corePersona: {locked: false}}, personality: {locked: false}}),
      commitActivity: async (act, reqId) => ({bodyEventId: 'local-life:' + reqId}),
      readSources: () => [],
      writeOwnerNote: () => ({id: 'note-1'}),
      getModel: () => ({}),
      identity: () => ({name: '大肥鱼', owner: '主人'}),
      readAgreements,
      modelCall: async (_llm, _cfg, prompt) => {
        assert.equal(prompt.agreements.review[0].id, 'u-room')
        return {
          raw: JSON.stringify({
            activity: 'observe',
            mood: '安静',
            diary: '自己安静待了一会儿。',
            sourceIds: [],
            nextWakeMinutes: 120,
            agreementHints: [
              {source: 'u-room', quote: '今晚八点回来聊聊。', task: '回来聊聊'},
              {source: 'fake', quote: '假消息', task: '假'}
            ]
          }),
          usage: null
        }
      }
    })
    const res = await room.wake({requestId: 'req-1', kind: 'activity'})
    assert.equal(res.run.agreementHints.length, 1)
    assert.equal(readAgreements(clock + 1000).items.length, 1)

    // 撤回对应日记后，该 run 的 agreementHints 立即失效
    room.retractDiary({id: res.diary.id, reason: '测试撤回'})
    assert.equal(readAgreements(clock + 2000).items.length, 0)

    // fitRoomContext 预算紧张时优先裁剪 agreements 而非直接溢出
    const tight = fitRoomContext({
      persona: '短人设',
      identity: {name: '大肥鱼'},
      sources: [{id: 's1', text: 'a'.repeat(500)}],
      agreements: {items: [{id: 'a1', task: '回来聊聊'}], review: [{id: 'r1', text: 'x'.repeat(200)}]}
    }, {maxBytes: 1050})
    assert.equal(tight.agreements?.review?.length || 0, 0)
  } finally {
    fs.rmSync(home, {recursive: true, force: true})
  }
})
