/**
 * 无线玩具统一控制服务（P2 + P3）。
 *
 * 负责所有遥控命令的校验、幂等、修订版本冲突检测、能力白名单拦截、
 * 强度/模式切换前旧时段结算、定时停机、休眠/摘下/重启停机，
 * 并统一兼容旧 /body/pulse 接口。
 */

import { phaseOf, isSleeping, sleepInfo } from './engine.js'
import {
  EQUIPMENT_CATALOG,
  getEquipmentItem,
  getToyCapabilities,
  isWirelessRemoteSupported,
  isTimedVibrationSupported,
  normalizeRemoteMode,
  clampRemoteLevel,
  REMOTE_MODES,
} from './toy-catalog.js'
import { ensureToyState, findInstance, defaultRuntimeFor, resetManualInflation } from './toy-state.js'
import {
  settleRuntimeTo,
  closeRuntimeSession,
  createToyUseCompletedEvent,
  stopRunningDevicesInState,
} from './toy-effects.js'

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
const num = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d)

const ALLOWED_ACTIONS = new Set(['start', 'set_level', 'set_mode', 'pulse', 'stop'])

function makeCommandHash({ instanceId, catalogId, action, fn, level, mode, durationMs }) {
  return JSON.stringify([
    instanceId || '',
    catalogId || '',
    action || '',
    fn || 'vibration',
    level === undefined ? null : Number(level),
    mode === undefined ? null : String(mode),
    durationMs === undefined ? null : Number(durationMs),
  ])
}

function makeReceipt({ commandId, status = 'applied', duplicate = false, instance, action, rt, sessionId = null }) {
  return {
    commandId,
    status,
    duplicate,
    instanceId: instance.instanceId,
    catalogId: instance.catalogId,
    action,
    newRevision: num(rt?.revision),
    sessionId: sessionId ?? rt?.sessionId ?? null,
    runtime: rt ? { ...rt } : null,
    meaning: 'software_state_committed_not_model_reaction_or_unobserved_outcome',
  }
}

export function getRemoteDisabledReason(state, inst, now = Date.now()) {
  if (!inst) return '设备实例不存在'
  const cap = getToyCapabilities(inst.catalogId)
  if (!cap) return '未知装备型号'
  if (cap.controlType === 'local') return cap.unsupportedReason || '该型号仅支持本地控制，不支持无线遥控'
  if (cap.controlType !== 'wireless' || !isWirelessRemoteSupported(inst.catalogId)) {
    return cap.unsupportedReason || '该装备不支持无线遥控'
  }
  if (isSleeping(state, now)) return '角色当前处于休眠期间，暂停无线遥控'
  const equipped = Array.isArray(state?.equipment) ? state.equipment : []
  if (!equipped.includes(inst.catalogId)) return '尚未佩戴「' + inst.name + '」，请先在「部位 & 装备」佩戴后再遥控'
  return ''
}

/**
 * 校验并执行单台设备遥控指令。纯函数式：返回新 state 与 commandReceipt。
 */
