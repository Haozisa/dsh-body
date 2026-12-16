import {createHash} from 'node:crypto'
import {isSleeping} from './temporal.js'
import {ensureToyChallenge,activeChallengeDevices,CHALLENGE_RULES} from './toy-challenge.js'
import {getEquipmentItem,getToyCapabilities} from './toy-catalog.js'
import {stopAllRemote} from './toy-control.js'
import {settle} from './engine.js'
import {releaseMilkVolume} from './lactation.js'
import {grantIntimacyGrowth} from './intimacy-growth.js'
import {recordCuntShift} from './cunt-feel.js'
import {eggPrompt} from './toy-egg-prompts.js'
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex')
function fail(code,message){throw Object.assign(Error(message),{code})}
export function gameplayRequest(input={},automatic=false){
 const commandId=String(input.commandId||'').trim(),action=String(input.action||'').trim()
 if(!commandId||commandId.length>160)fail('GAMEPLAY_COMMAND_ID_REQUIRED','缺少有效操作编号，请刷新后重试')
 if(!['edge','climax','tease_egg'].includes(action))fail('GAMEPLAY_INVALID_ACTION','无效的遥控互动类型')
 const request={action,commandId,toyId:String(input.toyId||''),sessionId:String(input.sessionId||''),round:input.round===undefined?null:Number(input.round),breakLock:input.breakLock===true}
 if(action!=='tease_egg'&&(!request.sessionId||!Number.isInteger(request.round)||request.round<0))fail('CHALLENGE_SESSION_REQUIRED','缺少当前挑战场次，请刷新面板')
 const requestHash=hash([request.action,request.toyId,request.sessionId,request.round,request.breakLock])
 return {gameplayOnly:true,gameplayAction:action,gameplayRequest:request,gameplayRequestHash:requestHash,eventId:'toy-action-'+hash(commandId).slice(0,40),automatic:automatic===true,source:'owner-panel'}
}
export function applyGameplayEvent(base,event,now){
 let state=structuredClone(base),q=ensureToyChallenge(state,now),r=event.gameplayRequest
 if(isSleeping(state,now))fail('BODY_SLEEPING','当前处于休眠时段，无法触发玩具互动')
 const active=activeChallengeDevices(state,now),locked=Date.parse(state.activeEffects?.edgingLockUntil||'')>now,oil=Date.parse(state.activeEffects?.aphroOilUntil||'')>now
 let record={at:new Date(now).toISOString(),kinds:[],orgasms:0,durationMin:0,toysUsed:[],toyInstances:[],thought:'',gameplayRequestHash:event.gameplayRequestHash,gameplayAction:r.action}
 if(r.action==='tease_egg'){
  const inst=(state.deviceInstances||[]).find(i=>i.catalogId===r.toyId),item=getEquipmentItem(r.toyId)
  if(!inst||!item||r.toyId==='milk_pump'||!(state.equipment||[]).includes(r.toyId)||!getToyCapabilities(r.toyId))fail('TOY_NOT_EQUIPPED','当前未拥有或佩戴该玩具')
  const prior=state.lastToyEggByInstance?.[inst.instanceId]
  if(prior!==undefined&&now-Number(prior)<CHALLENGE_RULES.eggCooldownMs)fail('TOY_EGG_COOLDOWN','刚刚互动过，请稍等片刻再试')
  const before={...state.body.cunt};state.desire=clamp(Number(state.desire||0)+6,0,100);state.body.cunt.wetness=clamp(Number(before.wetness||0)+8,0,100);state.body.cunt.sensitivity=clamp(Number(before.sensitivity||0)+4,0,100)
  recordCuntShift(state,before,state.body.cunt,{at:now,source:'toy_egg_'+r.toyId,eventId:event.eventId})
  const result={toyId:r.toyId,toyName:item.name,promptText:eggPrompt(r.toyId,item.name),at:new Date(now).toISOString(),eventId:event.eventId}
  state.lastToyEggEvent=result;state.lastToyEggByInstance={...state.lastToyEggByInstance,[inst.instanceId]:now}
  record={...record,kinds:['toy-interaction'],toysUsed:[r.toyId],toyInstances:[inst.instanceId],thought:'面板发起一次已确认的玩具捉弄：'+item.name,gameplayResult:result}
  return {state,record}
 }
 if(q.sessionId!==r.sessionId||q.round!==r.round)fail('CHALLENGE_SESSION_CONFLICT','挑战场次或轮次已变化，请刷新后重试')
 if(['completed','cancelled','idle'].includes(q.status))fail('CHALLENGE_ALREADY_FINISHED','本场挑战已结束，请重新启动设备')
 if((q.useSessionIds||[]).some(id=>state.confirmedUseSessionIds?.[id]))fail('CHALLENGE_ALREADY_RECORDED','该设备会话已由其他通道结算，不能再次结算')
 const participants=q.participants||[],toyNames=participants.map(x=>x.name).join('、'),useSessionIds=[...q.useSessionIds]
 if(r.action==='edge'){
  if(!active.length||q.meter<80||q.meter>98||q.pendingClimax)fail('CHALLENGE_EDGE_NOT_READY','需要正在运行的无线设备，且忍耐进度达到80%至98%')
  state=stopAllRemote(state,now,{reason:'edging_stop'}).state;q=ensureToyChallenge(state,now)
  const stats={edges:0,maxCombo:0,currentCombo:0,forcedClimaxes:0,...state.edgingStats};stats.edges++;stats.currentCombo++;stats.maxCombo=Math.max(stats.maxCombo,stats.currentCombo);state.edgingStats=stats
  const mult=oil?2:1,before={...state.body.cunt};state.desire=clamp(Number(state.desire||0)+10*mult,0,100);state.body.cunt.wetness=clamp(Number(before.wetness||0)+12*mult,0,100);state.body.cunt.sensitivity=clamp(Number(before.sensitivity||0)+6*mult,0,100)
  recordCuntShift(state,before,state.body.cunt,{at:now,source:'remote_edging',eventId:event.eventId});const growth=grantIntimacyGrowth(state,1.2*mult,now)
  q.meter=54;q.round++;q.status='paused';q.lastAt=now
  const result={kind:'edge',combo:stats.currentCombo,toyNames,aphroOn:oil,growth,at:new Date(now).toISOString(),eventId:event.eventId};state.lastEdgingEvent=result
  record={...record,kinds:['toy-edge'],toysUsed:active.map(x=>x.catalogId),toyInstances:active.map(x=>x.instanceId),sourceUseSessionIds:useSessionIds,thought:'在已达到的忍耐边缘停止设备；连击'+stats.currentCombo,gameplayResult:result}
  return {state,record}
 }
 if(locked){if(!r.breakLock||q.meter<98||!active.length)fail('CHALLENGE_LOCKED','封条仍有效；达到98%后需明确撕开封条才能释放')}
 else if(r.breakLock)fail('CHALLENGE_NO_LOCK','当前没有有效封条，不能获得撕条加成')
 else if(q.meter<100||!q.pendingClimax)fail('CHALLENGE_RELEASE_NOT_READY','忍耐进度尚未达到释放条件')
 const stats={edges:0,maxCombo:0,currentCombo:0,forcedClimaxes:0,...state.edgingStats},combo=stats.currentCombo||0,mult=(locked?2:1)*(oil?1.4:1)*(1+Math.min(.8,combo*.2)),durationMs=Math.max(0,q.elapsedMs)
 const actualEndedAt=q.pendingClimax?.at||now
 state=stopAllRemote(state,now,{reason:'edging_climax'}).state
 const released=settle(state,{kinds:['selfplay'],toyRemoteOnly:true,durationMs,orgasms:1,intensity:3,toysUsed:participants.map(x=>x.catalogId),toyInstances:participants.map(x=>x.instanceId),useSessionIds,skipLactation:true,eventId:event.eventId,at:now},now);state=released.state
 let lactationRelease=null
 if(state.body.lactation?.active&&Number(state.body.lactation.milkVolume)>12){const releasingIds=q.pendingClimax?.devices||active.map(x=>x.catalogId);lactationRelease=releaseMilkVolume(state,{volumeMl:Number(state.body.lactation.milkVolume)*(releasingIds.includes('nipple_sucker') ? .65 : .35),action:'spray'},now)}
 if(locked)state.activeEffects={...state.activeEffects,edgingLockUntil:null}
 state.edgingStats={...stats,forcedClimaxes:stats.forcedClimaxes+1,currentCombo:0};state.stats.remoteClimaxes=Number(state.stats.remoteClimaxes||0)+1
 state.afterglowUntil=new Date(now+90*60000).toISOString();state.vitals.fatigue=clamp(Number(state.vitals.fatigue||0)+18,0,100);state.body.cunt.wetness=clamp(Number(state.body.cunt.wetness||0)+25,0,100)
 const result={kind:'climax',combo,wasLocked:locked,squirtMl:Math.round(32*mult),milkSprayMl:lactationRelease?.releasedMl||0,toyNames,durationMs,at:new Date(now).toISOString(),eventId:event.eventId}
 state.lastEdgingEvent=result;state.toyChallenge={...q,meter:0,status:'completed',pendingClimax:null,lastAt:now,completedAt:now,releaseEventId:event.eventId}
 record={...released.record,...record,kinds:['toy-remote'],orgasms:1,durationMin:durationMs/60000,durationMs,toysUsed:participants.map(x=>x.catalogId),toyInstances:participants.map(x=>x.instanceId),useSessionIds,toyRemoteOnly:true,actualEndedAt:new Date(actualEndedAt).toISOString(),thought:'无线设备挑战完成；'+toyNames+'；模拟释放量'+result.squirtMl+'ml',...(lactationRelease?{lactationRelease}:{}),gameplayResult:result}
 return {state,record}
}
