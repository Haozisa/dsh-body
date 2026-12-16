/**
 * 角色知情投影与管理端全量投影（P4）。
 *
 * 硬边界：
 * - projectForCharacter() 是唯一供给模型工具（body_status）、动态上下文（bodyRuntimeContext / runtime-snapshot）、
 *   Room 快照（readBodySnapshot）及未来 QQ/检索的读投影，不接受任何绕过鉴权的参数（如 role='admin'）。
 * - 未向角色展示（reveal）或非一起逛（together）买下的 owner_only 物品/库存/交易/礼物，在角色投影中一律过滤掉。
 * - 管理端面板（HTTP /body/state.json）使用 projectForAdmin() 查看完整库存及“待展示/已公开”标记。
 */

import { ensureToyState } from './toy-state.js'
import { getEquipmentItem } from './toy-catalog.js'

export function isInstanceKnownToCharacter(inst) {
  if (!inst || typeof inst !== 'object') return false
  if (inst.visibility === 'shared') return true
  return Array.isArray(inst.knownTo) && inst.knownTo.includes('xi')
}

export function getSharedConsumableCount(state, itemId) {
  const stock = state?.consumableStock?.[itemId]
  if (stock && typeof stock === 'object') return Math.max(0, Number(stock.shared || 0))
  return 0
}

export function getOwnerOnlyConsumableCount(state, itemId) {
  const stock = state?.consumableStock?.[itemId]
  if (stock && typeof stock === 'object') return Math.max(0, Number(stock.ownerOnly || 0))
  return 0
}

/**
 * 严格的模型/角色侧知情投影。没有任何 admin bypass 参数。
 */
export function projectForCharacter(state, now = Date.now()) {
  const copy = ensureToyState(structuredClone(state || {}), now)
  const equippedSet = new Set(Array.isArray(copy.equipment) ? copy.equipment.map(String) : [])

  // 1. 仅保留角色知情的设备实例（已公开或正在佩戴中的物品）
  const knownInstances = (copy.deviceInstances || []).filter((inst) =>
    isInstanceKnownToCharacter(inst) || equippedSet.has(inst.catalogId),
  )
  const knownInstanceIds = new Set(knownInstances.map((x) => x.instanceId))
  const knownCatalogIds = [...new Set(knownInstances.map((x) => x.catalogId))]

  copy.deviceInstances = knownInstances
  copy.unlockedItems = knownCatalogIds.filter((id) => {
    const eq = getEquipmentItem(id)
    return eq && !eq.free
  })

  // 2. 运行态仅保留知情实例
  const filteredRuntime = {}
  for (const [iid, rt] of Object.entries(copy.deviceRuntime || {})) {
    if (knownInstanceIds.has(iid)) filteredRuntime[iid] = rt
  }
  copy.deviceRuntime = filteredRuntime

  // 3. 消耗品库存仅保留 shared 部分（solo 秘藏库存不曝光）
  const sharedInv = {}
  for (const [itemId, qty] of Object.entries(copy.inventory || {})) {
    const sq = getSharedConsumableCount(copy, itemId)
    if (sq > 0 && Number(qty || 0) > 0) sharedInv[itemId] = Math.min(sq, Number(qty || 0))
  }
  copy.inventory = sharedInv

  // 4. 商店浏览/交易/事件/礼物仅保留 together 或显式 shared/revealed 记录
  copy.shopVisits = (copy.shopVisits || []).filter((v) => v && v.mode === 'together')
  copy.shopTransactions = (copy.shopTransactions || []).filter((tx) => tx && tx.mode === 'together')
  copy.shopEvents = (copy.shopEvents || []).filter((ev) => ev && (ev.visibility === 'shared' || (Array.isArray(ev.knownTo) && ev.knownTo.includes('xi'))))
  copy.giftsReceived = (copy.giftsReceived || []).filter((g) => g && g.visibility !== 'owner_only')

  // 5. 清除管理端私有字段
  delete copy.consumableStock
  delete copy.unrevealedGifts
  delete copy.gameplayReceipts
  delete copy.remoteCommands

  return copy
}

/**
 * 面向角色状态文本的“她已知的非免费/已公开物品”摘要（不曝光秘密库存）。
 */
export function describeKnownInventoryForCharacter(state, now = Date.now()) {
  const view = projectForCharacter(state, now)
  const items = (view.deviceInstances || [])
    .filter((inst) => {
      const eq = getEquipmentItem(inst.catalogId)
      return eq && !eq.free
    })
    .map((inst) => inst.name)
  const uniqueNames = [...new Set(items)]
  const sharedGifts = [...new Set((view.giftsReceived || []).map((g) => g.name).filter(Boolean))]
  return {
    knownEquipmentNames: uniqueNames,
    knownGiftNames: sharedGifts,
    knownSummary: [
      uniqueNames.length ? `她知道自己拥有的进阶装备：${uniqueNames.join('、')}` : '',
      sharedGifts.length ? `她收到过的礼物：${sharedGifts.join('、')}` : '',
    ].filter(Boolean).join('；'),
  }
}

/**
 * 管理端完整视图（仅限 DSH 本地 HTTP 面板使用）：标明哪些为“主人私藏(待展示)” vs “已与角色共享”。
 */
export function projectForAdmin(state, now = Date.now()) {
  const norm = ensureToyState(structuredClone(state || {}), now)
  const activeVisit = (norm.shopVisits || []).findLast ? (norm.shopVisits || []).findLast((v) => v.status === 'open') : [...(norm.shopVisits || [])].reverse().find((v) => v.status === 'open')
  const itemsVisibility = {}
  for (const inst of (norm.deviceInstances || [])) {
    itemsVisibility[inst.catalogId] = {
      instanceId: inst.instanceId,
      catalogId: inst.catalogId,
      name: inst.name,
      visibility: isInstanceKnownToCharacter(inst) ? 'shared' : 'owner_only',
      knownToXi: isInstanceKnownToCharacter(inst),
      revealedAt: inst.revealedAt || null,
      purchaseMode: inst.purchaseMode || (inst.migratedFromLegacy ? 'legacy' : 'unknown'),
    }
  }
  return {
    activeShopVisit: activeVisit || null,
    shopVisits: (norm.shopVisits || []).slice(-10).reverse(),
    shopEvents: (norm.shopEvents || []).slice(-15).reverse(),
    itemsVisibility,
    consumableStock: norm.consumableStock || {},
    unrevealedGifts: Array.isArray(norm.unrevealedGifts) ? norm.unrevealedGifts : [],
  }
}
