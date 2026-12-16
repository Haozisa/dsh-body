import {sleepInfo} from './temporal.js'

// Scheduled quiet hours suppress automation, not evidence-backed owner actions.
// This does not wake the body or admit a background/Room event.
export function assertExplicitRecordAllowed(state, {preset, args, messages = [], now = Date.now()} = {}) {
  const sleep = sleepInfo(state, now)
  if (!sleep.sleeping) return
  if (sleep.reason === 'manual') {
    throw Error('BODY_SLEEPING：当前为手动休眠，请先由主人解除休眠再记录新事件。')
  }
  const refs = new Set((Array.isArray(args?.sourceMessageIds) ? args.sourceMessageIds : []).map(String))
  const hasRecentOwnerEvidence = messages.some(m =>
    !m.isSelf && Number.isFinite(m.time) && m.time > 0 &&
    now >= m.time && now - m.time <= 30 * 60000 &&
    ((m.id != null && refs.has(String(m.id))) || refs.has(String(m.time)))
  )
  if (preset !== 'qq-chat-v2-owner' || !hasRecentOwnerEvidence) {
    throw Error('BODY_SLEEPING：夜间后台暂停；仅主人私聊可凭最近30分钟的真实主人消息记录已发生事件，请填写对应sourceMessageIds。未记录成功，请勿宣称已经结算。')
  }
}
