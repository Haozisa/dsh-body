/**
 * 装备与玩具能力目录（P2）。
 *
 * 严格区分：
 * - controlType: 'wireless' | 'local' | 'none'
 *   仅 vibrator（跳蛋）、butterfly（遥控蝴蝶）、vib_pasties（震动胸贴）支持无线遥控。
 *   devil_wand（双头小恶魔棒）明确标注为 'local'，拒绝无线遥控命令。
 *   inflatable_plug（充气扩充塞）预留扩展位但暂不支持自动充气。
 * - stimulating: 区分性刺激道具 vs 非刺激配件，避免仅按 equipment.length > 0 误触发刺激逻辑。
 * - passiveEffects vs activeEffects: 佩戴被动感受与主动开机震动效果严格分离，互不混淆、不重复叠加。
 */

export const EQUIPMENT_CATALOG = Object.freeze([
  {id:'milk_pump',name:'双侧电动挤奶器',slot:'胸部',group:'breasts',free:false,effect:'允许机器榨乳；不自动运行，不支持震动遥控',prompt:'身边备有可用于机器排乳的挤奶器'},
  { id: 'vibrator', name: '跳蛋', slot: '小穴·内置', group: 'cunt', free: true, effect: '可无线遥控震动（停止时仅轻微异物湿润感）', prompt: '里面还含着可无线遥控的跳蛋' },
  { id: 'butterfly', name: '遥控蝴蝶', slot: '小穴·外贴', group: 'cunt', free: false, effect: '可无线遥控震动（贴合敏感联动）', prompt: '外面贴着随时可能震动起来的遥控蝴蝶' },
  { id: 'devil_wand', name: '双头小恶魔棒', slot: '小穴·内置', group: 'cunt', free: false, effect: '本地手持/内置震动棒（不支持无线遥控）', prompt: '体内含着存在感很强的双头小恶魔棒' },
  { id: 'nipple_clamps', name: '乳夹', slot: '胸部', group: 'breasts', free: true, effect: '胸部敏感度 +18 · 容易发颤', prompt: '胸前夹着一对微微发紧的小乳夹' },
  { id: 'vib_pasties', name: '震动胸贴', slot: '胸部', group: 'breasts', free: false, effect: '可无线遥控胸贴震动 · 胸部敏感与胀满', prompt: '胸前贴着一对可以无线遥控的震动胸贴' },
  { id: 'tail_plug', name: '尾巴肛塞', slot: '屁股', group: 'butt', free: true, effect: '胀满度维持 65 · 联动尾根敏感', prompt: '身后还戴着一条毛茸茸的尾巴肛塞' },
  { id: 'inflatable_plug', name: '充气扩充塞', slot: '屁股', group: 'butt', free: false, effect: '胀满度维持 82 · 存在感极强', prompt: '身后塞着存在感很强的充气扩充塞' },
  { id: 'collar', name: '情趣项圈', slot: '颈部', group: 'neck', free: true, effect: '寂寞 +3/h · 联动后颈敏感', prompt: '脖子上系着主人给戴的黑色蕾丝项圈' },
  { id: 'bell_collar', name: '银铃牵引项圈', slot: '颈部', group: 'neck', free: false, effect: '寂寞 +4/h · 后颈敏感 +20', prompt: '脖子上戴着带小银铃的牵引项圈，一动就会轻响' },
  { id: 'lace_blindfold', name: '蕾丝眼罩', slot: '辅助', group: 'accessory', free: false, effect: '耳鳍敏感 +18 · 听觉敏锐度上升', prompt: '眼睛上蒙着半透明蕾丝眼罩' },
  { id: 'wrist_cuffs', name: '蕾丝束缚腕带', slot: '辅助', group: 'accessory', free: false, effect: '轻微束缚感 · 听觉敏感 +10', prompt: '手腕戴着一对柔软的蕾丝束缚腕带' },
  { id: 'tail_ring', name: '金属尾环', slot: '鱼尾', group: 'tail', free: false, effect: '尾根目标敏感 +18 · 晃尾摩擦感', prompt: '鲸尾根部套着一枚冰凉贴合的金属尾环' },
  { id: 'pulse_plug', name: '无线震动尾塞', slot: '屁股', group: 'butt', free: false, effect: '可无线遥控后庭震动 · 可与小穴跳蛋前后双开', prompt: '后庭里塞着可无线遥控的震动尾塞，一震就直冲尾根' },
  { id: 'suction_rose', name: '无线吮吸玫瑰', slot: '小穴·外贴', group: 'cunt', free: false, effect: '高频脉冲吸吮 · 寸止忍耐槽飙升极快', prompt: '阴蒂上紧贴着一朵随时能高频吮吸的无线玫瑰玩具' },
  { id: 'nipple_sucker', name: '无线吮吸乳杯', slot: '胸部', group: 'breasts', free: false, effect: '可无线遥控吸吮乳尖 · 泌乳期强力联动溢乳', prompt: '胸前罩着一对能无线遥控吸吮乳头的透明乳杯' },
  { id: 'remote_tail_band', name: '低频震动鲸尾环', slot: '鱼尾', group: 'tail', free: false, effect: '鲸尾专属无线低频震动 · 尾根酥麻发软', prompt: '鲸尾根部紧扣着一枚可无线低频震动的金属尾环' },
])

