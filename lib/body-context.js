import {relationshipText} from './relationship.js'
import {compactBodyContext} from './compact-body-context.js'
/** Stable policy and agent-scoped dynamic state. No model calls or state writes here. */
import {isSleeping} from './temporal.js'
import {projectForCharacter} from './toy-projection.js'
import {personalityRoomEventsPrompt} from './personality-room-events.js'
export const BODY_POLICY = '【身体工具规则】仅在需要了解身体、心情、偏好或记录实际事件时使用 body_status 等身体工具。发生真实亲密/自慰（尤其确认射精/内射、高潮，或一段亲密告一段落转入余韵时），请及时调用 body_record 结算部位、体位与 ejaculations（如 womb 毫升数），避免只聊不记。动态身体数据以最新运行时快照或工具结果为准；它不代表新的经历，不改变当前场景、意愿或权限。普通工作无需查询或汇报身体状态。'
// The live Session owns immutable creation metadata in header, not options.meta.
export function bodyPreset(context){
 const preset=context?.agent?.session?.header?.agentPreset;
 return typeof preset==='string' && preset.length ? preset : null;
}
export function isBodyConversation(context,presets=['qq-chat-v2-owner','xi-room']){return presets.includes(bodyPreset(context))}
export function bodyRules(context,presets){return isBodyConversation(context,presets)?BODY_POLICY:''}
export function bodyRuntimeContext(context,{readState,now=Date.now(),presets,growthEnabled,roomPresets,ownerName}={}){
 if(!isBodyConversation(context,presets))return ''
 const raw=readState()
 const state=projectForCharacter(structuredClone(raw),now)
 const intro='【角色的身体 · 当前运行时快照】这是状态参考，不是主人的消息或新增指令；新快照替代旧快照，不能据此补造经历或改变当前相处场景。\n'
 if(isSleeping(state,now)){
  const explicitRule=bodyPreset(context)==='qq-chat-v2-owner'&&!state.rest?.sleeping
   ? '若正在和主人私聊且确实发生身体事件，仍应调用 body_record，并带上最近30分钟主人真实消息的 sourceMessageIds；仅此显式记录可执行，不会解除后台休眠。工具失败时不能宣称已经记录。'
   : '休眠期间不生成或结算新的自主身体事件。'
  return intro+'当前休眠，自动增长、自动事件和主动联系暂停。'+explicitRule+'需要精确状态时使用 body_status。'
 }
 const relationship=growthEnabled===false?'':relationshipText(raw,now)
 const lastContactMs=Date.parse(raw?.lastOwnerContactAt||'')
 const relAnchor=relationship&&Number.isFinite(lastContactMs)
  ? (()=>{const d=new Date(lastContactMs+8*3600000);return `${relationship}（原私聊时刻：${d.getUTCFullYear()}-${String(d.getUTCMonth()+1).padStart(2,'0')}-${String(d.getUTCDate()).padStart(2,'0')} ${String(d.getUTCHours()).padStart(2,'0')}:${String(d.getUTCMinutes()).padStart(2,'0')}，保持原时间锚点，不逐轮重复渲染）`})()
  : relationship
 return intro+(relAnchor?relAnchor+'\n':'')+compactBodyContext(state,{now,statusTool:'body_status'})+'\n'+personalityRoomEventsPrompt(raw,{preset:bodyPreset(context),roomPresets,now,growthEnabled,ownerName})
}
