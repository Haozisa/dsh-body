/**
 * 设备实例与遥控运行态持久化迁移/规整（P2）。
 *
 * 原则：
 * - 为已有解锁/免费装备分配稳定的确定性 instanceId（如 device-vibrator-01），重复迁移幂等、不重复发物品、不重新扣费。
 * - 同时预留 visibility / knownTo 字段，供后续 P4 商店双模式（owner_only / shared）无缝复用。
 * - 运行态 deviceRuntime 与设备能力目录对齐，防止非法或脏数据残留。
 */

import { getEquipmentItem, getToyCapabilities, EQUIPMENT_CATALOG, isWirelessRemoteSupported, isTimedVibrationSupported } from './toy-catalog.js'

export const TOY_SCHEMA_VERSION = 1

export function legacyInstanceId(catalogId) {
  return `device-${String(catalogId || '').trim()}-01`
}

export function defaultRuntimeFor(instance) {
  return {
    instanceId: instance.instanceId,
    catalogId: instance.catalogId,
    enabled: false,
    activeFunction: null,
    mode: 'constant',
    level: 0,
    revision: 0,
    sessionId: null,
    startedAt: null,
    lastChangedAt: null,
    lastAccountedAt: null,
    stopAt: null,
    endReason: null,
    pendingRemoteOutcome: false,
    ...(instance.catalogId==='inflatable_plug'?{inflationLevel:0}:{}),
  }
}

function sanitizeRuntime(raw, instance) {
  const base = defaultRuntimeFor(instance)
  if (!raw || typeof raw !== 'object') return base
  const wireless = isTimedVibrationSupported(instance.catalogId)
  const cap = getToyCapabilities(instance.catalogId)
  const modes = Array.isArray(cap?.modes) ? cap.modes : []
  const mode = modes.includes(raw.mode) ? raw.mode : (modes[0] || 'constant')
  const levelNum = Number(raw.level)
  const level = wireless && Number.isFinite(levelNum) ? Math.max(0, Math.min(100, Math.round(levelNum))) : 0
  const revision = Number.isInteger(Number(raw.revision)) && Number(raw.revision) >= 0 ? Number(raw.revision) : 0
  const numOrNull = (v) => (Number.isFinite(Number(v)) && Number(v) > 0 ? Number(v) : null)
  return {
    instanceId: instance.instanceId,
    catalogId: instance.catalogId,
    enabled: wireless ? Boolean(raw.enabled && level > 0) : false,
    activeFunction: wireless && raw.enabled && level > 0 ? (String(raw.activeFunction || 'vibration')) : null,
    mode,
    level: wireless && raw.enabled && level > 0 ? level : 0,
    revision,
    sessionId: raw.sessionId ? String(raw.sessionId) : null,
    startedAt: numOrNull(raw.startedAt),
    lastChangedAt: numOrNull(raw.lastChangedAt),
    lastAccountedAt: numOrNull(raw.lastAccountedAt),
    stopAt: numOrNull(raw.stopAt),
    endReason: raw.endReason ? String(raw.endReason) : null,
    pendingRemoteOutcome: Boolean(raw.pendingRemoteOutcome),
    ...(instance.catalogId==='inflatable_plug'?{inflationLevel:Math.max(0,Math.min(100,Number(raw.inflationLevel)||0))}:{}),
  }
}

export function findInstance(state, { instanceId = null, catalogId = null } = {}) {
  const list = Array.isArray(state?.deviceInstances) ? state.deviceInstances : []
  const iid = instanceId ? String(instanceId).trim() : ''
  const cid = catalogId ? String(catalogId).trim() : ''
  if (iid) {
    const byId = list.find((x) => x.instanceId === iid)
    if (byId) return byId
  }
  if (cid) {
    return list.find((x) => x.catalogId === cid) || null
  }
  return null
}

/**
 * 幂等地将老状态中的 free 装备 + unlockedItems + equipment 迁移为稳定设备实例与运行态。
 * 注意：直接返回修改/规范化后的状态引用（用于 store.migrate / toy-control 初始化）。
 */