export const REMOTE_MODES = Object.freeze({
  constant: Object.freeze({ id: 'constant', label: '持续震动', rateFactor: 1.0 }),
  pulse: Object.freeze({ id: 'pulse', label: '脉冲节奏', rateFactor: 0.9 }),
  wave: Object.freeze({ id: 'wave', label: '波浪起伏', rateFactor: 1.1 }),
})

const CAPABILITY_MAP = Object.freeze({
  milk_pump:Object.freeze({catalogId:'milk_pump',category:'lactation_device',stimulating:false,controlType:'local',functions:Object.freeze(['milk_expression']),modes:Object.freeze([]),requiresEquipped:false,passiveEffects:Object.freeze({}),activeEffects:null,unsupportedReason:'挤奶器使用排乳确认入口，不属于无线震动设备'}),
  vibrator: Object.freeze({
    catalogId: 'vibrator',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'cunt',
    passiveEffects: Object.freeze({ desireRate: 0, wetnessTargetBonus: 6, cuntSensBonus: 0 }),
    activeEffects: Object.freeze({ desireRateMax: 16, wetnessRateMax: 18, wetnessTargetBonusMax: 24, cuntSensRateMax: 8, cuntSensBonusMax: 8 }),
  }),
  butterfly: Object.freeze({
    catalogId: 'butterfly',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'cunt',
    passiveEffects: Object.freeze({ desireRate: 0, wetnessTargetBonus: 4, cuntSensBonus: 4 }),
    activeEffects: Object.freeze({ desireRateMax: 12, wetnessRateMax: 14, wetnessTargetBonusMax: 16, cuntSensRateMax: 10, cuntSensBonusMax: 14 }),
  }),
  vib_pasties: Object.freeze({
    catalogId: 'vib_pasties',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'breasts',
    passiveEffects: Object.freeze({ desireRate: 0, breastTargetBonus: 4, breastSensBonus: 4 }),
    activeEffects: Object.freeze({ desireRateMax: 9, breastRateMax: 10, breastTargetBonusMax: 14, breastSensRateMax: 10, breastSensBonusMax: 14 }),
  }),
  devil_wand: Object.freeze({
    catalogId: 'devil_wand',
    category: 'local_toy',
    stimulating: true,
    controlType: 'local',
    unsupportedReason: '双头小恶魔棒为本地型号，不支持无线遥控',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'cunt',
    passiveEffects: Object.freeze({ desireRate: 0, wetnessTargetBonus: 8, cuntSensBonus: 4 }),
    activeEffects: Object.freeze({desireRateMax:12,wetnessRateMax:18,wetnessTargetBonusMax:24,cuntSensRateMax:8,cuntSensBonusMax:10}),
  }),
  nipple_clamps: Object.freeze({
    catalogId: 'nipple_clamps',
    category: 'restraint_prop',
    stimulating: true,
    controlType: 'none',
    unsupportedReason: '乳夹没有遥控功能',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({ breastSensBonus: 18 }),
    activeEffects: null,
  }),
  tail_plug: Object.freeze({
    catalogId: 'tail_plug',
    category: 'restraint_prop',
    stimulating: true,
    controlType: 'none',
    unsupportedReason: '尾巴肛塞没有遥控功能',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({ buttFullnessFloor: 65 }),
    activeEffects: null,
  }),
  inflatable_plug: Object.freeze({
    catalogId: 'inflatable_plug',
    category: 'restraint_prop',
    stimulating: true,
    controlType: 'none',
    inflateUnsupported: false,
    unsupportedReason: '充气扩充塞使用手动充气入口，不支持无线遥控',
    functions: Object.freeze(['manual_inflation']),
    levelRange: Object.freeze({min:0,max:100}),
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({ buttFullnessFloor: 82, buttSorenessRate: 4 }),
    activeEffects: null,
  }),
  collar: Object.freeze({
    catalogId: 'collar',
    category: 'wearable_accessory',
    stimulating: false,
    controlType: 'none',
    unsupportedReason: '情趣项圈没有遥控功能',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({ lonelinessRate: 3 }),
    activeEffects: null,
  }),
  bell_collar: Object.freeze({
    catalogId: 'bell_collar',
    category: 'wearable_accessory',
    stimulating: false,
    controlType: 'none',
    unsupportedReason: '银铃牵引项圈没有遥控功能',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({ lonelinessRate: 4 }),
    activeEffects: null,
  }),
  lace_blindfold: Object.freeze({
    catalogId: 'lace_blindfold',
    category: 'wearable_accessory',
    stimulating: false,
    controlType: 'none',
    unsupportedReason: '蕾丝眼罩为佩戴辅助配件，不支持遥控',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({}),
    activeEffects: null,
  }),
  wrist_cuffs: Object.freeze({
    catalogId: 'wrist_cuffs',
    category: 'wearable_accessory',
    stimulating: false,
    controlType: 'none',
    unsupportedReason: '蕾丝束缚腕带为佩戴配件，不支持遥控',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({}),
    activeEffects: null,
  }),
  tail_ring: Object.freeze({
    catalogId: 'tail_ring',
    category: 'wearable_accessory',
    stimulating: false,
    controlType: 'none',
    unsupportedReason: '金属尾环为佩戴配件，不支持遥控',
    functions: Object.freeze([]),
    levelRange: null,
    modes: Object.freeze([]),
    requiresEquipped: true,
    stopOnSleep: true,
    stopOnRestart: true,
    passiveEffects: Object.freeze({}),
    activeEffects: null,
  }),
  pulse_plug: Object.freeze({
    catalogId: 'pulse_plug',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'butt',
    passiveEffects: Object.freeze({ desireRate: 0, wetnessTargetBonus: 4, buttFullnessFloor: 72, cuntSensBonus: 4 }),
    activeEffects: Object.freeze({ desireRateMax: 14, wetnessRateMax: 12, wetnessTargetBonusMax: 16, cuntSensRateMax: 6, cuntSensBonusMax: 8 }),
  }),
  suction_rose: Object.freeze({
    catalogId: 'suction_rose',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'cunt',
    passiveEffects: Object.freeze({ desireRate: 0, wetnessTargetBonus: 6, cuntSensBonus: 8 }),
    activeEffects: Object.freeze({ desireRateMax: 18, wetnessRateMax: 22, wetnessTargetBonusMax: 28, cuntSensRateMax: 12, cuntSensBonusMax: 16 }),
  }),
  nipple_sucker: Object.freeze({
    catalogId: 'nipple_sucker',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'breasts',
    passiveEffects: Object.freeze({ desireRate: 0, breastTargetBonus: 8, breastSensBonus: 10 }),
    activeEffects: Object.freeze({ desireRateMax: 11, breastRateMax: 14, breastTargetBonusMax: 20, breastSensRateMax: 14, breastSensBonusMax: 18 }),
  }),
  remote_tail_band: Object.freeze({
    catalogId: 'remote_tail_band',
    category: 'vibration_toy',
    stimulating: true,
    controlType: 'wireless',
    functions: Object.freeze(['vibration']),
    levelRange: Object.freeze({ min: 0, max: 100, unit: 'simulation_normalized' }),
    modes: Object.freeze(['constant', 'pulse', 'wave']),
    requiresEquipped: true,
    maxContinuousMs: 30 * 60 * 1000,
    defaultDurationMs: 10 * 60 * 1000,
    stopOnSleep: true,
    stopOnRestart: true,
    targetOrgan: 'tail',
    passiveEffects: Object.freeze({ desireRate: 0, wetnessTargetBonus: 4, cuntSensBonus: 4 }),
    activeEffects: Object.freeze({ desireRateMax: 12, wetnessRateMax: 10, wetnessTargetBonusMax: 14, cuntSensRateMax: 8, cuntSensBonusMax: 10 }),
  }),



})

