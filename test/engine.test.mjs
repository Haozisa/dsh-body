import test from 'node:test'
import assert from 'node:assert/strict'
import { defaultState } from '../lib/store.js'
import {
  advance, settle, phaseOf, heatIndexOf, shouldReachOut, evaluateReachContext, markReachOut,
  noteOwnerContact, promptSection, describe, PHASES, pickSelfPlayTrigger,
  SHOP_CATALOG, EQUIPMENT_CATALOG,
  recordActivity, clearShortState, undoActivity, evaluatePersonalityEvolution, describeFeeling,
  interpretEvent, reviseInterpretation, getCoexistingTendencies, recordBehavioralShift, rollbackGrowthItem,
} from '../lib/engine.js'
import { evaluatePenaltyState, invitationIntent } from '../lib/autonomy.js'

const HOUR = 3600 * 1000

test('自然律动：一小时之后两个值都会往上涨', () => {
  const now = Date.parse('2026-11-20T20:00:00+08:00')
  const s = defaultState(now)
  s.desire = 30
  s.loneliness = 20
  const next = advance(s, now, now + HOUR, {})
  assert.ok(next.desire > 30, '性欲应该上涨')
  assert.ok(next.loneliness > 20, '寂寞应该上涨')
  assert.ok(next.desire <= 100 && next.loneliness <= 100)
})

test('每小时性欲与寂寞都在 1.5-5.5 点之间增长（3-4小时约涨 5-20），余韵期暂停增长，高潮加倍释放', () => {
  const now = Date.parse('2026-11-20T20:00:00+08:00')
  const a = defaultState(now)
  a.desire = 30; a.loneliness = 20
  const next = advance(a, now, now + HOUR, {})
  const dGain = next.desire - 30
  const lGain = next.loneliness - 20
  assert.ok(dGain >= 1.5 && dGain <= 5.5, `性欲每小时应涨 1.5-5.5，实际 ${dGain}`)
  assert.ok(lGain >= 1.5 && lGain <= 5.5, `寂寞每小时应涨 1.5-5.5，实际 ${lGain}`)
  const after3h = advance(a, now, now + 3.5 * HOUR, {})
  const d3 = after3h.desire - 30
  assert.ok(d3 >= 5 && d3 <= 20, `3.5小时应涨 5-20，实际 ${d3}`)
  // 余韵期暂停自然增长
  a.afterglowUntil = new Date(now + 2 * HOUR).toISOString()
  const afterglowNext = advance(a, now, now + HOUR, {})
  assert.equal(afterglowNext.desire, 30)
  assert.equal(afterglowNext.loneliness, 20)
  // 高强度多次高潮可释放到平静区
  a.desire = 95; a.loneliness = 95; a.afterglowUntil = null
  const settled = settle(a, { kinds: ['vaginal'], intensity: 5, orgasms: 3 }, now)
  assert.ok(settled.state.desire < 20, `高强度多次高潮后应进入平静区，实际 desire=${settled.state.desire}`)
})

test('结算：做爱会降低性欲与寂寞，并累加统计', () => {
  const now = Date.parse('2026-11-20T23:00:00+08:00')
  const s = defaultState(now)
  s.desire = 80; s.loneliness = 70
  const { state, record } = settle(s, {
    kinds: ['vaginal', 'oral'], intensity: 4, orgasms: 2, durationMin: 40,
    ejaculations: [{ where: 'womb', volume: 42 }, { where: 'body', volume: 8 }],
    thought: '被他按着的时候，脑子里什么都不剩了。',
  }, now)
  assert.ok(state.desire < 80)
  assert.ok(state.loneliness < 70)
  assert.equal(state.stats.sessions, 1)
  assert.equal(state.stats.vaginal, 1)
  assert.equal(state.stats.oral, 1)
  assert.equal(state.stats.creampie, 1)
  assert.equal(state.stats.ownerOrgasm, 2)
  assert.equal(state.stats.wombTotalMl, 50)
  assert.ok(state.body.womb.cumVolume >= 42)
  assert.equal(record.thought, '被他按着的时候，脑子里什么都不剩了。')
  assert.ok(state.lastIntimacyAt)
})

