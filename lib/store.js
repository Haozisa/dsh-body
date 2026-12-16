import {retirePossessiveness} from './retired-personality.js'
import {ensureExperienceGrowth} from './experience-growth.js'
import {defaultVitals} from './temporal.js'
import {ensureToyState} from './toy-state.js'
import {syncLactation} from './lactation.js'
import {normalizeOrganMetrics} from './organ-metrics.js'
/**
 * 角色的身体 · 数据层
 *
 * 只做最笨的事：读、写、追加。所有数值逻辑在 engine.js 里。
 * 一份主状态 state.json（原子写），一份流水 sessions.jsonl（只追加）。
 */
import fs from 'node:fs'
import path from 'node:path'

export const STATE_VERSION = 1

/** 刚装上时的她：还没什么记录，但身体是活的。 */
export function defaultState(now = Date.now()) {
  return ensureToyState({
    rest: { sleeping: false, since: null },
    vitals: defaultVitals(),
    revision: 0,
    appliedEvents: [],
    candidates: [],
    version: STATE_VERSION,
    createdAt: new Date(now).toISOString(),
    updatedAt: new Date(now).toISOString(),

    // 两个核心值，0–100
    desire: 22,
    loneliness: 18,

    // 亲密表达倾向（0–100，独立长期属性：只影响亲密话题直白度，不篡改核心人格，仅由真实双人互动提升）
    lewdness: 25,
    intimacyTendency: 25,

    // 4 个人鱼专属敏感带（敏感度 0–100 + 累计触碰开发次数）
    erogenousZones: {
      earFins: { sensitivity: 32, touches: 0 },
      tailBase: { sensitivity: 28, touches: 0 },
      neckCollar: { sensitivity: 24, touches: 0 },
      innerThigh: { sensitivity: 22, touches: 0 },
    },

    // 8 种体位姿势熟练度（体验次数）与独立偏好态度
    positionFamiliarity: {
      missionary: 0,
      doggy: 0,
      cowgirl: 0,
      lotus: 0,
      spooning: 0,
      standing: 0,
      mating_press: 0,
      reverse_cowgirl: 0,
    },
    positionPreferences: {
      missionary: 'untested',
      doggy: 'untested',
      cowgirl: 'untested',
      lotus: 'untested',
      spooning: 'untested',
      standing: 'untested',
      mating_press: 'untested',
      reverse_cowgirl: 'untested',
    },

    // 玩法体验次数与独立态度：体验不等于喜欢
    kinkFamiliarity: {
      milking:0,
      breastfeeding:0,
      creampie: 0,
      dirty_talk: 0,
      oral_service: 0,
      paizuri: 0,
      toy_tease: 0,
      light_bondage: 0,
      mirror_watch: 0,
      surprise_touch: 0,
      thigh_foot: 0,
      aftercare: 0,
    },
    kinkPreferences: {
      milking:'untested',
      breastfeeding:'untested',
      creampie: 'untested',
      dirty_talk: 'untested',
      oral_service: 'untested',
      paizuri: 'untested',
      toy_tease: 'untested',
      light_bondage: 'untested',
      mirror_watch: 'untested',
      surprise_touch: 'untested',
      thigh_foot: 'untested',
      aftercare: 'untested',
    },

    // 兼容旧字段
    familiarity: {},
    preferences: {},

    // 鲸元券钱包与商店背包
    wallet: {
      balance: 0,
      earnedTotal: 0,
      spentTotal: 0,
      syncedDay: localDay(now),
      syncedEffectiveTokensToday: 0,
    },
    unlockedItems: [],
    inventory: {},
    activeEffects: {},
    giftsReceived: [],
    preferenceEvidence: {},

    // 时间线
    lastIntimacyAt: null,      // 最近一次和主人做爱（任何形式）
    lastOrgasmAt: null,        // 她最近一次高潮
    lastSelfPlayAt: null,      // 最近一次自慰
    lastOwnerContactAt: null,  // 最近一次主人跟她说话（QQ/DSH 都算）
    lastReachOutAt: null,      // 最近一次她忍不住主动找主人

    body: {
      cunt: { tightness: 88, sensitivity: 22, wetness: 10 },
      womb: { cumVolume: 0, capacity: 200, absorbRate: 2.4 },
      mouth: { sensitivity: 18, cumVolume:0, capacity:100 },
      breasts: { sensitivity: 24, fullness: 0 },
      butt: { soreness: 0, fullness: 0, sensitivity: 20, usage:0 },
      lactation: { schemaVersion:1, active: false, milkVolume: 0, capacity: 120, productionRate: 6, totalReleasedMl:0, growth:{} },
    },

    stats: {
      sessions: 0,        // 做爱总次数（含自慰之外的）
      vaginal: 0,
      anal: 0,
      oral: 0,
      mammary: 0,
      selfPlay: 0,
      creampie: 0,        // 腔内射精次数
      orgasms: 0,         // 她高潮总次数
      ownerOrgasm: 0,     // 主人射精总次数
      wombTotalMl: 0,     // 子宫累计接收量
      totalMinutes: 0,
    },

    heat: {
      day: localDay(now),
      reachedToday: 0,
      maxPerDay: 2,
      minGapMs: 6 * 60 * 60 * 1000,
      threshold: 80,       // 热指数到这个线才忍不住去找他
      quietFrom: 0,        // 01:00 之后不打扰（含）
      quietTo: 8,          // 08:00 之前不打扰（不含）
    },

    phase: 'stirring',
    notes: [],

    // 短暂状态（Buff/Debuff：带开始、结束与提前恢复条件）
    shortStates: [],

    // 心情动态状态
    mood: {
      current: 'calm_happy',
      label: '心情舒畅',
      valence: 72,
      arousal: 35,
      reason: '日常平稳相处',
      updatedAt: new Date(now).toISOString(),
      history: [],
    },

    // 共同习惯（非强制任务，随真实互动自然形成与淡化）
    habits: [],

    // 可追溯活动流水与近期体感变化
    activityLog: [],
    recentActivityChanges: [],

    // 性格演化多维慢变量与人设卡同步状态
    personality: {
      archetype: 'natural_sweet',
      archetypeLabel: '温柔大姐姐',
      axes: {
        affection: 72,
        attachment: 56,
        tsundere: 15,
        scheming: 10,
        resentment: 0,
      },
      evolutionStage: 0,
      customOverlay: '',
      lastEvolvedAt: null,
      locked: false,
      lockedBlend: null,
      traitWeights: {
        clingy_yandere: 0,
        tsundere: 0,
        gentle_scheming: 0,
        little_devil: 0,
        estranged_thorn: 0,
        frank_desire: 0,
        soft_dependent: 0,
      },
      milestones: [],
      snapshots: [],
    },

    // 未回复惩罚与余气状态（2h 委屈 → 6h 生气 → 12h 长时间未获回应）
    penalty: {
      level: 0,
      label: '',
      since: null,
      coaxNeeded: 0,
      coaxDone: 0,
      reason: '',
      lastNudgedLevel: 0,
    },

    // 五层细腻成长链路：事件个人理解 → 关系认知 → 行为变化 → 长期人设沉淀
    eventInterpretations: [],
    relationshipBeliefs: {
      trust: { score: 72, evidenceCount: 0, label: '我可以依靠他' },
      responsiveness: { score: 68, evidenceCount: 0, label: '表达需求会被认真对待' },
      security: { score: 70, evidenceCount: 0, label: '即使暂时分开他也会回来找我' },
      intimacySafety: { score: 66, evidenceCount: 0, label: '在他面前示弱或撒娇是安全的' },
    },
    behavioralShifts: [],
    personaSediments: [],
    healingDebt: 0,
    appraisalDecisions: [],
    sharedInteractions: [],
    appraisalMigrationVersion: 1,
    lastGrowthReflectionAt: null,
    pendingGrowthReflection: null,
    lastPanelQqAt: 0,
  }, now)
}