export const TOY_CAPABILITIES = CAPABILITY_MAP

export function getEquipmentItem(catalogId) {
  const id = String(catalogId || '').trim()
  return EQUIPMENT_CATALOG.find((x) => x.id === id) || null
}

export function getToyCapabilities(catalogId) {
  const id = String(catalogId || '').trim()
  return CAPABILITY_MAP[id] || null
}

export function isWirelessRemoteSupported(catalogId) {
  const cap = getToyCapabilities(catalogId)
  return Boolean(cap && cap.controlType === 'wireless' && Array.isArray(cap.functions) && cap.functions.includes('vibration'))
}

export function isStimulatingEquipment(catalogId) {
  const cap = getToyCapabilities(catalogId)
  return Boolean(cap && cap.stimulating)
}

export function listWirelessCatalogIds() {
  return EQUIPMENT_CATALOG.filter((x) => isWirelessRemoteSupported(x.id)).map((x) => x.id)
}

export function normalizeRemoteMode(mode, catalogId) {
  const cap = getToyCapabilities(catalogId)
  const allowed = cap?.modes || []
  const m = String(mode || '').trim().toLowerCase()
  if (allowed.includes(m)) return m
  return allowed[0] || 'constant'
}

export function clampRemoteLevel(level, catalogId) {
  const cap = getToyCapabilities(catalogId)
  const lo = Number(cap?.levelRange?.min ?? 0)
  const hi = Number(cap?.levelRange?.max ?? 100)
  const v = Number(level)
  if (!Number.isFinite(v)) return 0
  return Math.max(lo, Math.min(hi, Math.round(v)))
}