export function ensureToyState(state, now = Date.now()) {
  if (!state || typeof state !== 'object') return state
  const isoNow = new Date(now).toISOString()

  const rawInstances = Array.isArray(state.deviceInstances) ? state.deviceInstances : []
  const byInstanceId = new Map()
  const byCatalogSeen = new Set()

  for (const inst of rawInstances) {
    if (!inst || typeof inst !== 'object') continue
    const catalogId = String(inst.catalogId || '').trim()
    const eq = getEquipmentItem(catalogId)
    if (!eq) continue
    const instanceId = String(inst.instanceId || '').trim() || legacyInstanceId(catalogId)
    if (byInstanceId.has(instanceId)) continue
    const visibility = inst.visibility === 'owner_only' ? 'owner_only' : 'shared'
    const knownTo = Array.isArray(inst.knownTo) && inst.knownTo.length
      ? [...new Set(inst.knownTo.map(String))]
      : (visibility === 'owner_only' ? ['owner', 'system'] : ['owner', 'system', 'xi'])
    byInstanceId.set(instanceId, {
      instanceId,
      catalogId,
      name: eq.name,
      slot: eq.slot,
      group: eq.group,
      visibility,
      knownTo,
      acquiredAt: inst.acquiredAt || state.updatedAt || isoNow,
      sourceTransactionId: inst.sourceTransactionId || null,
      visitId:inst.visitId||null,
      revealEventId:inst.revealEventId||null,
      purchaseMode: inst.purchaseMode || (state.shopTransactions||[]).find(tx=>tx.id===inst.sourceTransactionId)?.mode || ((state.shopTransactions||[]).some(tx=>tx.itemId===catalogId&&tx.mode==='together')?'together':'legacy'),
      revealedAt: inst.revealedAt || (state.shopEvents||[]).find(ev=>ev.kind==='item_revealed'&&ev.instanceId===instanceId)?.at || null,
      migratedFromLegacy: Boolean(inst.migratedFromLegacy),
    })
    byCatalogSeen.add(catalogId)
  }

  const unlocked = Array.isArray(state.unlockedItems) ? state.unlockedItems.map(String).filter((id) => Boolean(getEquipmentItem(id))) : []
  const equipped = Array.isArray(state.equipment) ? [...new Set(state.equipment.map(String).filter((id) => Boolean(getEquipmentItem(id))))] : []
  state.unlockedItems = [...new Set(unlocked)]
  state.equipment = equipped
  const equippedSet = new Set(equipped)
  const togetherBoughtIds = new Set(
    (Array.isArray(state.shopTransactions) ? state.shopTransactions : [])
      .filter((tx) => tx && tx.kind === 'buy' && tx.mode === 'together')
      .map((tx) => String(tx.itemId || '')),
  )
  const ownedCatalogIds = new Set([
    ...EQUIPMENT_CATALOG.filter((x) => x.free).map((x) => x.id),
    ...unlocked.filter((id) => Boolean(getEquipmentItem(id))),
    ...equipped.filter((id) => Boolean(getEquipmentItem(id))),
  ])

  for (const catalogId of ownedCatalogIds) {
    if (byCatalogSeen.has(catalogId)) continue
    const eq = getEquipmentItem(catalogId)
    if (!eq) continue
    const instanceId = legacyInstanceId(catalogId)
    // 旧请求缺 mode/visitId 的遗留非免费未佩戴物品按 solo 兼容（不自动公开给角色），免费与正在佩戴的保留 shared。
    const isKnown = Boolean(eq.free || equippedSet.has(catalogId) || togetherBoughtIds.has(catalogId))
    if (!byInstanceId.has(instanceId)) {
      byInstanceId.set(instanceId, {
        instanceId,
        catalogId,
        name: eq.name,
        slot: eq.slot,
        group: eq.group,
        visibility: isKnown ? 'shared' : 'owner_only',
        knownTo: isKnown ? ['owner', 'system', 'xi'] : ['owner', 'system'],
        acquiredAt: state.updatedAt || isoNow,
        sourceTransactionId: null,
        purchaseMode: togetherBoughtIds.has(catalogId) ? 'together' : 'legacy',
        migratedFromLegacy: true,
      })
    }
    byCatalogSeen.add(catalogId)
  }

  state.deviceInstances = [...byInstanceId.values()]

  const prevRuntime = state.deviceRuntime && typeof state.deviceRuntime === 'object' ? state.deviceRuntime : {}
  const nextRuntime = {}
  for (const inst of state.deviceInstances) {
    nextRuntime[inst.instanceId] = sanitizeRuntime(prevRuntime[inst.instanceId], inst)
  }
  state.deviceRuntime = nextRuntime
  state.toyUseSessions = Array.isArray(state.toyUseSessions) ? state.toyUseSessions.slice(-200) : []
  state.toyEvents = Array.isArray(state.toyEvents) ? state.toyEvents.slice(-100) : []
  state.remoteCommands = Array.isArray(state.remoteCommands) ? state.remoteCommands.slice(-300) : []
  state.shopVisits = Array.isArray(state.shopVisits) ? state.shopVisits.slice(-50) : []
  state.shopEvents = Array.isArray(state.shopEvents) ? state.shopEvents.slice(-100) : []
  state.unrevealedGifts = Array.isArray(state.unrevealedGifts) ? state.unrevealedGifts.slice(-100) : []
  state.roomShopOutbox = Array.isArray(state.roomShopOutbox) ? state.roomShopOutbox.slice(-100) : []
  // 规范化消耗品可见性分账（老库存不自动公开，保持 ownerOnly；仅显式 together 或后续 reveal 记入 shared）
  const rawInv = state.inventory && typeof state.inventory === 'object' ? state.inventory : {}
  const prevStock = state.consumableStock && typeof state.consumableStock === 'object' ? state.consumableStock : {}
  const nextStock = {}
  for (const [cid, totalRaw] of Object.entries(rawInv)) {
    const total = Math.max(0, Math.floor(Number(totalRaw) || 0))
    if (total <= 0) continue
    const ps = prevStock[cid]
    if (ps && typeof ps === 'object') {
      const shared = Math.max(0, Math.min(total, Math.floor(Number(ps.shared) || 0)))
      const ownerOnly = Math.max(0, total - shared)
      nextStock[cid] = { shared, ownerOnly }
    } else if (togetherBoughtIds.has(cid)) {
      nextStock[cid] = { shared: total, ownerOnly: 0 }
    } else {
      nextStock[cid] = { shared: 0, ownerOnly: total }
    }
  }
  state.consumableStock = nextStock
  state.toyStateVersion = TOY_SCHEMA_VERSION
  return state
}

export function resetManualInflation(state,ids=null,now=Date.now(),reason='stop_all'){let n=0;for(const r of Object.values(state.deviceRuntime||{})){if(r.catalogId!=='inflatable_plug'||!(r.inflationLevel>0)||ids&&!ids.includes(r.catalogId))continue;r.inflationLevel=0;r.revision=(r.revision||0)+1;r.lastChangedAt=now;r.endReason=reason;n++;if(state.body?.butt)state.body.butt.fullness=Math.min(35,Number(state.body.butt.fullness)||0)}return n}
