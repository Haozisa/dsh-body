/**
 * 商店双模式（together / solo）、访问会话（ShopVisit）与明确展示/赠送（reveal）服务（P4）。
 *
 * 硬边界：
 * - 缺失 mode / visitId 的旧请求对装备/消耗品一律按 solo（owner_only）兼容，绝不意外公开秘密购买。
 * - together 模式记录共同逛商店/成交事件、生成记忆 outbox 与 Room outbox，但不编造“角色主动挑选或喜欢”的对白。
 * - solo 模式只在管理端记账，不入角色可见记忆、Room 剧情或角色上下文；后续 reveal 单次只披露被展示的某一件。
 * - 一起逛但取消购买时，只更新 visit.status='cancelled'，绝不扣券、不增加所有权、不写假购买。
 */

import { SHOP_CATALOG, phaseOf, nudgePersonalityAxes } from './engine.js'
import { getEquipmentItem } from './toy-catalog.js'
import { ensureToyState, legacyInstanceId, findInstance } from './toy-state.js'

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const VALID_MODES = new Set(['together', 'solo'])

function queueMemoryOutbox(state, payload, { surfcoreRoot, character }) {
  const id = String(payload.eventId || '').trim().slice(0, 160)
  if (!id) return
  const cur = Array.isArray(state.memoryOutbox) ? state.memoryOutbox : []
  if (cur.some((x) => x.id === id)) return
  state.memoryOutbox = [...cur, { id, payload: { surfcoreRoot, character, ...payload, eventId: id } }]
}

function queueRoomShopOutbox(state, payload) {
  const id = String(payload.id || '').trim().slice(0, 160)
  if (!id) return
  const cur = Array.isArray(state.roomShopOutbox) ? state.roomShopOutbox : []
  if (cur.some((x) => x.id === id)) return
  state.roomShopOutbox = [...cur, { id, ...payload }].slice(-100)
}

/**
 * 创建或更新商店访问会话（together | solo），或取消/关闭浏览（不产生买入事实）。
 */
export function manageShopVisit(state, input = {}, now = Date.now()) {
  const next = structuredClone(state || {})
  ensureToyState(next, now)
  const action = String(input?.action || 'open').trim().toLowerCase()
  const visitId = String(input?.visitId || `visit-${now}-${Math.random().toString(36).slice(2, 6)}`).trim().slice(0, 160)
  const isoNow = new Date(now).toISOString()

  if (action === 'cancel' || action === 'close') {
    const idx = (next.shopVisits || []).findIndex((v) => v.visitId === visitId)
    if (idx < 0) return { ok: false, code: 'SHOP_VISIT_NOT_FOUND', error: '商店会话 visitId 不存在', state }
    const old = next.shopVisits[idx]
    const hasPurchases = Array.isArray(old.purchasedTransactionIds) && old.purchasedTransactionIds.length > 0
    const updated = {
      ...old,
      status: (action === 'cancel' && !hasPurchases) ? 'cancelled' : 'closed',
      closedAt: isoNow,
      updatedAt: isoNow,
      ...(Array.isArray(input?.actualInteractionEventIds) ? { actualInteractionEventIds: [...new Set(input.actualInteractionEventIds.map(String))] } : {}),
    }
    next.shopVisits[idx] = updated
    return { ok: true, duplicate: false, visit: updated, state: next }
  }

  const mode = String(input?.mode || '').trim().toLowerCase()
  if (!VALID_MODES.has(mode)) {
    return { ok: false, code: 'SHOP_INVALID_MODE', error: '商店模式必须为 together（一起逛）或 solo（独自逛）', state }
  }

  const existing = (next.shopVisits || []).find((v) => v.visitId === visitId)
  if (existing) {
    if (existing.mode !== mode) {
      return { ok: false, code: 'SHOP_VISIT_CONFLICT', error: '同一 visitId 不能切换购买模式', state }
    }
    return { ok: true, duplicate: true, visit: existing, state }
  }

  const visit = {
    visitId,
    mode,
    characterId: String(input?.characterId || 'xi'),
    createdAt: isoNow,
    updatedAt: isoNow,
    status: 'open',
    purchasedTransactionIds: [],
    actualInteractionEventIds: Array.isArray(input?.actualInteractionEventIds)
      ? [...new Set(input.actualInteractionEventIds.map(String))]
      : [],
  }
  next.shopVisits = [...(next.shopVisits || []), visit].slice(-50)
  return { ok: true, duplicate: false, visit, state: next }
}