export function executeRemoteCommand(state,input={},now=Date.now()){return executeVibrationCommand(state,input,now,'wireless')}
export function executeLocalCommand(state,input={},now=Date.now()){if(input.action==='pulse')return {ok:false,code:'LOCAL_INVALID_ACTION',error:'本地设备请使用启动或停止',state};return executeVibrationCommand(state,input,now,'local')}
function executeVibrationCommand(state, input = {}, now = Date.now(), channel='wireless') {
  const next = structuredClone(state || {})
  ensureToyState(next, now)

  const action = String(input?.action || '').trim().toLowerCase()
  if (!ALLOWED_ACTIONS.has(action)) {
    return { ok: false, code: 'REMOTE_INVALID_ACTION', error: '不支持的遥控动作：' + (action || '(空)'), state }
  }

  const commandId = String(input?.commandId || `cmd-${now}-${Math.random().toString(36).slice(2, 8)}`).trim().slice(0, 160)
  const rawInstanceId = input?.instanceId ? String(input.instanceId).trim() : ''
  const rawCatalogId = input?.catalogId ? String(input.catalogId).trim() : (input?.id ? String(input.id).trim() : '')
  const fn = String(input?.function || 'vibration').trim().toLowerCase()

  const resolvedPreview = findInstance(next, { instanceId: rawInstanceId, catalogId: rawCatalogId })
  const requestHash = (channel==='local'?'local:':'')+makeCommandHash({
    instanceId: resolvedPreview?.instanceId || rawInstanceId,
    catalogId: resolvedPreview?.catalogId || rawCatalogId,
    action,
    fn,
    level: input?.level,
    mode: input?.mode,
    durationMs: input?.durationMs,
  })

  // 1. 幂等/冲突检查
  const prevCmd = (next.remoteCommands || []).find((c) => c.commandId === commandId)
  if (prevCmd) {
    if (prevCmd.requestHash !== requestHash) {
      return { ok: false, code: 'REMOTE_COMMAND_CONFLICT', error: '同一 commandId 与原遥控参数不一致，已拒绝重试', state }
    }
    return {
      ok: true,
      duplicate: true,
      state,
      receipt: { ...prevCmd.receipt, duplicate: true, status: 'duplicate' },
      completedSessions: [],
    }
  }

  // 2. 过期指令检查
  if (input?.expiresAt !== undefined && input?.expiresAt !== null) {
    const expMs = typeof input.expiresAt === 'number' ? input.expiresAt : Date.parse(String(input.expiresAt))
    if (Number.isFinite(expMs) && expMs < now) {
      return { ok: false, code: 'REMOTE_COMMAND_EXPIRED', error: '遥控指令已过期，未执行', state }
    }
  }

  // 3. 设备存在性与拥有校验
  if (!resolvedPreview) {
    const knownItem = rawCatalogId ? getEquipmentItem(rawCatalogId) : null
    if (knownItem && !knownItem.free) {
      return { ok: false, code: 'TOY_NOT_OWNED', error: '尚未拥有「' + knownItem.name + '」，请先在商店购买解锁', state }
    }
    return { ok: false, code: 'TOY_UNKNOWN_DEVICE', error: '未找到可操控的设备实例', state }
  }
  const instance = resolvedPreview
  const cap = getToyCapabilities(instance.catalogId)

  // 4. 能力白名单检查（devil_wand / inflatable_plug / 非无线配件等设备一律拒绝）
  if (!(channel==='local'?getToyCapabilities(instance.catalogId)?.controlType==='local'&&isTimedVibrationSupported(instance.catalogId):isWirelessRemoteSupported(instance.catalogId))) {
    return {
      ok: false,
      code: 'TOY_REMOTE_UNSUPPORTED',
      error: cap?.unsupportedReason || `「${instance.name}」不支持无线遥控`,
      state,
    }
  }
  if (action !== 'stop' && fn && !(cap.functions || []).includes(fn)) {
    return {
      ok: false,
      code: 'TOY_REMOTE_UNSUPPORTED',
      error: `「${instance.name}」不支持 ${fn} 功能`,
      state,
    }
  }

  const rt = next.deviceRuntime[instance.instanceId] || defaultRuntimeFor(instance)
  next.deviceRuntime[instance.instanceId] = rt

  // 5. 修订版本校验（expectedRevision）
  if (input?.expectedRevision !== undefined && input?.expectedRevision !== null) {
    if (Number(input.expectedRevision) !== Number(rt.revision)) {
      return {
        ok: false,
        code: 'REMOTE_REVISION_CONFLICT',
        error: '设备状态已变化（修订版本冲突），请刷新面板后重试',
        expectedRevision: Number(input.expectedRevision),
        actualRevision: Number(rt.revision),
        state,
      }
    }
  }

  // 6. 休眠与佩戴前置校验（stop 动作始终允许停机清理）
  const equipped = Array.isArray(next.equipment) ? next.equipment : []
  if (action !== 'stop') {
    if (isSleeping(next, now)) {
      return { ok: false, code: 'BODY_SLEEPING', error: '休眠期间暂停无线遥控互动', state }
    }
    if (!equipped.includes(instance.catalogId)) {
      return {
        ok: false,
        code: 'TOY_NOT_EQUIPPED',
        error: '当前未佩戴「' + instance.name + '」，不能开启遥控',
        state,
      }
    }
  }

  const completedSessions = []

  // 7. 若当前正在运行，变更强度/模式或停机前必须先结算前一段真实运行时间片
  if (rt.enabled) {
    const settled = settleRuntimeTo(next, rt, now, { accountEffects: !isSleeping(next, now) })
    if (settled.closedSession) completedSessions.push(settled.closedSession)
  }

  let effectiveSessionId = rt.sessionId

  if (action === 'stop') {
    const closed = rt.enabled || rt.sessionId ? closeRuntimeSession(next, rt, now, String(input?.endReason || 'manual'), commandId) : null
    if (closed) completedSessions.push(closed)
    effectiveSessionId = closed?.sessionId || null
  } else if (action === 'pulse') {
    const level = input?.level !== undefined ? clampRemoteLevel(input.level, instance.catalogId) : 45
    const mode = normalizeRemoteMode(input?.mode || 'pulse', instance.catalogId)
    next.desire = clamp(num(next.desire) + 6, 0, 100)
    if (instance.catalogId === 'vib_pasties') {
      next.body.breasts.sensitivity = clamp(num(next.body.breasts.sensitivity, 20) + 6, 0, 100)
    } else {
      next.body.cunt.wetness = clamp(num(next.body.cunt.wetness, 0) + 8, 0, 100)
      next.body.cunt.sensitivity = clamp(num(next.body.cunt.sensitivity, 20) + 4, 0, 100)
    }
    next.lastPulseAt = new Date(now).toISOString()
    next.notes = [{ at: next.lastPulseAt, kind: 'toy-pulse', text: `主人远程轻震了一下「${instance.name}」` }, ...(next.notes || [])].slice(0, 20)
    const pulseSid = `toy-pulse-${commandId}`
    const pulseDuration = clamp(num(input?.durationMs, 15000), 1000, 60000)
    const pulseSess = {
      sessionId: pulseSid,
      instanceId: instance.instanceId,
      catalogId: instance.catalogId,
      status: 'stopped',
      startedAt: new Date(now).toISOString(),
      endedAt: new Date(now).toISOString(),
      endReason: 'pulse',
      durationMs: pulseDuration,
      peakLevel: level,
      avgLevel: level,
      modesUsed: [mode],
      segments: [{ fromMs: now, toMs: now + pulseDuration, level, mode }],
      sourceEvidenceIds: [commandId],
      bodyAccounted: true,
      memoryQueued: false,
      roomEventId: null,
    }
    next.toyUseSessions = [...(next.toyUseSessions || []), pulseSess].slice(-200)
    createToyUseCompletedEvent(next, pulseSess)
    completedSessions.push(pulseSess)
    if (!rt.enabled) {
      rt.revision = num(rt.revision) + 1
      rt.lastChangedAt = now
      rt.endReason = 'pulse'
    } else {
      // 如果原本持续运行中，轻震不打断当前运行会话，保留 revision 递进
      rt.revision = num(rt.revision) + 1
      rt.lastChangedAt = now
    }
    effectiveSessionId = pulseSid
  } else {
    // start | set_level | set_mode
    const targetLevel = input?.level !== undefined
      ? clampRemoteLevel(input.level, instance.catalogId)
      : (rt.enabled && num(rt.level) > 0 ? num(rt.level) : 35)

    if (targetLevel <= 0) {
      const closed = rt.enabled || rt.sessionId ? closeRuntimeSession(next, rt, now, 'level_zero', commandId) : null
      if (closed) completedSessions.push(closed)
      effectiveSessionId = closed?.sessionId || null
    } else {
      const targetMode = input?.mode !== undefined
        ? normalizeRemoteMode(input.mode, instance.catalogId)
        : normalizeRemoteMode(rt.mode, instance.catalogId)
      const maxMs = num(cap.maxContinuousMs, 30 * 60 * 1000)
      const defMs = num(cap.defaultDurationMs, 10 * 60 * 1000)
      let nextStopAt = rt.stopAt
      if (input?.durationMs !== undefined && input?.durationMs !== null) {
        const dur = clamp(num(input.durationMs, defMs), 5000, maxMs)
        nextStopAt = now + dur
      } else if (!rt.enabled || !nextStopAt || nextStopAt <= now) {
        nextStopAt = now + defMs
      }

      let sess = rt.enabled && rt.sessionId
        ? (next.toyUseSessions || []).find((s) => s.sessionId === rt.sessionId && s.status === 'active')
        : null
      if (!sess) {
        const sid = `toy-sess-${now}-${Math.random().toString(36).slice(2, 6)}`
        sess = {
          sessionId: sid,
          instanceId: instance.instanceId,
          catalogId: instance.catalogId,
          status: 'active',
          startedAt: new Date(now).toISOString(),
          endedAt: null,
          endReason: null,
          durationMs: 0,
          peakLevel: targetLevel,
          avgLevel: targetLevel,
          _weightedLevelMs: 0,
          modesUsed: [targetMode],
          segments: [],
          sourceEvidenceIds: [commandId],
          bodyAccounted: true,
          memoryQueued: false,
          roomEventId: null,
        }
        next.toyUseSessions = [...(next.toyUseSessions || []), sess].slice(-200)
        rt.startedAt = now
      } else {
        if (!Array.isArray(sess.sourceEvidenceIds)) sess.sourceEvidenceIds = []
        if (!sess.sourceEvidenceIds.includes(commandId)) sess.sourceEvidenceIds.push(commandId)
        sess.peakLevel = Math.max(num(sess.peakLevel), targetLevel)
        if (!sess.modesUsed.includes(targetMode)) sess.modesUsed.push(targetMode)
      }

      rt.enabled = true
      rt.activeFunction = 'vibration'
      rt.mode = targetMode
      rt.level = targetLevel
      rt.sessionId = sess.sessionId
      rt.lastChangedAt = now
      rt.lastAccountedAt = now
      rt.stopAt = nextStopAt
      rt.endReason = null
      rt.revision = num(rt.revision) + 1
      effectiveSessionId = sess.sessionId
    }
  }

  next.phase = phaseOf(next).id
  next.updatedAt = new Date(Math.max(now, Date.parse(next.updatedAt || '') || 0)).toISOString()

  const receipt = makeReceipt({
    commandId,
    status: 'applied',
    duplicate: false,
    instance,
    action,
    rt: next.deviceRuntime[instance.instanceId],
    sessionId: effectiveSessionId,
  })
  receipt.channel=channel
  next.remoteCommands = [
    ...(next.remoteCommands || []),
    { commandId, requestHash, at: new Date(now).toISOString(), receipt },
  ].slice(-300)

  return { ok: true, duplicate: false, state: next, receipt, completedSessions }
}

