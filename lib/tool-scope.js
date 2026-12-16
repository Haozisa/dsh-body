/** Runtime-owned session metadata decides whether a Body call belongs to backfill. */
export function historicalBodyTask(context, shared, now = Date.now()) {
  const active = shared?.active
  if (active?.kind !== 'diary') return null
  const task = shared.intents?.find((item) => item.id === active.id)
  const today = new Date(now + 8 * 3600000).toISOString().slice(0, 10)
  if (!task?.date || task.date === today) return null
  const session = context?.agent?.session || context?.session
  const preset = session?.header?.agentPreset
  const sessionId = session?.id || session?.header?.id
  // A different trusted conversation (e.g. the owner's live QQ chat) remains usable.
  // Missing metadata cannot turn an active historical task into a current-state call.
  if (preset === 'xi-room' || (sessionId && sessionId === active.sessionId) || (!preset && !sessionId)) return task
  return null
}

export function assertBodyToolScope(context, shared, now = Date.now()) {
  const task = historicalBodyTask(context, shared, now)
  if (!task) return
  const error = new Error(`BODY_BACKFILL_SCOPE：本轮只补写 ${task.date} 的日记；请使用目标日期证据和 xi_room_save_diary，不读取或修改今天的身体、心情、活动、场景和人设。`)
  error.code = 'BODY_BACKFILL_SCOPE'
  throw error
}