/**
 * 统一交易成交（校验模式/visitId、transactionId 幂等与冲突、余额、库存可见性、together/solo 事件分离）。
 */
export function executeShopPurchase(state, input = {}, now = Date.now(), { surfcoreRoot = '', character = 'xi' } = {}) {
  const id = String(input?.id || input?.catalogId || '').trim()
  const item = SHOP_CATALOG.find((x) => x.id === id)
  if (!item) return { ok: false, code: 'SHOP_UNKNOWN_ITEM', error: '未知商品', state }

  const transactionId = String(input?.transactionId || '').trim()
  if (!transactionId || transactionId.length > 160) {
    return { ok: false, code: 'SHOP_MISSING_TRANSACTION_ID', error: '缺少有效交易ID', state }
  }

  const next = structuredClone(state || {})
  ensureToyState(next, now)

  // 解析 visit 与双模式（严格服务端仲裁，缺 mode/visitId 按 solo 兼容）
  const rawVisitId = input?.visitId ? String(input.visitId).trim().slice(0, 160) : ''
  const rawMode = input?.mode !== undefined && input?.mode !== null ? String(input.mode).trim().toLowerCase() : ''
  if (rawMode && !VALID_MODES.has(rawMode)) {
    return { ok: false, code: 'SHOP_INVALID_MODE', error: '无效的商店模式：' + rawMode, state }
  }

  let visit = null
  let resolvedMode = rawMode || ''
  if (rawVisitId) {
    visit = (next.shopVisits || []).find((v) => v.visitId === rawVisitId)
    if (!visit) {
      return { ok: false, code: 'SHOP_VISIT_NOT_FOUND', error: '指定的商店会话 visitId 不存在', state }
    }
    if (visit.status === 'cancelled') {
      return { ok: false, code: 'SHOP_VISIT_CANCELLED', error: '该次商店浏览已取消，请重新打开商店', state }
    }
    if (resolvedMode && resolvedMode !== visit.mode) {
      return { ok: false, code: 'SHOP_MODE_CONFLICT', error: '交易模式与商店会话模式不一致', state }
    }
    resolvedMode = visit.mode
  }

  // 检查幂等 / 冲突（同一 transactionId 不能改商品或改模式）
  const previous = (next.shopTransactions || []).find((x) => x.id === transactionId)
  const effectiveCheckMode = resolvedMode || 'solo'
  if (previous) {
    const prevMode = previous.mode || 'solo'
    if (previous.itemId !== id || previous.kind !== 'buy' || (resolvedMode && prevMode !== effectiveCheckMode)) {
      return { ok: false, code: 'SHOP_TRANSACTION_CONFLICT', error: '交易ID与原请求（商品或模式）不一致', state }
    }
    const existingEvent = (next.shopEvents || []).find((e) => e.transactionId === transactionId) || null
    return { ok: true, duplicate: true, state, transaction: previous, purchaseEvent: existingEvent }
  }

  // gift 在完全缺失 mode/visitId 的旧调用兼容直接送出（维持原有礼物直购测试语义），
  // 若明确传了 mode='solo' 或绑定在 solo visit，则私藏待后续 reveal。
  const effectiveMode = resolvedMode || (item.kind === 'gift' ? 'together' : 'solo')
  const isShared = effectiveMode === 'together'
  const visibility = isShared ? 'shared' : 'owner_only'
  const knownTo = isShared ? ['owner', 'system', 'xi'] : ['owner', 'system']

  const w = next.wallet && typeof next.wallet === 'object'
    ? { ...next.wallet }
    : { balance: 0, earnedTotal: 0, spentTotal: 0, syncedDay: '', syncedEffectiveTokensToday: 0 }
  if (Number(w.balance || 0) < item.price) {
    return { ok: false, code: 'SHOP_INSUFFICIENT_FUNDS', error: '鲸元券不足', state }
  }

  const isoNow = new Date(now).toISOString()
  let createdInstanceId = null
  const purchaseEventId = `purchase-${transactionId}`

  if (item.kind === 'unlock') {
    const unlocked = new Set(Array.isArray(next.unlockedItems) ? next.unlockedItems : [])
    if (unlocked.has(id)) return { ok: false, code: 'SHOP_ALREADY_OWNED', error: '已拥有该解锁物品', state }
    unlocked.add(id)
    next.unlockedItems = [...unlocked]
    const eq = getEquipmentItem(id)
    const instId = legacyInstanceId(id)
    createdInstanceId = instId
    const existingInstIdx = (next.deviceInstances || []).findIndex((x) => x.instanceId === instId || x.catalogId === id)
    const instanceRecord = {
      instanceId: instId,
      catalogId: id,
      name: eq?.name || item.name,
      slot: eq?.slot || '',
      group: eq?.group || '',
      visibility,
      knownTo,
      acquiredAt: isoNow,
      sourceTransactionId: transactionId,
      visitId: rawVisitId || null,
      purchaseMode: effectiveMode,
      migratedFromLegacy: false,
      ...(isShared ? { revealedAt: isoNow } : {}),
    }
    if (existingInstIdx >= 0) next.deviceInstances[existingInstIdx] = instanceRecord
    else next.deviceInstances = [...(next.deviceInstances || []), instanceRecord]
    ensureToyState(next, now)
  } else if (item.kind === 'consumable') {
    next.inventory = { ...(next.inventory || {}) }
    next.inventory[id] = Number(next.inventory[id] || 0) + 1
    next.consumableStock = { ...(next.consumableStock || {}) }
    const curS = next.consumableStock[id] || { shared: 0, ownerOnly: 0 }
    next.consumableStock[id] = isShared
      ? { shared: Number(curS.shared || 0) + 1, ownerOnly: Number(curS.ownerOnly || 0) }
      : { shared: Number(curS.shared || 0), ownerOnly: Number(curS.ownerOnly || 0) + 1 }
  } else if (item.kind === 'gift') {
    if (isShared) {
      next.giftsReceived = Array.isArray(next.giftsReceived) ? [...next.giftsReceived] : []
      next.giftsReceived.push({ id, name: item.name, at: isoNow, visibility: 'shared', transactionId })
      applyGiftVitalsAndMemory(next, item, `gift-${transactionId}`, now, { surfcoreRoot, character, isSharedShopping: effectiveMode === 'together' && Boolean(resolvedMode) })
    } else {
      next.unrevealedGifts = Array.isArray(next.unrevealedGifts) ? [...next.unrevealedGifts] : []
      next.unrevealedGifts.push({
        giftRecordId: `ugift-${transactionId}`,
        itemId: id,
        name: item.name,
        transactionId,
        acquiredAt: isoNow,
        visibility: 'owner_only',
      })
    }
  }

  // 在 together 模式下（且非 gift 已单独写记忆时）生成一条“一起买下”事件与记忆/Room outbox
  if (isShared && item.kind !== 'gift') {
    queueMemoryOutbox(next, {
      eventId: purchaseEventId,
      title: `一起在深海小铺买下：${item.name}`,
      text: `主人和角色一起逛深海小铺时买下了「${item.name}」（${item.effect}）。仅记录客观购买结果，未额外预设她对物品的喜好。`,
      detail: item.desc,
      importance: 70,
      at: now,
    }, { surfcoreRoot, character })
    queueRoomShopOutbox(next, {
      id: purchaseEventId,
      kind: 'shop_together_buy',
      transactionId,
      visitId: rawVisitId || null,
      itemId: id,
      catalogId: id,
      instanceId: createdInstanceId,
      itemName: item.name,
      itemKind: item.kind,
      at: now,
    })
  } else if (isShared && item.kind === 'gift') {
    queueRoomShopOutbox(next, {
      id: `gift-${transactionId}`,
      kind: 'shop_gift_given',
      transactionId,
      visitId: rawVisitId || null,
      itemId: id,
      itemName: item.name,
      at: now,
    })
  }

  // 扣券与账本提交
  w.balance = Number(w.balance || 0) - item.price
  w.spentTotal = Number(w.spentTotal || 0) + item.price
  next.wallet = w

  const txRecord = {
    id: transactionId,
    itemId: id,
    kind: 'buy',
    mode: effectiveMode,
    visibility,
    visitId: rawVisitId || null,
    instanceId: createdInstanceId,
    at: isoNow,
    price: item.price,
  }
  next.shopTransactions = [...(next.shopTransactions || []), txRecord]

  const purchaseEvent = {
    eventId: purchaseEventId,
    kind: 'item_acquired',
    transactionId,
    visitId: rawVisitId || null,
    mode: effectiveMode,
    instanceId: createdInstanceId,
    catalogId: id,
    itemName: item.name,
    visibility,
    knownTo,
    sourceEvidenceIds: [transactionId],
    at: isoNow,
  }
  next.shopEvents = [...(next.shopEvents || []), purchaseEvent].slice(-100)

  if (visit) {
    visit.purchasedTransactionIds = [...new Set([...(visit.purchasedTransactionIds || []), transactionId])]
    visit.updatedAt = isoNow
  }

  next.phase = phaseOf(next).id
  return {
    ok: true,
    duplicate: false,
    mode: effectiveMode,
    visibility,
    transaction: txRecord,
    purchaseEvent,
    state: next,
  }
}