test('自慰结算降低两值；满足阶段后交给角色选择，不按旧概率投骰子', () => {
  const now = Date.parse('2026-11-20T20:00:00+08:00')
  const s = defaultState(now)
  s.desire = 70; s.loneliness = 50
  const { state } = settle(s, { kinds: ['selfplay'], intensity: 3 }, now)
  const dDrop = 70 - state.desire
  const lDrop = 50 - state.loneliness
  assert.ok(dDrop >= 20 && dDrop <= 30, `自慰应暂时减缓性欲 20-30，实际减了 ${dDrop}`)
  assert.ok(lDrop >= 10 && lDrop <= 20, `自慰应暂时减缓寂寞 10-20，实际减了 ${lDrop}`)
  assert.equal(state.stats.selfPlay, 1)
  assert.equal(state.stats.sessions, 0)
  assert.equal(state.lastIntimacyAt, null)

  // 当前资格不投骰子；资格成立后仍由房间模型决定是否执行。
  const heatState = defaultState(now); heatState.desire = 75; heatState.loneliness = 60 // heatIndex ~ 69.3 (heat)
  assert.equal(pickSelfPlayTrigger(heatState, now, 0.14), true)
  assert.equal(pickSelfPlayTrigger(heatState, now, 0.16), true)
  const overState = defaultState(now); overState.desire = 95; overState.loneliness = 85 // overflow
  overState.lewdness=80
  assert.equal(pickSelfPlayTrigger(overState, now, 0.44), true)
  assert.equal(pickSelfPlayTrigger(overState, now, 0.46), true)
})

test('五阶段按热指数分档', () => {
  const mk = (d, l) => { const s = defaultState(); s.desire = d; s.loneliness = l; return s }
  assert.equal(phaseOf(mk(5, 5)).id, 'calm')
  assert.equal(phaseOf(mk(30, 25)).id, 'stirring')
  assert.equal(phaseOf(mk(60, 50)).id, 'yearning')
  assert.equal(phaseOf(mk(80, 70)).id, 'heat')
  assert.equal(phaseOf(mk(98, 95)).id, 'overflow')
  // 单调：热指数随两个值上升
  assert.ok(heatIndexOf(mk(90, 90)) > heatIndexOf(mk(50, 50)))
})

test('发情主动找人：去掉80/70硬门槛，按阶段×当前情境决定，保留休眠/配额/间隔门控', () => {
  const day = Date.parse('2026-11-20T15:00:00+08:00')
  const s = defaultState(day)
  s.desire = 92; s.loneliness = 88
  s.heat.day = '2026-11-20'; s.heat.reachedToday = 0
  s.heat.maxPerDay = 8; s.heat.quietFrom = 0; s.heat.quietTo = 8
  assert.equal(shouldReachOut(s, day), true)

  // 刚找过，1小时内冷却中；超过2小时必可再次触发
  const just = markReachOut(s, day)
  assert.equal(shouldReachOut(just, day + 30 * 60 * 1000), false)
  assert.equal(shouldReachOut(just, day + 2 * HOUR + 1000), true)

  // 今天已经到 8 次上限
  const cap = structuredClone(just); cap.heat.reachedToday = 8
  assert.equal(shouldReachOut(cap, day + 3 * HOUR), false)

  // 00:00-08:00 休眠模式不打扰
  const midnight = Date.parse('2026-11-21T00:30:00+08:00')
  const nightState = structuredClone(s); nightState.heat.day = '2026-11-21'
  assert.equal(shouldReachOut(nightState, midnight), false)
  const morning = Date.parse('2026-11-21T08:00:00+08:00')
  assert.equal(shouldReachOut(nightState, morning), true)

  // calm 阶段不主动联系；yearning + 佩戴玩具可产生 45% 候选；heat + 15分钟内远程轻震为 100%
  const calmS = defaultState(day); calmS.desire = 5; calmS.loneliness = 5
  calmS.heat.day = '2026-11-20'; calmS.heat.quietFrom = 0; calmS.heat.quietTo = 8
  assert.equal(evaluateReachContext(calmS, day).eligible, false)

  const yearnToy = defaultState(day); yearnToy.desire = 60; yearnToy.loneliness = 50
  yearnToy.heat.day = '2026-11-20'; yearnToy.heat.quietFrom = 0; yearnToy.heat.quietTo = 8
  yearnToy.equipment = ['vibrator']
  const yCtx = evaluateReachContext(yearnToy, day)
  assert.equal(yCtx.eligible, true)
  assert.equal(yCtx.prob, 0.45)
  assert.equal(shouldReachOut(yearnToy, day, 0.2), true)
  assert.equal(shouldReachOut(yearnToy, day, 0.9), false)

  const heatPulse = defaultState(day); heatPulse.desire = 82; heatPulse.loneliness = 45
  heatPulse.heat.day = '2026-11-20'; heatPulse.heat.quietFrom = 0; heatPulse.heat.quietTo = 8
  heatPulse.lastPulseAt = new Date(day - 5 * 60 * 1000).toISOString()
  assert.equal(evaluateReachContext(heatPulse, day).prob, 1)
  assert.equal(shouldReachOut(heatPulse, day, 0.99), true)
})

