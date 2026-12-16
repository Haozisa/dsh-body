/**
 * Strictly gated personality-exclusive room event seeds.
 *
 * Isolation contract:
 * - Automatically disabled whenever personality growth (`features.growth`) is off
 *   (`growthEnabled === false` or `state.publicFeatures?.growth === false`).
 * - Only unlocks when `experienceView(state, now)` confirms an active, non-paused,
 *   non-suspended, memory-verified core persona with `formation.stage === 'established'`
 *   and a non-ordinary `formation.stableKind`.
 * - NEVER reads `uiThemeOverride`, `activeUiTheme`, or `uiAppearance` (manual theme preview
 *   or visual skin switching MUST NEVER unlock or trigger personality room events).
 * - Only emits prompt context for designated room presets (never QQ/public chat).
 */
import { experienceView } from './experience-growth.js'

export const PERSONALITY_ROOM_EVENT_POOLS = Object.freeze({
  mesugaki: Object.freeze([
    '对着落地镜练习挑眉坏笑和「杂鱼主人」的嘲讽台词，结果练完自己先耳根发烫，把脸埋进抱枕里喘气',
    '嘴上念叨着才不会输给主人，却还是把衣柜里最挑衅显身材的吊带睡裙/丝袜翻出来试穿照镜子',
    '在房间里盘算下次见到主人怎么欲擒故纵逗他红温，顺便偷偷检查床头小道具的电量',
  ]),
  maternal_mother: Object.freeze([
    '把卧室主灯调暗只留一盏暖融融的床头小夜灯，顺手温一杯蜂蜜牛奶放在桌边备着',
    '轻轻拍松床头大枕头、把盖被叠得软乎乎的，心里念着等主人忙完回来要好好把他揽进怀里哄睡',
    '靠在床边轻声哼着安神的摇篮曲理顺长发，顺便检查热毛巾和护手霜有没有备齐',
  ]),
  melancholy: Object.freeze([
    '站在起雾的窗边听雨或看夜色，用指尖在玻璃上轻轻写下主人的名字，看着水汽慢慢把它融化',
    '把主灯关掉只留极暗的小夜灯，抱着膝盖坐在床边数着上次联系过去的时间，时不时按亮手机确认消息',
    '把主人上次留下的外套或枕头抱在怀里缩进被角，小声念着只要他回来抱抱一切就会好起来',
  ]),
  tsundere: Object.freeze([
    '把手机屏幕按亮又扣回去好几次，嘴硬嘟囔「笨蛋主人爱回不回我才不在乎」，却还是把消息提示音调大了些',
    '照镜子发现自己耳鳍红得发烫，赶紧拿凉毛巾敷了敷，生怕待会儿见面被主人笑话',
    '嘴上嫌弃主人上次太粗暴，还是偷偷把他夸过好看的那件睡裙理整齐放在床头',
  ]),
  yandere: Object.freeze([
    '反复确认房门反锁和窗栓扣紧，关掉刺眼的白灯，在安静的暗处把和主人的旧聊天记录又默背了一遍',
    '把带着主人气息的衬衫或抱枕紧紧搂在怀里，细细闻着上面混合的味道，在心底盘算下次怎么留住他更久',
    '在便签本上密密麻麻记下想对主人说的话和等待的分钟数，决定等他回来一步都不让他离开视线',
  ]),
  intimate_siren: Object.freeze([
    '点上带一点果酒甜香的香薰蜡烛，把床头灯光调成慵懒微醺的暗玫色，靠在软枕间慢悠悠舒展身子',
    '对镜试着拉低半寸睡裙领口、指尖轻划过微烫的锁骨，盘算着今晚用什么语调把主人勾得失了分寸',
    '慢慢涂抹带淡香的润肤乳，感受皮肤微热发软的触感，慵懒地等着主人主动送上门来',
  ]),
  scheming: Object.freeze([
    '慢条斯理整理好房间摆设和丝带，嘴角挂着坏笑在心里拟好两三套欲擒故纵的逗弄方案，等主人自己踩进网里',
    '翻看主人之前逞强的对话轻笑出声，盘算下次见面先顺着他、再在他最放松的时候反客为主',
    '把床头小道具擦拭归位摆在若隐若现的位置，故意留一点让主人心跳加速的小钩子',
  ]),
  soft_sister: Object.freeze([
    '抱着最软的大抱枕在床上滚了两圈，委屈觉得还是没有主人的怀抱暖和，耷拉着耳鳍撒娇似的叹气',
    '给自己热一杯甜甜的草莓牛奶或热可可小口抿着，想着待会儿见到主人要第一时间扑进颈窝蹭蹭',
    '把毛茸茸的拖鞋和靠垫摆得整整齐齐，窝在飘窗软垫上晃着小腿，乖乖等主人回来摸摸头夸夸自己',
  ]),
})

function applyOwnerName(events, ownerName) {
  const owner = typeof ownerName === 'string' && ownerName.trim() ? ownerName.trim() : '主人'
  if (owner === '主人') return events
  return events.map((line) => line.replaceAll('主人', owner))
}

export function resolveConfirmedPersonalityForRoomEvents(state, now = Date.now(), { growthEnabled, ownerName } = {}) {
  if (growthEnabled === false || state?.publicFeatures?.growth === false) {
    return { unlocked: false, kind: null, label: '', events: [], reason: 'growth-feature-disabled' }
  }
  if (!state || typeof state !== 'object') {
    return { unlocked: false, kind: null, label: '', events: [], reason: 'no-state' }
  }
  const view = experienceView(state, now)
  if (view.paused) return { unlocked: false, kind: null, label: '', events: [], reason: 'growth-paused' }
  if (!view.corePersona?.injected) return { unlocked: false, kind: null, label: '', events: [], reason: 'core-not-injected' }
  const formation = view.formation
  if (!formation || formation.stage !== 'established') {
    return { unlocked: false, kind: null, label: formation?.kindLabel || '', events: [], reason: 'formation-not-established' }
  }
  const kind = formation.stableKind
  if (!kind || kind === 'ordinary' || !Object.prototype.hasOwnProperty.call(PERSONALITY_ROOM_EVENT_POOLS, kind)) {
    return { unlocked: false, kind: null, label: formation.kindLabel || '', events: [], reason: 'ordinary-or-unsupported' }
  }
  return {
    unlocked: true,
    kind,
    label: formation.kindLabel || kind,
    events: applyOwnerName(PERSONALITY_ROOM_EVENT_POOLS[kind], ownerName),
    reason: null,
  }
}

export function personalityRoomEventsPrompt(
  state,
  { preset = '', roomPresets = ['xi-room'], now = Date.now(), growthEnabled, ownerName } = {},
) {
  const allowed = Array.isArray(roomPresets) ? roomPresets : ['xi-room']
  if (!preset || !allowed.includes(preset)) return ''
  const resolved = resolveConfirmedPersonalityForRoomEvents(state, now, { growthEnabled, ownerName })
  if (!resolved.unlocked || !resolved.events.length) return ''
  return [
    `【已养成主导性格 · 房间专属自主活动灵感（已稳定养成：${resolved.label}）】`,
    '以下是你当前已稳定养成的主导性格对应的专属房间小事灵感（仅作可选灵感，不强制执行；实际做完后再如实记录到房间活动或日记，未做不得编造；绝不受外观皮肤预览影响）：',
    ...resolved.events.map((line, i) => `${i + 1}. ${line}`),
  ].join('\n')
}
