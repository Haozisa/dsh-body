import {ensureToyState,findInstance,defaultRuntimeFor} from './toy-state.js'
import {isSleeping} from './temporal.js'
import {phaseOf} from './engine.js'
/** Owner-panel/manual operation; never accepted by the wireless endpoint. */
export function executeManualInflation(state,input={},now=Date.now()){
 const next=ensureToyState(structuredClone(state||{}),now),commandId=String(input.commandId||'').trim(),level=Number(input.level)
 if(!commandId||commandId.length>160||!Number.isFinite(level)||level<0||level>100)return {ok:false,code:'INFLATION_INVALID_INPUT',error:'需要有效操作ID和0–100的充气档位',state}
 const inst=findInstance(next,input);if(!inst||inst.catalogId!=='inflatable_plug'||input.action!=='set_inflation')return {ok:false,code:'INFLATION_NOT_OWNED',error:'未找到已拥有的充气扩充塞',state}
 const requestHash=JSON.stringify(['manual-inflation',inst.instanceId,level]),old=(next.remoteCommands||[]).find(x=>x.commandId===commandId)
 if(old)return old.requestHash===requestHash?{ok:true,duplicate:true,state,receipt:old.receipt}:{ok:false,code:'REMOTE_COMMAND_CONFLICT',error:'操作ID与原参数冲突',state}
 const rt=next.deviceRuntime[inst.instanceId]||defaultRuntimeFor(inst)
 if(input.expectedRevision!==undefined&&Number(input.expectedRevision)!==Number(rt.revision))return {ok:false,code:'REMOTE_REVISION_CONFLICT',error:'设备状态已变化，请刷新后再操作',state}
 if(level>0&&(isSleeping(next,now)||!next.equipment.includes(inst.catalogId)))return {ok:false,code:isSleeping(next,now)?'BODY_SLEEPING':'TOY_NOT_EQUIPPED',error:'请在清醒且已佩戴时调节充气；放气始终可用',state}
 rt.inflationLevel=level;rt.revision=(Number(rt.revision)||0)+1;rt.lastChangedAt=now;next.deviceRuntime[inst.instanceId]=rt
 if(next.equipment.includes(inst.catalogId))next.body.butt.fullness=35+47*level/100
 const eventId='manual-inflation-'+commandId;next.toyEvents=[...(next.toyEvents||[]),{eventId,kind:'toy_use_completed',sessionId:eventId,instanceId:inst.instanceId,catalogId:inst.catalogId,catalogName:inst.name,durationMs:0,durationMin:0,peakLevel:level,avgLevel:level,modesUsed:['manual_inflation'],endReason:'inflation',endedAt:new Date(now).toISOString(),sourceEvidenceIds:[commandId],consumerReceipts:{body:'committed',memory:'pending',room:'pending',qqReaction:'not_requested'}}].slice(-100)
 const receipt={commandId,channel:'manual',catalogId:inst.catalogId,instanceId:inst.instanceId,action:'set_inflation',newRevision:rt.revision,runtime:{...rt},meaning:'software_state_committed_not_model_reaction_or_unobserved_outcome'};next.remoteCommands=[...(next.remoteCommands||[]),{commandId,requestHash,at:new Date(now).toISOString(),receipt}].slice(-300);next.phase=phaseOf(next).id
 return {ok:true,duplicate:false,state:next,receipt}
}
