/**
 * Tool-surface slimming for public dsh-body.
 *
 * Keeps high-frequency conversation/growth tools directly registered while
 * folding low-frequency maintenance tools behind one lean dispatcher tool
 * (`body_more`) in `compact` profile (default when `desktopPassive: true`).
 * Preserves per-action feature flag guards so collapsing tools never weakens
 * public feature isolation.
 */

export const CORE_BODY_TOOLS = Object.freeze([
  'body_status',
  'body_record',
  'body_activity',
  'body_toy_control',
  'body_growth_context',
  'body_growth_review',
  'body_scene_status',
])

export const EXTENDED_ACTION_TO_TOOL = Object.freeze({
  clear_state: 'body_clear_state',
  think: 'body_think',
  adjust: 'body_adjust',
  correct_event: 'body_correct_event',
  scene_transition: 'body_scene_transition',
})

export const RETIRED_BODY_TOOLS = Object.freeze([
  'body_evolve_persona',
])

export const PASSIVE_OMITTED_TOOLS = Object.freeze([
  'body_submit_appraisal',
])

export function resolveToolProfile(cfg = {}) {
  const requested = String(cfg?.toolProfile || '').trim().toLowerCase()
  if (requested === 'compact' || requested === 'full') return requested
  return cfg?.desktopPassive === true ? 'compact' : 'full'
}

export function registerBodyTools(ctx, definitions, { cfg = {}, defineTool, textOut, assertToolFeature } = {}) {
  const profile = resolveToolProfile(cfg)
  const byName = new Map(definitions.map((def) => [def.name, def]))
  const registered = []
  const collapsed = []
  const omitted = []

  const registerOne = (def) => {
    ctx.tools.register(defineTool(def))
    registered.push(def.name)
  }

  if (profile === 'full') {
    for (const def of definitions) {
      if (RETIRED_BODY_TOOLS.includes(def.name)) {
        omitted.push(def.name)
        continue
      }
      registerOne(def)
    }
    return { profile, registered, collapsed, omitted }
  }

  const extendedSet = new Set(Object.values(EXTENDED_ACTION_TO_TOOL))
  for (const def of definitions) {
    if (RETIRED_BODY_TOOLS.includes(def.name)) {
      omitted.push(def.name)
      continue
    }
    if (cfg?.desktopPassive === true && PASSIVE_OMITTED_TOOLS.includes(def.name)) {
      omitted.push(def.name)
      continue
    }
    if (extendedSet.has(def.name)) {
      collapsed.push(def.name)
      continue
    }
    registerOne(def)
  }

  const availableActions = Object.entries(EXTENDED_ACTION_TO_TOOL)
    .filter(([, toolName]) => byName.has(toolName))
    .map(([action]) => action)

  if (availableActions.length > 0) {
    registerOne({
      name: 'body_more',
      description: '按需执行低频身体维护动作：clear_state（清除短暂状态）、think（记录心里想法）、adjust（手动调值）、correct_event（撤销误记的最近事件）、scene_transition（转换相处场景）。日常对话无需调用。',
      parameters: {
        action: {
          type: 'string',
          enum: availableActions,
          description: '低频操作类型',
        },
        payload: {
          type: 'object',
          description: '对应操作的参数对象（如 clear_state:{id,reason}, think:{text}, adjust:{field,value}, correct_event:{eventId,evidence,sourceMessageIds}, scene_transition:{scene,evidence,sourceMessageIds}）',
        },
      },
      output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
      async execute(args, context) {
        const action = String(args?.action || '').trim()
        const targetName = EXTENDED_ACTION_TO_TOOL[action]
        const target = targetName ? byName.get(targetName) : null
        if (!target) {
          return JSON.stringify({
            ok: false,
            code: 'UNKNOWN_BODY_MORE_ACTION',
            availableActions,
            message: '不支持的 action，请使用: ' + availableActions.join(', '),
          })
        }
        if (typeof assertToolFeature === 'function') assertToolFeature(targetName)
        let payload = {}
        if (args?.payload && typeof args.payload === 'object' && !Array.isArray(args.payload)) {
          payload = args.payload
        } else if (typeof args?.payload === 'string' && args.payload.trim().startsWith('{')) {
          try {
            const parsed = JSON.parse(args.payload)
            if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) payload = parsed
          } catch {}
        }
        return target.execute.call(this, payload, context)
      },
    })
  }

  return { profile, registered, collapsed, omitted }
}