function applyGiftVitalsAndMemory(state, item, eventId, now, { surfcoreRoot, character, isReveal = false }) {
  state.vitals = { ...(state.vitals || {}) }
  if (item.id === 'sapphire_clip') {
    state.vitals.comfort = clamp(Number(state.vitals.comfort ?? 80) + 15, 0, 100)
  } else if (item.id === 'whale_pillow') {
    state.vitals.comfort = clamp(Number(state.vitals.comfort ?? 80) + 18, 0, 100)
  } else if (item.id === 'light_novel') {
    state.vitals.comfort = clamp(Number(state.vitals.comfort ?? 80) + 12, 0, 100)
  } else if (item.id === 'strawberry_cake') {
    state.vitals.hunger = clamp(Number(state.vitals.hunger ?? 20) - 15, 0, 100)
    state.vitals.comfort = clamp(Number(state.vitals.comfort ?? 80) + 12, 0, 100)
  } else if (item.id === 'caramel_pudding') {
    state.vitals.hunger = clamp(Number(state.vitals.hunger ?? 20) - 18, 0, 100)
    state.vitals.comfort = clamp(Number(state.vitals.comfort ?? 80) + 12, 0, 100)
  }
  state.personality = nudgePersonalityAxes(state, { affection: 1.0, attachment: 0.8, resentment: -1.5, }, now)
  queueMemoryOutbox(state, {
    eventId,
    title: isReveal ? `收到主人拿出送给角色的礼物：${item.name}` : `收到主人送的礼物：${item.name}`,
    text: isReveal
      ? `主人拿出了提前买好的「${item.name}」送给角色（${item.effect}）。`
      : `主人在商店买了「${item.name}」送给角色（${item.effect}）。`,
    detail: item.desc,
    importance: 75,
    at: now,
  }, { surfcoreRoot, character })
}