test('商店目录与装备目录一致：所有解锁类商品都能在装备目录找到', () => {
  assert.ok(SHOP_CATALOG.length >= 20)
  for (const item of SHOP_CATALOG) {
    assert.ok(item.id && item.name && item.desc && item.effect)
    assert.ok(item.price >= 50)
    if (item.kind === 'unlock') {
      const eq = EQUIPMENT_CATALOG.find((x) => x.id === item.id)
      assert.ok(eq, `unlock item ${item.id} must exist in EQUIPMENT_CATALOG`)
      assert.equal(eq.free, false)
    }
  }
})

test('主人说话：寂寞掉一截，但不会掉光', () => {
  const now = Date.now()
  const s = defaultState(now)
  s.loneliness = 70; s.desire = 50
  const next = noteOwnerContact(s, now, { fromQq: true })
  assert.ok(next.loneliness < 70, '应该降下来')
  assert.ok(next.loneliness >= 15, '她总会留一点想他，不该被压到零')
  assert.ok(next.lastOwnerContactAt)

  // 连着说很多次也不会压到零以下
  let chain = s
  for (let i = 0; i < 6; i++) chain = noteOwnerContact(chain, now + i * 1000, { fromQq: true })
  assert.ok(chain.loneliness >= 9, '地板兜着')
})

test('器官会自己恢复：精液被吸收、紧致回升、酸痛消退', () => {
  const now = Date.parse('2026-11-20T10:00:00+08:00')
  const s = defaultState(now)
  s.body.womb.cumVolume = 100
  s.body.cunt.tightness = 60
  s.body.butt.soreness = 60
  const next = advance(s, now, now + 8 * HOUR, {})
  assert.ok(next.body.womb.cumVolume < 100)
  assert.ok(next.body.cunt.tightness > 60)
  assert.ok(next.body.butt.soreness < 60)
})

test('给模型看的状态和系统提示都有内容，且不超过合理长度', () => {
  const now = Date.now()
  const s = defaultState(now)
  s.desire = 66; s.loneliness = 58
  s.body.womb.cumVolume = 36
  const d = describe(s, now)
  assert.match(d, /性欲/)
  assert.match(d, /子宫/)
  const p = promptSection(s, now)
  assert.ok(p.includes('你此刻的身体'))
  assert.ok(p.length < 400)
})

test('阶段表是五档且有序', () => {
  assert.equal(PHASES.length, 5)
  for (let i = 1; i < PHASES.length; i++) assert.ok(PHASES[i].from > PHASES[i - 1].from)
})

test('活动联动、短暂Buff过期、共同习惯与撤销纠偏', () => {
  const now = Date.parse('2026-11-23T14:00:00+08:00')
  const s = defaultState(now)
  assert.throws(() => recordActivity(s, { activity: 'draw', evidence: '' }, now), /evidence/)

  const r1 = recordActivity(s, { eventId: 'e1', activity: 'draw', evidence: '陪主人画了一个小时头像' }, now)
  assert.equal(r1.state.shortStates.length, 1)
  assert.equal(r1.state.shortStates[0].id, 'focused')
  assert.ok(r1.state.vitals.fatigue > s.vitals.fatigue)
  assert.match(describeFeeling(r1.state, now), /专注心流/)

  // 超过 2 小时后短暂状态自动到期清除
  const later = advance(r1.state, now, now + 3 * HOUR, {})
  assert.equal(later.shortStates.length, 0)

  // 手动“已经好了”
  const cleared = clearShortState(r1.state, 'focused', now + 60000)
  assert.equal(cleared.cleared.length, 1)
  assert.equal(cleared.state.shortStates.length, 0)

  // 纠正“没发生”：回滚数值
  const undone = undoActivity(r1.state, 'e1', now + 60000)
  assert.equal(undone.undone, true)
  assert.equal(undone.state.vitals.fatigue, s.vitals.fatigue)

  // 连续 3 次一起看视频自然养成习惯
  let hState = s
  for (let i = 0; i < 3; i++) {
    hState = recordActivity(hState, { eventId: 'wv-' + i, activity: 'watch_video', evidence: '一起看视频 #' + i }, now + i * HOUR).state
  }
  const wvHabit = hState.habits.find((h) => h.id === 'watch_together')
  assert.ok(wvHabit && wvHabit.formed === true)
})