/**
 * 紧急全停 / 全部停机。先按当前时刻结算在运行设备时间片，再统一停机封账。
 */
export function stopAllRemote(state, now = Date.now(), { reason = 'stop_all', commandId = null } = {}) {
  const next = structuredClone(state || {})
  ensureToyState(next, now)
  const sleeping = isSleeping(next, now)
  const stoppedInstances = Object.values(next.deviceRuntime||{}).filter(r=>r.catalogId==='inflatable_plug'&&r.inflationLevel>0).map(r=>r.instanceId)
  resetManualInflation(next,null,now,reason)
  const completedSessions = []
  for (const rt of Object.values(next.deviceRuntime || {})) {
    if (!rt || !rt.enabled) continue
    if (!sleeping) {
      const s = settleRuntimeTo(next, rt, now, { accountEffects: true, skipEquipCheck: true })
      if (s.closedSession) completedSessions.push(s.closedSession)
    }
    if (rt.enabled || rt.sessionId) {
      const closed = closeRuntimeSession(next, rt, now, reason, commandId)
      if (closed) completedSessions.push(closed)
    }
    stoppedInstances.push(rt.instanceId)
  }
  next.phase = phaseOf(next).id
  return { ok: true, stoppedCount: stoppedInstances.length, stoppedInstances, completedSessions, state: next }
}

