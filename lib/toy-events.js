/**
 * 遥控与商店事件细粒度消费者回执（P5）。
 *
 * 原则：
 * - memory / room / qqReaction 各自保留独立消费回执（consumerReceipts），单个消费者 ack 绝不清除其他消费者待办。
 * - 一次完整的遥控运行会话（或 pulse）结束时最多生成一条简洁记忆待办，不随滑条拖动按帧灌水。
 * - QQ 反应合并冷却并只通过既有 evaluateReachContext / submitBodySignal 统一调度通道，绝不另建绕过调度的推送器。
 */

import { getEquipmentItem } from './toy-catalog.js'
import { isInstanceKnownToCharacter } from './toy-projection.js'
import { ensureToyState } from './toy-state.js'

const REACTION_COALESCE_MS = 30 * 60 * 1000

const END_REASON_LABELS = Object.freeze({
  manual: '手动停止',
  stop_all: '一键全停',
  timer: '定时结束',
  unequip: '摘下停机',
  slot_swap: '同部位更换停机',
  sleep: '进入休眠自动停机',
  restart: '服务重启停机',
  level_zero: '强度调零',
  pulse: '远程轻震',
})

export function ackToyEventConsumer(state, eventId, consumer, status = 'committed') {
  if (!state || !Array.isArray(state.toyEvents)) return false
  const ev = state.toyEvents.find((x) => x.eventId === eventId)
  if (!ev) return false
  ev.consumerReceipts = { ...(ev.consumerReceipts || {}) }
  ev.consumerReceipts[String(consumer)] = String(status)
  return true
}

/**
 * 将已完成的 toyEvents 分发给独立的 memory 与 room 耐久 outbox，以及节流合并的 QQ 反应信号。
 * 不改动已确认的使用结果，也不伪造“角色已经回应”。
 */
export function processToyEventConsumers(state, now = Date.now(), { surfcoreRoot = '', character = 'xi' } = {}) {
  const next = ensureToyState(structuredClone(state || {}), now)
  let changed = false

  if (!Array.isArray(next.memoryOutbox)) next.memoryOutbox = []
  if (!Array.isArray(next.roomToyOutbox)) next.roomToyOutbox = []

  const knownInstanceSet = new Set(
    (next.deviceInstances || [])
      .filter((inst) => isInstanceKnownToCharacter(inst))
      .map((inst) => inst.instanceId),
  )

  for (const ev of (next.toyEvents || [])) {
    if (!ev || ev.kind !== 'toy_use_completed') continue
    ev.consumerReceipts = {
      body: 'committed',
      memory: 'pending',
      room: 'pending',
      qqReaction: 'not_requested',
      ...(ev.consumerReceipts || {}),
    }

    const eqName = ev.catalogName || getEquipmentItem(ev.catalogId)?.name || ev.catalogId
    const durMin = Number(ev.durationMin || Math.round((Number(ev.durationMs || 0) / 60000) * 10) / 10)
    const reasonText = END_REASON_LABELS[ev.endReason] || ev.endReason || '已结束'

    // 1. 记忆消费者（仅对一次完整会话或 pulse 生成 1 条简洁总结；跳过极短误触）
    if (ev.consumerReceipts.memory === 'pending') {
      const significant = ev.endReason === 'inflation' || ev.endReason === 'pulse' || Number(ev.durationMs || 0) >= 15000
      if (significant) {
        if (!next.memoryOutbox.some((x) => x.id === ev.eventId)) {
          next.memoryOutbox.push({
            id: ev.eventId,
            payload: {
              surfcoreRoot,
              character,
              eventId: ev.eventId,
              title: `设备操作记录：${eqName}`,
              text: ev.endReason === 'inflation' ? `面板手动将「${eqName}」充气设置为${ev.peakLevel}%；仅记录已提交的模拟设备状态。` : ev.endReason === 'pulse'
                ? `远程轻震了一下「${eqName}」（峰值强度 ${Math.round(Number(ev.peakLevel || 0))}%）。仅记录设备实际运行结果，不代表已经发生后续剧情。`
                : `${ev.catalogId==='devil_wand'?'本地':'无线'}玩具「${eqName}」完成一次运行（约 ${durMin} 分钟，峰值强度 ${Math.round(Number(ev.peakLevel || 0))}%，原因：${reasonText}）。仅记录设备运行事实。`,
              detail: `sessionId=${ev.sessionId}; instanceId=${ev.instanceId}`,
              toysUsed: [ev.catalogId],
              toyInstances: [ev.instanceId],
              useSessionIds: [ev.sessionId],
              importance: 64,
              at: Date.parse(ev.endedAt || '') || now,
            },
          })
        }
        ev.consumerReceipts.memory = 'queued'
      } else {
        ev.consumerReceipts.memory = 'skipped_brief'
      }
      changed = true
    }

    // 2. Room 消费者（独立 outbox，不因 memory ack 被清除；且不向角色透传未披露私藏品）
    if (ev.consumerReceipts.room === 'pending') {
      const known = knownInstanceSet.has(ev.instanceId) || (next.equipment || []).includes(ev.catalogId)
      if (known) {
        if (!next.roomToyOutbox.some((x) => x.id === ev.eventId)) {
          next.roomToyOutbox.push({
            id: ev.eventId,
            kind: 'toy_use_completed',
            eventId: ev.eventId,
            sessionId: ev.sessionId,
            instanceId: ev.instanceId,
            catalogId: ev.catalogId,
            catalogName: eqName,
            durationMs: Number(ev.durationMs || 0),
            durationMin: durMin,
            peakLevel: Number(ev.peakLevel || 0),
            avgLevel: Number(ev.avgLevel || 0),
            modesUsed: Array.isArray(ev.modesUsed) ? [...ev.modesUsed] : [],
            endReason: ev.endReason || 'manual',
            endedAt: ev.endedAt || new Date(now).toISOString(),
            sourceEvidenceIds: Array.isArray(ev.sourceEvidenceIds) ? [...ev.sourceEvidenceIds] : [],
            at: Date.parse(ev.endedAt || '') || now,
          })
        }
        ev.consumerReceipts.room = 'queued'
      } else {
        ev.consumerReceipts.room = 'skipped_private'
      }
      changed = true
    }

    // 3. QQ 反应合并门控（30分钟合并窗口，只记录反应时机供统一调度读取，不绕过协调器直接发消息）
    if (ev.consumerReceipts.qqReaction === 'not_requested') {
      const lastCoalesced = Number(next.lastToyReactionAt || 0)
      const inPrivateChat = Boolean(next.lastOwnerContactAt && (now - Date.parse(next.lastOwnerContactAt)) < 10 * 60000)
      if (inPrivateChat) {
        ev.consumerReceipts.qqReaction = 'inline_context_ready'
        changed = true
      } else if (now - lastCoalesced >= REACTION_COALESCE_MS && (ev.endReason === 'pulse' || Number(ev.durationMs || 0) >= 60000)) {
        next.lastToyReactionAt = now
        ev.consumerReceipts.qqReaction = 'coalesced_eligible'
        changed = true
      } else {
        ev.consumerReceipts.qqReaction = 'coalesced_suppressed'
        changed = true
      }
    }
  }

  next.roomToyOutbox = next.roomToyOutbox.slice(-100)
  return { changed, state: next }
}