/**
 * 明确向角色展示 / 赠送某一件私下购买的物品（单次只披露该件，不连带曝光其余秘密库存，不伪造她参与选购）。
 */
export function revealItemToCharacter(state, input = {}, now = Date.now(), { surfcoreRoot = '', character = 'xi' } = {}) {
  const next = structuredClone(state || {})
  ensureToyState(next, now)
  const isoNow = new Date(now).toISOString()

  const rawEventId = String(input?.eventId || `reveal-${now}-${Math.random().toString(36).slice(2, 7)}`).trim().slice(0, 160)
  const targetInstanceId = input?.instanceId ? String(input.instanceId).trim() : ''
  const targetCatalogId = input?.catalogId ? String(input.catalogId).trim() : (input?.itemId ? String(input.itemId).trim() : (input?.id ? String(input.id).trim() : ''))

  // 幂等与冲突校验
  const existingEv = (next.shopEvents || []).find((e) => e.eventId === rawEventId && e.kind === 'item_revealed')
  if (existingEv) {
    const sameTarget = (!targetInstanceId || existingEv.instanceId === targetInstanceId)
      && (!targetCatalogId || existingEv.catalogId === targetCatalogId)
    if (!sameTarget) {
      return { ok: false, code: 'REVEAL_EVENT_CONFLICT', error: '展示事件ID与原指定物品不一致', state }
    }
    return { ok: true, duplicate: true, revealEvent: existingEv, state }
  }

  // 1. 优先匹配设备实例（unlock 装备/玩具）
  const inst = (targetInstanceId || targetCatalogId)
    ? findInstance(next, { instanceId: targetInstanceId, catalogId: targetCatalogId })
    : null
  if (inst) {
    if (inst.visibility === 'shared' && Array.isArray(inst.knownTo) && inst.knownTo.includes('xi')) {
      return { ok: true, duplicate: true, alreadyShared: true, instance: inst, state }
    }
    inst.visibility = 'shared'
    inst.knownTo = [...new Set([...(Array.isArray(inst.knownTo) ? inst.knownTo : ['owner', 'system']), 'xi'])]
    inst.revealedAt = isoNow
    inst.revealEventId = rawEventId

    const revealEvent = {
      eventId: rawEventId,
      kind: 'item_revealed',
      instanceId: inst.instanceId,
      catalogId: inst.catalogId,
      itemName: inst.name,
      visibility: 'shared',
      knownTo: ['owner', 'system', 'xi'],
      sourceEvidenceIds: [String(input?.evidenceId || rawEventId)],
      doesNotImplySharedShopping: true,
      at: isoNow,
    }
    next.shopEvents = [...(next.shopEvents || []), revealEvent].slice(-100)

    queueMemoryOutbox(next, {
      eventId: rawEventId,
      title: `主人拿出了：${inst.name}`,
      text: `主人向角色展示/拿出了「${inst.name}」（未参与共同选购，仅本次单件展示，不自动视为已佩戴或已经使用）。`,
      detail: `instanceId=${inst.instanceId}`,
      importance: 68,
      at: now,
    }, { surfcoreRoot, character })

    queueRoomShopOutbox(next, {
      id: rawEventId,
      kind: 'item_revealed',
      instanceId: inst.instanceId,
      catalogId: inst.catalogId,
      itemName: inst.name,
      doesNotImplySharedShopping: true,
      at: now,
    })

    if (['bell_collar', 'wrist_cuffs', 'lace_blindfold'].includes(inst.catalogId)) {
      next.personality = nudgePersonalityAxes(next, { attachment: 0.8 }, now)
    }

    return { ok: true, duplicate: false, revealEvent, instance: inst, state: next }
  }

  // 2. 尝试匹配未展示礼物或消耗品（owner_only）
  const item = targetCatalogId ? SHOP_CATALOG.find((x) => x.id === targetCatalogId) : null
  if (item && item.kind === 'gift') {
    const giftIdx = (next.unrevealedGifts || []).findIndex((g) => g.itemId === item.id)
    if (giftIdx < 0) return { ok: false, code: 'REVEAL_NOT_FOUND', error: '没有待送出的该私藏礼物', state }
    const removedGift = next.unrevealedGifts.splice(giftIdx, 1)[0]
    next.giftsReceived = Array.isArray(next.giftsReceived) ? [...next.giftsReceived] : []
    next.giftsReceived.push({ id: item.id, name: item.name, at: isoNow, visibility: 'shared', revealEventId: rawEventId, sourceTransactionId: removedGift.transactionId })
    applyGiftVitalsAndMemory(next, item, rawEventId, now, { surfcoreRoot, character, isReveal: true })
    const revealEvent = {
      eventId: rawEventId,
      kind: 'item_revealed',
      instanceId: null,
      catalogId: item.id,
      itemName: item.name,
      visibility: 'shared',
      knownTo: ['owner', 'system', 'xi'],
      sourceEvidenceIds: [removedGift.transactionId || rawEventId],
      doesNotImplySharedShopping: true,
      at: isoNow,
    }
    next.shopEvents = [...(next.shopEvents || []), revealEvent].slice(-100)
    queueRoomShopOutbox(next, {
      id: rawEventId,
      kind: 'item_revealed',
      catalogId: item.id,
      itemName: item.name,
      doesNotImplySharedShopping: true,
      at: now,
    })
    return { ok: true, duplicate: false, revealEvent, state: next }
  }

  if (item && item.kind === 'consumable') {
    const stock = next.consumableStock?.[item.id]
    if (!stock || Number(stock.ownerOnly || 0) <= 0) {
      return { ok: false, code: 'REVEAL_NOT_FOUND', error: '没有可公开展示的该私藏消耗品库存', state }
    }
    next.consumableStock[item.id] = {
      shared: Number(stock.shared || 0) + 1,
      ownerOnly: Number(stock.ownerOnly || 0) - 1,
    }
    const revealEvent = {
      eventId: rawEventId,
      kind: 'item_revealed',
      instanceId: null,
      catalogId: item.id,
      itemName: item.name,
      visibility: 'shared',
      knownTo: ['owner', 'system', 'xi'],
      sourceEvidenceIds: [rawEventId],
      doesNotImplySharedShopping: true,
      at: isoNow,
    }
    next.shopEvents = [...(next.shopEvents || []), revealEvent].slice(-100)
    queueMemoryOutbox(next, {
      eventId: rawEventId,
      title: `主人拿出了道具：${item.name}`,
      text: `主人拿出一份「${item.name}」给角色看（仅此 1 件）。`,
      detail: item.desc,
      importance: 65,
      at: now,
    }, { surfcoreRoot, character })
    queueRoomShopOutbox(next, {
      id: rawEventId,
      kind: 'item_revealed',
      catalogId: item.id,
      itemName: item.name,
      doesNotImplySharedShopping: true,
      at: now,
    })
    return { ok: true, duplicate: false, revealEvent, state: next }
  }

  return { ok: false, code: 'REVEAL_NOT_FOUND', error: '未找到指定的可展示私藏物品', state }
}