/**
 * 服务重启保护：默认停机，绝不在重启时按离线时长补涨或无声恢复高强度震动。
 */
export function stopRemoteOnRestart(state, now = Date.now()) {
  const next = structuredClone(state || {})
  ensureToyState(next, now)
  const res = stopRunningDevicesInState(next, now, 'restart')
  next.phase = phaseOf(next).id
  return {
    changed: res.stoppedCount > 0 || res.closedSessions.length > 0,
    stoppedCount: res.stoppedCount,
    closedSessions: res.closedSessions,
    state: next,
  }
}

/**
 * 摘下装备或同部位替换旧装备时，自动停机对应 catalogId 的运行态。
 */
export function stopDevicesForCatalogIds(state, catalogIds = [], now = Date.now(), reason = 'unequip') {
  const ids = new Set((Array.isArray(catalogIds) ? catalogIds : [catalogIds]).map(String).filter(Boolean))
  if (!ids.size) return { stoppedCount: 0, completedSessions: [], state }
  const next = structuredClone(state || {})
  ensureToyState(next, now)
  const sleeping = isSleeping(next, now)
  let stoppedCount = resetManualInflation(next,[...ids],now,reason)
  const completedSessions = []
  for (const rt of Object.values(next.deviceRuntime || {})) {
    if (!rt || !rt.enabled || !ids.has(rt.catalogId)) continue
    if (!sleeping) {
      const s = settleRuntimeTo(next, rt, now, { accountEffects: true, skipEquipCheck: true })
      if (s.closedSession) completedSessions.push(s.closedSession)
    }
    if (rt.enabled || rt.sessionId) {
      const closed = closeRuntimeSession(next, rt, now, reason)
      if (closed) completedSessions.push(closed)
    }
    stoppedCount++
  }
  next.phase = phaseOf(next).id
  return { stoppedCount, completedSessions, state: next }
}