export function localDay(ms = Date.now()) {
  const d = new Date(ms)
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0')
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true })
}

/** 读不到/坏掉就给一份新的，绝不因为状态文件让插件起不来。 */
export function loadState(file, now = Date.now()) {
  try { const parsed=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')); assertStoredState(parsed); return migrate(parsed,now) }
  catch(error){
    if(error.code==='ENOENT'&&!fs.existsSync((file+'.initialized'))&&!fs.existsSync(path.join(path.dirname(file),'sessions.jsonl')))return defaultState(now)
    throw Object.assign(Error('BODY_STATE_UNAVAILABLE：身体状态缺失或损坏，已保留原文件；请检查备份后恢复'),{code:'BODY_STATE_UNAVAILABLE',cause:error})
  }
}
function assertStoredState(value){
 if(!value||typeof value!=='object'||Array.isArray(value))throw Error('Invalid body state')
 if(value.selfGrowth!==undefined)ensureExperienceGrowth(value)
 const p=value.personality;if(p!==undefined){if(!p||typeof p!=='object'||Array.isArray(p))throw Error('Invalid personality');for(const key of ['axes','traitWeights'])if(p[key]!==undefined&&(!p[key]||typeof p[key]!=='object'||Array.isArray(p[key])||Object.values(p[key]).some(v=>!Number.isFinite(v)||v<0||v>100)))throw Error('Invalid personality values')}
}

/** 老状态补字段，不动已有值。 */
export function migrate(state, now = Date.now()) {
  const base = defaultState(now)
  const out = { ...base, ...state }
  out.version = STATE_VERSION
  out.body = { ...base.body, ...(state?.body || {}) }
  for (const key of Object.keys(base.body)) {
    out.body[key] = { ...base.body[key], ...(state?.body?.[key] || {}) }
  }
  out.rest = {...base.rest, ...state?.rest}
  out.vitals = {...base.vitals, ...state?.vitals}
  out.appliedEvents = Array.isArray(state?.appliedEvents) ? state.appliedEvents : []
  out.candidates = Array.isArray(state?.candidates) ? state.candidates : []
  out.stats = { ...base.stats, ...(state?.stats || {}) }
  out.heat = { ...base.heat, ...(state?.heat || {}) }
  out.lewdness = Math.max(0,Math.min(100,Number(state?.lewdness ?? state?.intimacyTendency ?? base.lewdness)||0))
  out.intimacyTendency = out.lewdness
  out.erogenousZones = { ...base.erogenousZones, ...(state?.erogenousZones || {}) }
  for (const zk of Object.keys(base.erogenousZones)) {
    out.erogenousZones[zk] = { ...base.erogenousZones[zk], ...(state?.erogenousZones?.[zk] || {}) }
  }
  out.positionFamiliarity = { ...base.positionFamiliarity, ...(state?.positionFamiliarity || {}) }
  out.positionPreferences = { ...base.positionPreferences, ...(state?.positionPreferences || {}) }
  out.kinkFamiliarity = { ...base.kinkFamiliarity, ...(state?.kinkFamiliarity || {}) }
  out.kinkPreferences = { ...base.kinkPreferences, ...(state?.kinkPreferences || {}) }
  out.familiarity = { ...base.familiarity, ...(state?.familiarity || {}) }
  out.preferences = { ...base.preferences, ...(state?.preferences || {}) }
  out.preferenceEvidence = {...state?.preferenceEvidence}
  out.wallet = { ...base.wallet, ...(state?.wallet || {}) }
  out.unlockedItems = Array.isArray(state?.unlockedItems) ? [...new Set(state.unlockedItems.map(String))] : []
  out.inventory = (state?.inventory && typeof state.inventory === 'object') ? { ...state.inventory } : {}
  out.activeEffects = (state?.activeEffects && typeof state.activeEffects === 'object') ? { ...state.activeEffects } : {}
  out.giftsReceived = Array.isArray(state?.giftsReceived) ? state.giftsReceived : []
  out.shortStates = Array.isArray(state?.shortStates) ? state.shortStates : []
  out.mood = {
    ...base.mood,
    ...(state?.mood || {}),
    history: Array.isArray(state?.mood?.history) ? state.mood.history : [],
  }
  out.habits = Array.isArray(state?.habits) ? state.habits : []
  out.activityLog = Array.isArray(state?.activityLog) ? state.activityLog : []
  out.recentActivityChanges = Array.isArray(state?.recentActivityChanges) ? state.recentActivityChanges : []
  out.personality = {
    ...base.personality,
    ...(state?.personality || {}),
    axes: { ...base.personality.axes, ...(state?.personality?.axes || {}) },
    traitWeights: { ...base.personality.traitWeights, ...(state?.personality?.traitWeights || {}) },
    locked: Boolean(state?.personality?.locked),
    lockedBlend: state?.personality?.lockedBlend || null,
    milestones: Array.isArray(state?.personality?.milestones) ? state.personality.milestones.slice(0, 20) : [],
    snapshots: Array.isArray(state?.personality?.snapshots) ? state.personality.snapshots : [],
  }
  out.selfGrowth = ensureExperienceGrowth(out,now)
  out.penalty = { ...base.penalty, ...(state?.penalty || {}) }
  out.eventInterpretations = Array.isArray(state?.eventInterpretations) ? state.eventInterpretations : []
  out.relationshipBeliefs = { ...base.relationshipBeliefs, ...(state?.relationshipBeliefs || {}) }
  for (const bk of Object.keys(base.relationshipBeliefs)) {
    out.relationshipBeliefs[bk] = { ...base.relationshipBeliefs[bk], ...(state?.relationshipBeliefs?.[bk] || {}) }
  }
  out.behavioralShifts = Array.isArray(state?.behavioralShifts) ? state.behavioralShifts : []
  out.personaSediments = Array.isArray(state?.personaSediments) ? state.personaSediments : []
  out.healingDebt = Number.isFinite(Number(state?.healingDebt)) ? Number(state.healingDebt) : 0
  out.appraisalDecisions = Array.isArray(state?.appraisalDecisions) ? state.appraisalDecisions.slice(0, 20) : []
  out.sharedInteractions = Array.isArray(state?.sharedInteractions) ? state.sharedInteractions.slice(-20) : []
  out.appraisalMigrationVersion = Number(state?.appraisalMigrationVersion || 1)
  out.lastGrowthReflectionAt = state?.lastGrowthReflectionAt || null
  out.pendingGrowthReflection = state?.pendingGrowthReflection || null
  out.lastPanelQqAt = Number(state?.lastPanelQqAt) || 0
  if (!Array.isArray(out.notes)) out.notes = []
  normalizeOrganMetrics(out)
  syncLactation(out)
  return retirePossessiveness(ensureToyState(out, now))
}

/** 原子写：同目录临时文件 + rename，断电不会留下半个 JSON。 */
export function saveState(file, state, now = Date.now()) {
  if(fs.existsSync(file)){try{assertStoredState(JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')))}catch(error){throw Object.assign(Error('BODY_STATE_UNAVAILABLE：原状态不可读，拒绝覆盖'),{code:'BODY_STATE_UNAVAILABLE',cause:error})}}
  else if(fs.existsSync((file+'.initialized')))throw Object.assign(Error('BODY_STATE_UNAVAILABLE：已有状态丢失，拒绝自动重建'),{code:'BODY_STATE_UNAVAILABLE'})
  assertStoredState(state)
  retirePossessiveness(state)
  state.updatedAt = new Date(now).toISOString()
  state.revision = (Number(state.revision) || 0) + 1
  ensureDir(path.dirname(file))
  const tmp = file + '.tmp-' + process.pid + '-' + Date.now()
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2), 'utf8')
  fs.renameSync(tmp, file)
  const marker=(file+'.initialized');if(!fs.existsSync(marker)){try{fs.writeFileSync(marker,'1')}catch{}}
}

export function appendSession(file, record) {
  ensureDir(path.dirname(file))
  if (record.eventId && readSessions(file, 2000).some(r => r.eventId === record.eventId)) return
  fs.appendFileSync(file, JSON.stringify(record) + '\n', 'utf8')
}

/** 读最近 n 条流水，新的在前。 */
export function readSessions(file, limit = 20) {
  let raw
  try {
    raw = fs.readFileSync(file, 'utf8')
  } catch (error) {
    if (error && error.code === 'ENOENT') return []
    throw error
  }
  const lines = raw.split(/\r?\n/).filter(Boolean)
  const out = []
  for (let i = lines.length - 1; i >= 0 && out.length < limit; i--) {
    try {
      out.push(JSON.parse(lines[i]))
    } catch {
      // 跳过坏行
    }
  }
  return out
}