export function isTimedVibrationSupported(id){const c=getToyCapabilities(id);return Boolean(c&&['wireless','local'].includes(c.controlType)&&c.functions?.includes('vibration')&&c.activeEffects)}
export function describeEquipmentEffect(id){const c=getToyCapabilities(id),e=EQUIPMENT_CATALOG.find(x=>x.id===id);if(!c)return e?.effect||'';const p=c.passiveEffects||{},a=c.activeEffects||{};if(id==='milk_pump')return '确认机器排乳后基础释放2 ml/min，受敏感度和库存限制；不自动运行';if(id==='inflatable_plug')return '手动充气0–100%；默认放气，胀满下限35–82，酸痛增速0–4/h；不支持无线遥控';if(isTimedVibrationSupported(id))return '佩戴被动：湿润目标+'+(p.wetnessTargetBonus||0)+'、局部敏感目标+'+(p.cuntSensBonus||p.breastSensBonus||0)+'；'+(c.controlType==='local'?'本地':'无线')+'开机后性欲最高+'+(Math.round(a.desireRateMax*Math.max(...(c.modes||[]).map(m=>REMOTE_MODES[m]?.rateFactor||1),1)*10)/10)+'/h，随强度/模式和实际运行时间结算；停止不再累积';if(id==='tail_ring')return '尾根敏感目标+18，屁股敏感目标+12；平滑逼近，不是立即加点';return e?.effect||''}