/**
 * 心跳/tick 对运行中设备的定时器到期与休眠协调（幂等，若无需停机不额外写脏数据）。
 */
export function reconcileRemoteRuntime(state, now = Date.now()) {
  const next = structuredClone(state || {})
  ensureToyState(next, now)
  const sleeping = isSleeping(next, now)
  let changed = false
  if (sleeping) {
    const res = stopRunningDevicesInState(next, now, 'sleep')
    if (res.stoppedCount > 0) changed = true
  } else {
    const equipped = Array.isArray(next.equipment) ? next.equipment : []
    for (const rt of Object.values(next.deviceRuntime || {})) {
      if (!rt || !rt.enabled) continue
      if (!equipped.includes(rt.catalogId)) {
        closeRuntimeSession(next, rt, now, 'unequip')
        changed = true
        continue
      }
      if (rt.stopAt && now >= num(rt.stopAt)) {
        settleRuntimeTo(next, rt, now, { accountEffects: true })
        changed = true
      }
    }
  }
  if (changed) next.phase = phaseOf(next).id
  return { changed, state: next }
}

/**
 * 面板 / GET /body/remote 使用的只读遥控设备视图。
 */
export function getRemoteStatus(state, now = Date.now()) {
  const norm = ensureToyState(structuredClone(state || {}), now)
  const sleep = sleepInfo(norm, now)
  const equipped = new Set(Array.isArray(norm.equipment) ? norm.equipment : [])
  const unlocked = new Set(Array.isArray(norm.unlockedItems) ? norm.unlockedItems : [])
  const instancesByCatalog = new Map()
  for (const inst of (norm.deviceInstances || [])) {
    if (!instancesByCatalog.has(inst.catalogId)) instancesByCatalog.set(inst.catalogId, [])
    instancesByCatalog.get(inst.catalogId).push(inst)
  }

  const devices = []
  for (const item of EQUIPMENT_CATALOG) {
    const cap = getToyCapabilities(item.id)
    const ownedInstances = instancesByCatalog.get(item.id) || []
    const owned = item.free || unlocked.has(item.id) || ownedInstances.length > 0
    const primary = ownedInstances[0] || { instanceId: `unowned-${item.id}`, catalogId: item.id, name: item.name, slot: item.slot, group: item.group }
    const rt = norm.deviceRuntime?.[primary.instanceId] || defaultRuntimeFor(primary)
    const isEquipped = equipped.has(item.id)
    const wireless = isWirelessRemoteSupported(item.id)

    let disabledReason = ''
    if (!owned) disabledReason = '尚未解锁购买'
    else if (!wireless) disabledReason = cap?.unsupportedReason || '该装备不支持无线遥控'
    else if (sleep.sleeping) disabledReason = '休眠期间暂停无线遥控'
    else if (!isEquipped) disabledReason = '当前未佩戴，请先佩戴后再遥控'

    const remainingMs = rt.enabled && rt.stopAt ? Math.max(0, num(rt.stopAt) - now) : 0
    devices.push({
      instanceId: primary.instanceId,
      catalogId: item.id,
      name: item.name,
      slot: item.slot,
      group: item.group,
      free: Boolean(item.free),
      owned,
      equipped: isEquipped,
      wireless,
      controllable: Boolean(owned && wireless && isEquipped && !sleep.sleeping),
      disabledReason,
      capabilities: cap,
      runtime: { ...rt, remainingMs },
    })
  }

  const activeDevices = devices.filter((d) => d.runtime.enabled)
  return {
    sleeping: Boolean(sleep.sleeping),
    sleepReason: sleep.reason,
    modes: Object.values(REMOTE_MODES),
    activeCount: activeDevices.length,
    devices,
    recentSessions: (norm.toyUseSessions || []).slice(-12).reverse(),
    recentEvents: (norm.toyEvents || []).slice(-12).reverse(),
    meaning: 'software_state_only_not_model_response',
  }
}