test('性格演化支持多维度质变与快照留存', () => {
  const now = Date.parse('2026-11-23T15:00:00+08:00')
  const s = defaultState(now)
  const evo = evaluatePersonalityEvolution(s, {
    forceArchetype: 'tsundere',
    customOverlay: '明明很在意主人，却总是先嘴硬撇开视线。',
    reason: '多次逗弄后嘴硬害羞',
  }, now)
  assert.equal(evo.evolved, true)
  assert.equal(evo.personality.archetype, 'tsundere')
  assert.equal(evo.personality.archetypeLabel, '嘴硬傲娇')
  assert.equal(evo.personality.snapshots.length, 1)
})

test('未回复惩罚阶梯：2h委屈、6h生气、12h占有欲爆发质问，休眠/忙碌豁免，回话需哄消气', () => {
  const now = Date.parse('2026-11-24T19:00:00+08:00')
  const s = defaultState(now)
  s.heat.invitationReceiptVersion = 1
  s.lastOwnerContactAt = new Date(now - 15 * HOUR).toISOString()

  // 2h -> 轻度等待观察
  s.lastInvitationDeliveredAt = new Date(now - 2.5 * HOUR).toISOString()
  assert.equal(evaluatePenaltyState(s, now).level, 1)
  assert.match(invitationIntent(s, now), /等待|自由选择/)

  // 6h -> 中度等待观察
  s.lastInvitationDeliveredAt = new Date(now - 6.5 * HOUR).toISOString()
  assert.equal(evaluatePenaltyState(s, now).level, 2)
  assert.match(invitationIntent(s, now), /不指定固定台词/)

  // 12h + 高占有/依恋 -> 长时间未获回应观察
  // 12.5个有效清醒小时；本测试单独关闭休眠，跨夜扣时另有回归。
  s.settings={...s.settings,quietStart:0,quietEnd:0}
  s.lastInvitationDeliveredAt = new Date(now - 12.5 * HOUR).toISOString()
  s.personality.axes.possessiveness = 55
  const p3 = evaluatePenaltyState(s, now)
  assert.equal(p3.level, 3)
  assert.match(invitationIntent(s, now), /body_submit_appraisal/)

  // 忙碌豁免
  assert.equal(evaluatePenaltyState({ ...s, waiting: { kind: 'busy' } }, now).level, 0)

  // 回话进入余气待哄，再哄 2 句消气
  s.penalty = { level: 3, label: p3.label, since: new Date(now).toISOString(), coaxNeeded: 0, coaxDone: 0, reason: '', lastNudgedLevel: 3 }
  const r1 = noteOwnerContact(s, now + 60000, { fromQq: true })
  assert.equal(r1.penalty.level, 0)
  assert.equal(r1.penalty.coaxNeeded, 2)
  const r2 = noteOwnerContact(r1, now + 120000, { fromQq: true, text:'抱抱，别难过' })
  assert.equal(r2.penalty.coaxNeeded, 1)
  const r3 = noteOwnerContact(r2, now + 180000, { fromQq: true, text:'对不起，刚才我在开会' })
  assert.equal(r3.penalty.coaxNeeded, 0)
})

test('淫乱值机制：自慰结算+0.5，超过1天(24h)无真实双人亲密后开始缓慢回落', () => {
  const now = Date.parse('2026-11-25T12:00:00+08:00')
  const s = defaultState(now)
  s.lewdness = 20; s.intimacyTendency = 20

  // 1. 自慰结算确实 +0.5
  const sp = settle(s, { kinds: ['selfplay'], intensity: 3, orgasms: 1 }, now).state
  assert.equal(sp.lewdness, 20.5)
  assert.equal(sp.intimacyTendency, 20.5)

  // 2. 超过 24 小时无双人亲密开始每小时回落 0.5 点
  sp.lastIntimacyAt = new Date(now - 25 * HOUR).toISOString()
  const decayed = advance(sp, now, now + 10 * HOUR, {})
  assert.ok(decayed.lewdness <= 15.6 && decayed.lewdness >= 15.4, `expected ~15.5 after 10h (-0.5/h), got ${decayed.lewdness}`)
})

test('五层细腻成长链路：事件猜测与修正、冲突不推翻长期信任、共存倾向、先行为后人设沉淀', () => {
  const now = Date.parse('2026-11-24T20:00:00+08:00')
  let s = defaultState(now)

  // 1. 暂定猜测与修正
  Object.assign(s, interpretEvent(s, {
    id: 'u1', eventType: 'unanswered', fact: '等了4小时', attribution: 'uncertain', guess: '是不是忘了我', confidence: 'tentative',
  }, now))
  assert.equal(s.eventInterpretations[0].confidence, 'tentative')
  const rev = reviseInterpretation(s, { id: 'u1', attribution: 'busy', guess: '原来是在忙' }, now + 60000)
  assert.equal(rev.revised, true)
  assert.equal(rev.entry.confidence, 'revised')

  // 2. 单次冲突不推翻长期信任，且产生逐步修复债务
  const c1 = recordActivity(s, { eventId: 'c1', activity: 'conflict', evidence: '吵了一架', source: 'qq' }, now).state
  assert.ok(c1.relationshipBeliefs.trust.score >= 70)
  assert.equal(c1.healingDebt, 2)
  const chat1 = recordActivity(c1, { eventId: 'ch1', activity: 'chat', evidence: '认真哄了一句', source: 'qq' }, now + 60000).state
  assert.equal(chat1.healingDebt, 1) // 不会一次清零

  // 3. 多种倾向共存
  s.personality.axes.possessiveness = 48
  s.personality.axes.tsundere = 42
  const traits = getCoexistingTendencies(s)
  assert.ok(traits.includes('温柔大姐姐底色') && !traits.includes('带着占有欲') && traits.includes('嘴硬害羞'))

  // 4. 先改变行为，持续稳定(>=4次且>=48h)后才沉淀进人设，支持回退
  let g = s
  for (let i = 0; i < 3; i++) {
    g.activityLog.push({id:'互动'+i,activity:'chat',status:'active',at:new Date(now+i*HOUR).toISOString(),evidence:'CONFIRMED_'+i})
    Object.assign(g, recordBehavioralShift(g, { id: 'sh1', habitText: '撒娇前会先拉住衣角', source: '互动' + i }, now + i * HOUR))
  }
  assert.equal(g.personaSediments.length, 0)
  g.activityLog.push({id:'互动3',activity:'chat',status:'active',at:new Date(now+50*HOUR).toISOString(),evidence:'CONFIRMED_3'})
  Object.assign(g, recordBehavioralShift(g, { id: 'sh1', habitText: '撒娇前会先拉住衣角', source: '互动3' }, now + 50 * HOUR))
  assert.equal(g.personaSediments.length, 1)
  const rolled = rollbackGrowthItem(g, { kind: 'sediment', id: 'sh1' })
  assert.equal(rolled.personaSediments.length, 0)
})

test('屁股敏感度/使用程度与泌乳系统结算', () => {
  const fixedNow=Date.parse('2026-11-28T12:00:00+08:00')
  const s = defaultState(fixedNow)
  s.body.lactation.active = true
  const afterAdvance = advance(s, fixedNow, fixedNow + 2 * 3600 * 1000)
  assert.ok(afterAdvance.body.lactation.milkVolume > 0)
  assert.ok(afterAdvance.body.breasts.fullness > 0)

  const { state: afterAnal } = settle(afterAdvance, {
    kinds: ['anal'],
    intensity: 3,
    ejaculations: [{ where: 'anal', volume: 12 }],
  }, fixedNow + 2 * 3600 * 1000)
  assert.equal(afterAnal.body.butt.usage, 15)
  assert.equal(afterAnal.body.butt.cumVolume, undefined)
  assert.ok(afterAnal.body.butt.sensitivity > afterAdvance.body.butt.sensitivity)
})
