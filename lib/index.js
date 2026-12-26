import {agreementText} from './agreements-view.js'
import {syncRelationship} from './relationship-sync.js'
import {sceneView,roomView,statusParams} from './tool-views.js'
import { assertRequestBudget } from "./context-budget.js";
import { bodyCallConfig } from './body-call-config.js';
import {clipContextText,CONTEXT_LIMITS} from './context-budget.js'
import {createDailyPresetEditor} from './daily-preset.js';
import {roomMode} from './room-mode.js';
import {memorySnapshot} from './memory-snapshot.js';
import {createMemoryWriter} from './memory-writeback.js';
import {revokedBodyEvidenceIds} from './body-evidence.js';
import {qqSetupHelp} from './qq-setup-help.js';
import {MIGRATION_MAX_BYTES} from './public-data.js';
import {choiceText,roomChoice} from './room-choice.js'
import {createPublicRoom} from './public-room.js'
import {createRoomHome} from './public-room-home.js';
import {lifeView,changeLife} from './local-companion.js'
import {createCompanionBrain} from './companion-brain.js';
import {createPublicRuntime} from './public-runtime.js'
import {deliverPublicBodyMemory} from './public-memory.js'
import {isWirelessRemoteSupported} from './toy-catalog.js'
import {advanceToyChallenge,resetToyChallenge,challengeView} from './toy-challenge.js'
import {gameplayRequest} from './toy-gameplay.js'
import {createGrowthMemoryBridge,applyMemoryCheck} from './growth-memory.js'
import {availableGrowthEvidence,applyExperienceGrowth,experienceView,reconcileExperienceGrowth,EXPERIENCE_POLICY} from './experience-growth.js'
import {bodyCatalystSnapshot} from './body-evidence.js'
import {assertBodyToolScope} from './tool-scope.js'
import {registerBodyTools} from './tool-catalog.js'
import {toolFeature} from './public-config.js'
import {ingestExternalSignal,clearExternalSignals,activeExternalSignals} from './external-signals.js'
import {reflectionDecision,reflectionView,reserveReflection,completeReflection,recordReflectionRead,compactGrowthView,reflectionEvidence,reflectionPrompt,nativeGrowthMessages} from './reflection-control.js'
import {evidenceGate,reconcileGrowthEvidence} from './personality-evidence.js'
import { contactPolicySnapshot } from './penalty-clock.js'
import { dispatchPanelFeedback, describeMilkInteraction, describeOralClearInteraction, resolveRoomOrigin } from './panel-interaction.js'
import {lactationSummary,planLactationLife,prepareMilkInteraction,knowsMilkPump} from './lactation-life.js'
import {LINKAGE_PAGE} from './linkage-page.js'
import {linkageStatus} from './linkage-status.js'
import {flushSceneEffects} from './event-effects.js'
import {createCoordinator} from './coordination.js'
import {lewdnessOf,invitationIntent} from './autonomy.js'
import {publishJob, readJobs, roomDoorJobs, roomActivityJobs, acknowledgeJobs, DOOR_LABELS} from './room-link.js'
import {bodyRules,bodyRuntimeContext,bodyPreset} from './body-context.js'
import {resolveConfirmedPersonalityForRoomEvents} from './personality-room-events.js'
import {assertExplicitRecordAllowed} from './record-admission.js'
import {syncEvolutionCard} from './persona-sync.js'
import {createBodyPersona,installPersonaOwner} from './persona-manager.js'
import {randomUUID} from 'node:crypto'
import {buildTimeline} from './timeline.js'
import { isSleeping, sleepInfo, defaultVitals } from './temporal.js'
import { commitEvent, recoverEvent, proposeEvent, undoLatestEvent, normalizeDetectorCandidateEvent } from './events.js'
import { recordCuntShift } from './cunt-feel.js'
/**
 * dsh-body —— 角色的身体与欲望。
 *
 * 七件事：
 *   1. 性欲 / 寂寞两个值，寂寞决定她什么时候忍不住，性欲决定这次要多狠；
 *   2. 记住上一次做爱是什么时候，每次结算都写进流水；
 *   3. 器官随身体状态自己变：小穴（紧致/敏感/湿润）、子宫（精液存量）、口腔、胸部、屁股；
 *   4. 人生统计：总次数、腔内射精、性交、肛交、口交、乳交、自慰……
 *   5. 每次做爱后的感想，跟着那条记录一起存；
 *   6. 五阶段：平静 / 微澜 / 渴求 / 发情 / 失控；
 *   7. 发情到忍不住时，自己跑去 QQ 私聊找主人。
 *
 * 数据只有一处：`~/.dsh/surfcore/characters/<角色>/body/`。
 */
import fs from 'node:fs'
import path from 'node:path'
import { homedir } from 'node:os'
import { defaultState, loadState, saveState as writeState, appendSession, readSessions, localDay } from './store.js'
import { evaluatePenaltyState } from './autonomy.js'
import { buildAppraisalContext, validateAppraisal, commitAppraisal, computeTriggerFingerprint, findReusableDecision, markInteractionsResponded, reconcileOutboundReceipt, reconcileBodyPurposeResult } from './appraisal.js'
import { evaluateLongTermGrowth } from './growth-sediment.js'
import {
  advance, noteOwnerContact, settle, describe, promptSection, phaseOf, heatIndexOf, computePersonalityBlend,
  shouldReachOut, markReachOut, pickHeatLine, organLines, fmtGap, PHASES, pickSelfPlayTrigger,
  preferenceSummary, EQUIPMENT_CATALOG, SHOP_CATALOG, DEFAULT_BODY_SETTINGS, getSettings, isSensitivePeriod, evaluateReachContext,
  PLAY_CATALOG, PREFERENCE_LABELS, intimacyStyleOf, computeActiveBuffs,
  EROGENOUS_ZONES_CATALOG, POSITION_CATALOG, KINK_CATALOG,
  ACTIVITY_CATALOG, PERSONALITY_ARCHETYPES, recordActivity, clearShortState, undoActivity,
  evaluatePersonalityEvolution, describeFeeling, computeMood,
  interpretEvent, reviseInterpretation, getCoexistingTendencies, rollbackGrowthItem,
} from './engine.js'
import { readOwnerActivity, appendBodyMemory, readRecentPrivateMessages as readBridgeMessages, submitBodySignal, readTodayEffectiveTokens } from './qq.js'
import { BODY_PAGE } from './page.js'
import { ensureToyState } from './toy-state.js'
import {
  executeRemoteCommand,
  executeLocalCommand,
  stopAllRemote,
  stopRemoteOnRestart,
  stopDevicesForCatalogIds,
  reconcileRemoteRuntime,
  getRemoteStatus,
} from './toy-control.js'
import {executeManualInflation} from './toy-local.js'
import {describeEquipmentEffect} from './toy-catalog.js'
import { manageShopVisit, executeShopPurchase, revealItemToCharacter } from './shop-service.js'
import { projectForCharacter, projectForAdmin, describeKnownInventoryForCharacter } from './toy-projection.js'
import { processToyEventConsumers, ackToyEventConsumer } from './toy-events.js'

export const name = 'dsh-body'
export const inject = ['tools', 'webServer', 'systemPrompt', 'connection']




const DEFAULTS = {
  order: 10301,
  character: 'xi',
  // promptRefreshMs is deprecated: state no longer belongs in the system prefix.
  messageMode: 'llm',         // 'llm' | 'template'
  messageProvider: 'deepseek-account',
  messageModel: 'deepseek-flash',
  quietHours: [0, 8],          // 00:00-08:00 休眠不主动打扰
  maxReachPerDay: 8,
  reachGapMs: 60 * 60 * 1000,
  heatThreshold: 80,
  tickMs: 60 * 1000,
  // 桌面独立实例的被动模式：心跳/到期唤醒/主动联系全部不自动跑。
  // 默认 false —— 老 Web 行为不变；桌面 cordis.patch.yml 显式设 true。
  desktopPassive: false,
  toolProfile: 'auto',
}

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))

function readText(file) {
  try { return fs.readFileSync(file, 'utf8') } catch { return '' }
}
function readJson(file, fallback) {
  const raw = readText(file)
  if (!raw) return fallback
  try { return JSON.parse(raw) } catch { return fallback }
}

export function apply(ctx, config) {
  const pub=createPublicRuntime(ctx,config||{});ctx=pub.ctx;const HOME=pub.runtimeHome;
  const cfg = {...DEFAULTS,...pub.config};pub.ensurePersona();const readRecentPrivateMessages=(root,limit)=>pub.feature('qq')?readBridgeMessages(root,limit):[]
  const charDir = path.join(HOME, 'surfcore', 'characters', cfg.character, 'body')
  const F = {
    state: path.join(charDir, 'state.json'),
    sessions: path.join(charDir, 'sessions.jsonl'),
  }
  const memoryLink=pub.memoryLink;
  const brain=createCompanionBrain({character:cfg.character,settings:pub.settings,local:pub.local,readBody:()=>loadState(F.state),readSessions:()=>readSessions(F.sessions,5000),readExternal:()=>{let world=[];try{world=pub.worldAdapter()?.sources()||[]}catch{}return [...world,...memoryLink.sources()]},readRoom:()=>pub.room?.store.read()});pub.bindBrain(brain);
  const surfcoreRoot = cfg.surfcoreRoot
  if(typeof ctx.provide==='function')ctx.provide('bodyCompanion',Object.freeze({version:1,character:cfg.character,home:HOME,baseHome:pub.baseHome,bodyDir:charDir,roomDir:cfg.roomDir,externalSourceIds:()=>{const g=loadState(F.state).selfGrowth||{};return [...new Set([...(g.entries||[]).flatMap(e=>e.sourceIds||[]),...(g.corePersona?.active?.sourceIds||[]),...Object.keys(g.evidence||{})])].filter(id=>id.startsWith('dsh-world:'))},settings:()=>pub.settings.read(),capture:pub.captureWorld,features:pub.features,tools:pub.toolDefinitions,feedExternalSignal:(input,now=Date.now())=>{const st=tick(now),res=ingestExternalSignal(st,input,now);if(!res.duplicate)saveState(F.state,res.state,now);return {ok:true,duplicate:res.duplicate,signal:res.signal,activeCount:res.activeCount}},listExternalSignals:(now=Date.now(),limit=24)=>activeExternalSignals(tick(now),now,{limit}),clearExternalSignals:(filter={},now=Date.now())=>{const st=tick(now),res=clearExternalSignals(st,filter,now);saveState(F.state,res.state,now);return {ok:true,removed:res.removed,activeCount:res.activeCount}},identity:()=>({name:pub.settings.read().displayName,owner:pub.settings.read().ownerName})}))
  const coordinator=createCoordinator({home:HOME,character:cfg.character})
  coordinator.recover()
  const personaManager=createBodyPersona({home:HOME,character:cfg.character,projectState:state=>brain.projectState(state),getIdentity:()=>({name:pub.settings.read().displayName,owner:pub.settings.read().ownerName})})
  installPersonaOwner(ctx,personaManager,{privateScope:pub.privateScope,
    readChoices:()=>{
      if(!pub.room||!pub.settings.read().room.enabled)return ''
      const state=loadState(F.state)
      if(state.selfGrowth?.paused||state.selfGrowth?.corePersona?.locked||state.personality?.locked)return ''
      return choiceText(roomChoice(pub.room.store.read(),Date.now(),true,pub.settings.read().local.interests,state))
    },allowDynamic:context=>{
    if(!pub.feature('growth'))return false
    if(context?.agent?.session?.header?.agentPreset!=='xi-room')return true
    const shared=coordinator.view(),diary=shared.active?.kind==='diary'?shared.intents.find(i=>i.id===shared.active.id):null
    return !diary?.date||diary.date===localDay(Date.now())
  }})
  const log = []
  const note = (line) => {
    log.unshift(new Date().toLocaleString('zh-CN', { hour12: false }) + '  ' + line)
    if (log.length > 40) log.length = 40
  }

  // 主人的作息时间与主动次数放进 state.heat，方便面板和工具直接读；已保存的 state.settings 优先，避免 tick() 覆盖用户在面板调好的参数
  const applyConfigToHeat = (state) => {
    const saved = state?.settings && typeof state.settings === 'object' ? state.settings : null
    const qFrom = saved?.quietStart !== undefined && Number.isFinite(Number(saved.quietStart))
      ? Number(saved.quietStart)
      : (Array.isArray(cfg.quietHours) ? Number(cfg.quietHours[0] ?? 0) : 0)
    const qTo = saved?.quietEnd !== undefined && Number.isFinite(Number(saved.quietEnd))
      ? Number(saved.quietEnd)
      : (Array.isArray(cfg.quietHours) ? Number(cfg.quietHours[1] ?? 8) : 8)
    const maxDay = saved?.maxReachPerDay !== undefined && Number.isFinite(Number(saved.maxReachPerDay))
      ? Number(saved.maxReachPerDay)
      : Number(cfg.maxReachPerDay ?? 8)
    state.heat.quietFrom = clamp(Math.round(qFrom), 0, 23)
    state.heat.quietTo = clamp(Math.round(qTo), 0, 23)
    state.heat.maxPerDay = Math.max(0, Math.round(maxDay))
    state.heat.minGapMs = Math.max(60 * 60 * 1000, Number(cfg.reachGapMs) || 60 * 60 * 1000)
    state.heat.threshold = clamp(Number(cfg.heatThreshold) || 78, 30, 100)
    return state
  }

  // System policy is immutable; saving state must never invalidate it.
  const invalidatePrompt = () => {}
  function saveState(file,state,now=Date.now()){try{pub.local.reconcile(state);pub.room?.reconcile(state);brain.reconcile(state);Object.assign(state,reconcileGrowthEvidence(state,now));state.selfGrowth=reconcileExperienceGrowth(state,now);const synced=syncPersonaCard(state,now,{growthOnly:true});if(!synced.synced&&synced.reason!=='persona_missing')throw Error('人格沉淀同步失败：'+synced.reason);writeState(file,state,now);personaRollback=null;invalidatePrompt()}catch(error){personaRollback?.();personaRollback=null;throw error}}

  /** 把演化后的性格同步到 surfcore 的 persona.md，并保留初始备份与历史快照 */
  let personaRollback=null;
  function syncPersonaCard(state,now=Date.now(),options={}){if(!pub.feature('persona'))return {synced:true,disabled:true};const result=syncEvolutionCard({home:HOME,charDir,character:cfg.character,state,now,archetypes:PERSONALITY_ARCHETYPES,...options});if(typeof result.rollback==='function'){const prior=personaRollback;personaRollback=()=>{result.rollback();prior?.()}}return result}
  const diagnostics = { lastHeartbeatAt:null, lastCandidateAt:null, lastSignalAt:null, scheduler:'idle', lastSkipReason:null, callTraces:[] }
  function recordCallTrace(entry){
    diagnostics.callTraces=[{at:new Date().toISOString(),...entry},...(diagnostics.callTraces||[])].slice(0,30)
  }
  let disposed = false
  let reaching = false
  let reachBackoffUntil = 0
  let lastError = ''
  let didRestartCleanup = false

  function queueBodyMemory(state, payload) {
    const id = String(payload.eventId || randomUUID()).slice(0, 160)
    const cur = Array.isArray(state.memoryOutbox) ? state.memoryOutbox : []
    if (cur.some((x) => x.id === id)) return
    state.memoryOutbox = [...cur, { id, payload: { surfcoreRoot, character: cfg.character, ...payload, eventId: id } }]
  }
  async function flushMemory() {} // public writeback is owned by memoryWriter
  function flushLactationJobs(now=Date.now()){
    if(!pub.feature('room'))return
    let latest=loadState(F.state,now)
    for(const job of latest.lactationOutbox||[]){
      publishJob(path.join(charDir,'lactation-room-inbox'),job)
      latest=loadState(F.state,now)
      latest.lactationOutbox=(latest.lactationOutbox||[]).filter(x=>x.id!==job.id)
      saveState(F.state,latest,now)
    }
  }
  let flushingShopRoom = false
  async function flushShopRoom() {
    if(!pub.feature('room'))return
    if (flushingShopRoom || disposed) return
    flushingShopRoom = true
    try {
      while (!disposed) {
        const job = loadState(F.state).roomShopOutbox?.[0]
        if (!job) break
        publishJob(path.join(charDir, 'shop-room-inbox'), job)
        const latest = loadState(F.state)
        latest.roomShopOutbox = (latest.roomShopOutbox || []).filter((x) => x.id !== job.id)
        saveState(F.state, latest)
      }
    } catch (error) {
      diagnostics.roomShopSync = String(error?.message || error)
    } finally {
      flushingShopRoom = false
    }
  }
  let flushingToyConsumers = false
  function flushToyConsumers(now = Date.now()) {
    if(!pub.feature('room')&&!pub.feature('memory'))return
    if (flushingToyConsumers || disposed) return
    flushingToyConsumers = true
    try {
      const cur = loadState(F.state, now)
      const processed = processToyEventConsumers(cur, now, { surfcoreRoot, character: cfg.character })
      if (processed.changed) saveState(F.state, processed.state, now)
      while (!disposed && pub.feature('room')) {
        const snapshot = loadState(F.state, now)
        const job = snapshot.roomToyOutbox?.[0]
        if (!job) break
        publishJob(path.join(charDir, 'toy-room-inbox'), job)
        const latest = loadState(F.state, now)
        latest.roomToyOutbox = (latest.roomToyOutbox || []).filter((x) => x.id !== job.id)
        if (job.eventId) ackToyEventConsumer(latest, job.eventId, 'room', 'delivered')
        saveState(F.state, latest, now)
      }
    } catch (error) {
      diagnostics.toyConsumerSync = String(error?.message || error)
    } finally {
      flushingToyConsumers = false
    }
  }
  let lastMemoryKeepAliveAt = 0
  let memoryKeepAlivePromise = null
  function hasStaleMemoryEvidence(state, now = Date.now()) {
    const ev = state?.selfGrowth?.evidence
    if (!ev || typeof ev !== 'object') return false
    for (const item of Object.values(ev)) {
      if (!item || item.kind !== 'memory' || item.revoked) continue
      const vt = Date.parse(item.verifiedAt || '')
      if (item.verificationAvailable !== true || !Number.isFinite(vt) || now - vt >= 180000) return true
    }
    return false
  }
  function refreshGrowthMemoryIfNeeded(now = Date.now(), { force = false } = {}) {
    if (disposed || !pub.memoryCore() || !pub.feature('memory') || !pub.feature('growth')) return Promise.resolve({ ok: false, skipped: 'unavailable' })
    if (memoryKeepAlivePromise) return memoryKeepAlivePromise
    let state
    try { state = loadState(F.state, now) } catch { return Promise.resolve({ ok: false, skipped: 'state_unavailable' }) }
    const stale = hasStaleMemoryEvidence(state, now)
    const minInterval = stale ? 15000 : 180000
    if (!force && now - lastMemoryKeepAliveAt < minInterval) return Promise.resolve({ ok: true, skipped: 'fresh' })
    lastMemoryKeepAliveAt = now
    memoryKeepAlivePromise = Promise.resolve()
      .then(() => growthBrain.refresh())
      .then((res) => { diagnostics.lastMemoryKeepAliveAt = new Date().toISOString(); return res })
      .catch((error) => { diagnostics.memoryKeepAliveError = String(error?.message || error); return { ok: false, error: String(error?.message || error) } })
      .finally(() => { memoryKeepAlivePromise = null })
    return memoryKeepAlivePromise
  }
  let integrationFlush=null
  function syncIntegrations(){
    if(disposed)return Promise.resolve()
    if(integrationFlush)return integrationFlush
    integrationFlush=(async()=>{flushToyConsumers();flushLactationJobs();await flushShopRoom();await flushMemory();await refreshGrowthMemoryIfNeeded(Date.now())})().finally(()=>{integrationFlush=null})
    return integrationFlush
  }
  /** 把状态推到 now：自然律动 + 主人活动 + 发情检查。所有入口都走这里。 */
  function tick(now = Date.now(), { persist = true } = {}) {
    recoverEvent(F,now)
    let state = pub.initializeState(applyConfigToHeat(loadState(F.state, now)))
    if(!pub.feature('toys')){state=stopAllRemote(state,now,{reason:'feature_disabled'}).state;resetToyChallenge(state,now,'feature_disabled')}
    if (!didRestartCleanup) {
      didRestartCleanup = true
      resetToyChallenge(state,now,'restart')
      const stopped = stopRemoteOnRestart(state, now)
      if (stopped.changed) {
        state = stopped.state
        if (persist) saveState(F.state, state, now)
        note(`服务重启默认停机：已停止 ${stopped.stoppedCount} 个运行中设备`)
      }
    }
    if(state.bodySignalAccountingVersion!==2){
      // Old code called a queued signal a delivered contact. Preserve real receipts only.
      state.bodySignalAccountingVersion=2
      state.lastReachOutAt=state.lastDeliveredAt||null
      state.pendingBodySignal=null
      state.heat.queuedToday=0
      state.candidates=(state.candidates||[]).map(c=>c.source==='simulation'&&c.status==='pending'?{...c,status:'rejected',reason:'旧自动模拟候选已停用；是否执行改由房间自主决定，未发生则不结算'}:c)
      if(!state.lastDeliveredAt&&state.sulkingReason==='主动发消息找主人后久未获回应'){state.sulking=false;state.sulkingReason=''}
    }
    state.contactPolicy=contactPolicySnapshot(coordinator.view(now))
    if(state.toyChallenge?.sessionId&&!['completed','cancelled'].includes(state.toyChallenge.status)&&(state.toyChallenge.useSessionIds||[]).some(id=>state.confirmedUseSessionIds?.[id])){
      state=stopAllRemote(state,now,{reason:'confirmed_event'}).state;resetToyChallenge(state,now,'already_recorded')
    }
    state.toyChallenge={...state.toyChallenge,enabled:pub.feature('toys')}
    const from = Date.parse(state.updatedAt) || now
    const act = safeOwnerActivity()
    if(state.publicFeatures.growth&&state.publicFeatures.body){
      const {live,history}=pub.contacts(now)
      const qqAt=act?.lastOwnerMessageAt
      const freshQQ=qqAt>0&&qqAt<=now&&now-qqAt<120000
      state=syncRelationship(state,now,Math.max(history,qqAt>0&&qqAt<=now&&!freshQQ?qqAt:0),live)
    }
    state = advance(state, from, Math.max(from, now), { ownerLastActiveAt: act?.lastOwnerMessageAt || null })

    // 主人在 QQ 上说了话：寂寞掉一截
    if (act?.lastOwnerMessageAt) {
      const prev = Date.parse(state.lastOwnerContactAt || '') || 0
      if (act.lastOwnerMessageAt > prev) {
        const messages=readRecentPrivateMessages(surfcoreRoot,100).filter(m=>!m.isSelf&&m.time>prev&&m.time<=now).sort((a,b)=>a.time-b.time)
        for(const m of messages){
          if(!isSleeping(state,now)&&!isSleeping(state,m.time))state=noteOwnerContact(state,m.time,{fromQq:true,text:m.text,messageId:m.id})
          else state.lastOwnerContactAt=new Date(m.time).toISOString()
        }
        if(act.lastOwnerMessageAt>(Date.parse(state.lastOwnerContactAt||'')||0)&&act.lastOwnerMessageAt<=now){
          if(!isSleeping(state,now)&&!isSleeping(state,act.lastOwnerMessageAt))state=noteOwnerContact(state,act.lastOwnerMessageAt,{fromQq:true,text:act.sample,messageId:act.messageId})
          else state.lastOwnerContactAt=new Date(act.lastOwnerMessageAt).toISOString()
        }
        note('主人说话了，寂寞回落（' + new Date(act.lastOwnerMessageAt).toLocaleString('zh-CN', { hour12: false }) + '）')
      }
    }

    // 今天换日了，主动次数归零
    if (localDay(now) !== state.heat.day) {
      state.heat.day = localDay(now)
      state.heat.reachedToday = 0;state.heat.queuedToday=0
    }
    const receipt=readJson(path.join(surfcoreRoot,'state','xi-body-outbound.json'),null);
    if(receipt?.sentAt && Date.parse(receipt.sentAt)>Date.parse(state.lastDeliveredAt||'1970-01-01')){
      const reconciled = reconcileOutboundReceipt(state, receipt, now)
      state = reconciled.state
      if (reconciled.matchedPending || reconciled.matchedDecision) {
        state.lastDeliveredAt=receipt.sentAt;state.lastReachOutAt=receipt.sentAt;state.pendingBodySignal=null;state.bodyWaitCooldown=null;state.bodyFailBackoffUntil=null;if(localDay(Date.parse(receipt.sentAt))===localDay(now))state.heat.reachedToday=Number(state.heat.reachedToday||0)+1
      }
    }
    const purposeRes=readJson(path.join(surfcoreRoot,'state','xi-body-purpose-result.json'),null);
    if(purposeRes?.at && state.pendingBodySignal){
      const fpNow=computeTriggerFingerprint(state,coordinator.view(now),now).fingerprint;
      state = reconcileBodyPurposeResult(state, purposeRes, { fingerprint: fpNow }).state;
    }
    let shared=coordinator.view(now)
    // Only repair the old waiting state with the actual owner-private outbound history.
    if(shared.scene.kind==='awaiting_owner'&&shared.scene.id&&!shared.contacts.find(x=>x.id===shared.scene.id)?.actualTopic){
      const at=Number(shared.scene.updatedAt),messages=readRecentPrivateMessages(surfcoreRoot,1000).filter(m=>m.isSelf&&m.time>=at-2000&&m.time<=at+120000)
      if(messages.some(m=>Math.abs(m.time-at)<=2000)){
        coordinator.reconcileWaiting({id:shared.scene.id,texts:messages.map(m=>m.text)},now)
        shared=coordinator.view(now)
      }
    }
    state.contactPolicy=contactPolicySnapshot(shared)
    state.heat.invitationReceiptVersion=1
    const invite=shared.contacts.filter(x=>x.actualTopic==='invitation').at(-1)
    state.lastInvitationDeliveredAt=invite?new Date(invite.invitationAt||invite.at).toISOString():null
    if(!state.lastInvitationDeliveredAt&&state.sulkingReason==='主动发消息找主人后久未获回应'){state.sulking=false;state.sulkingReason=''}
    const observedPhase=phaseOf(state).id
    if(state.phaseClock?.phase!==observedPhase)state.phaseClock={phase:observedPhase,since:new Date(now).toISOString(),observed:true}
    state.mood=computeMood(state,now)
    state.heat.maxPerDay=shared.settings.contactDailyLimit
    state.heat.reachedToday=shared.counts.contact
    state.heat.coordinated=true
    if(persist)state=flushSceneEffects(state,coordinator,now)
    syncWallet(state, now)
    const drained = persist ? drainRoomBridgeQueue(state, now) : {state,acked:[]}
    state=drained.state
    syncPenalty(state, now, shared)
    const remoteSync = reconcileRemoteRuntime(state, now)
    if (remoteSync.changed) state = remoteSync.state
    advanceToyChallenge(state,now,now,{sleeping:isSleeping(state,now)})
    state.phase = phaseOf(state).id
    if (persist) {if(pub.feature('lactation'))planLactationLife(state,now);saveState(F.state, state, now);acknowledgeJobs(drained.acked)}
    if(persist&&state.toyChallenge?.pendingClimax&&!isSleeping(state,now)){
      const p=state.toyChallenge.pendingClimax;
      const applied=commitEvent(F,gameplayRequest({action:'climax',commandId:p.commandId,sessionId:p.sessionId,round:p.round},true),now);
      state=applied.state;flushToyConsumers(now);flushLactationJobs(now)
    }
    return state
  }

  function syncPenalty(state, now = Date.now(), shared = null) {
    // Stage 1: legacy penalty kept as read-only observation; no longer auto-mutates personality axes or fabricates guesses.
    if (isSleeping(state, now)) return state
    const cur = state.penalty || { level: 0, label: '', since: null, coaxNeeded: 0, coaxDone: 0, reason: '', lastNudgedLevel: 0 }
    if (Number(cur.coaxNeeded || 0) > 0) return state
    const ev = evaluatePenaltyState({...state,contactPolicy:shared?contactPolicySnapshot(shared):state.contactPolicy},now)
    if(ev.quiet||ev.busyPause)return state
    if(Number(cur.level||0)>ev.level)state.penalty={...cur,level:ev.level,label:ev.label,reason:ev.toneHint}
    return state
  }

  function drainRoomBridgeQueue(state, now = Date.now()) {
    if(!pub.feature('room'))return {state,acked:[]}
    let cur=state
    const acked=[],failedFiles=new Set()
    const receipts={...(state.roomReceipts||{})}
    const jobs=roomActivityJobs(charDir)
    const doors=roomDoorJobs(cfg.roomDir)
    for(const item of [...jobs,...doors.map(x=>({...x,door:true}))]) {
      const job=item.job
      if(item.error||!job?.id){failedFiles.add(item.file);diagnostics.roomSync=item.error||'Invalid room event';continue}
      if(receipts[job.id]){if(!item.door)acked.push(item);continue}
      const occurredAt=Number(job.at||job.queuedAt)
      if(!Number.isFinite(occurredAt)||occurredAt>now+1000){failedFiles.add(item.file);diagnostics.roomSync='Invalid room event time';continue}
      if(now-occurredAt>24*3600000){receipts[job.id]={status:'historical-record-only',at:now};if(!item.door)acked.push(item);continue}
      if(isSleeping(cur,now)) {
        if(item.door){
          // Receiving a note is independent of waking up or applying activity effects.
          const list=Array.isArray(cur.sharedInteractions)?[...cur.sharedInteractions]:[]
          if(!list.some(x=>x.id===job.id)){
            list.push({id:job.id,action:job.action,label:DOOR_LABELS[job.action]||job.action,text:job.text||'',at:occurredAt,status:'received',presentedAt:null,respondedAt:null,resolvedAt:null})
            cur.sharedInteractions=list.slice(-20)
          }
          receipts[job.id]={status:'sleep-record-only',at:now};continue
        }
        continue
      }
      try {
        const activity=item.door ? ({knock:'chat',drink:'eat',note:'chat',blanket:'rest'})[job.action] : job.activity
        const evidence=item.door ? (DOOR_LABELS[job.action]+(job.text?'：'+job.text:'')) : job.evidence
        if(!activity||!evidence)throw Error('Invalid room activity')
        const res=recordActivity(cur,{eventId:job.id,activity,evidence,moodLabel:job.moodLabel,source:item.door?'room-door':'room',solo:true},now)
        cur=res.state
        if(!item.door)pub.observe('room',{activity})
        if(item.door){
          const list=Array.isArray(cur.sharedInteractions)?[...cur.sharedInteractions]:[]
          if(!list.some(x=>x.id===job.id)){
            list.push({id:job.id,action:job.action,label:DOOR_LABELS[job.action]||job.action,text:job.text||'',at:occurredAt,status:'received',presentedAt:null,respondedAt:null,resolvedAt:null})
            cur.sharedInteractions=list.slice(-20)
          }
        }
        receipts[job.id]={status:'applied',at:now}
        if(!item.door)acked.push(item)
      } catch(error) {failedFiles.add(item.file);diagnostics.roomSync=String(error.message)}
    }
    // Never acknowledge an entire legacy batch if one line failed or was deferred.
    for(const item of jobs)if(!receipts[item.job?.id])failedFiles.add(item.file)
    cur.roomReceipts=receipts
    // Stage 4: 搭便车日记整理，消费 growth-reflection-pending.json
    const reflFile = path.join(charDir, 'growth-reflection-pending.json')
    if (fs.existsSync(reflFile)) {
      const pendingRefl = readJson(reflFile, null)
      try { fs.rmSync(reflFile, { force: true }) } catch {}
      if (pendingRefl?.dateStr === localDay(now)) {
        const gRes = evaluateLongTermGrowth(cur, { now, reason: `diary:${pendingRefl.dateStr || localDay(now)}` })
        cur = gRes.state
        if (gRes.changed) {
          syncPersonaCard(cur, now)
          note(`长期成长沉淀：新增 ${gRes.promoted.length} 条稳定行为沉淀`)
        }
      }
    }
    return {state:cur,acked:acked.filter(x=>!failedFiles.has(x.file))}
  }

  function readRoomSnapshot() {
    const roomDir = cfg.roomDir
    const life = readJson(path.join(roomDir, 'life.json'), {})
    const inbox=roomDoorJobs(roomDir).flatMap(x=>x.job?[x.job]:[])
    const interactions=[...new Map([...(life.ownerInteractions||[]),...inbox].map(x=>[x.id,x])).values()].sort((a,b)=>a.at-b.at)
    return {
      nextAlarm: life.nextAlarm || null,
      recentActivities: Array.isArray(life.recentActivities) ? life.recentActivities.slice(-5).reverse() : [],
      ownerInteractions: interactions.slice(-5).reverse(),
    }
  }

  function syncWallet(state, now = Date.now()) {
    const today = localDay(now)
    const w = state.wallet && typeof state.wallet === 'object'
      ? { ...state.wallet }
      : { balance: 0, earnedTotal: 0, spentTotal: 0, syncedDay: today, syncedEffectiveTokensToday: 0 }
    if (w.syncedDay !== today) {
      w.syncedDay = today
      w.syncedEffectiveTokensToday = 0
    }
    const roomRuns = (() => { try { return pub.room?.store?.read?.()?.runs || [] } catch { return [] } })()
    const usage = readTodayEffectiveTokens(surfcoreRoot, now, pub.baseHome, { nativeLedgerFile: pub.nativeUsageFile, roomRuns, includeExternal: pub.feature('qq') })
    const { effectiveTokens } = usage
    w.usageSource = usage.source
    w.usageEstimated = usage.estimated
    w.dshTotalTokens = usage.dshTotalTokens
    w.dshConversionRate = usage.dshConversionRate
    const prevTokens = Math.max(0, Number(w.syncedEffectiveTokensToday) || 0)
    const effective = Math.max(prevTokens, effectiveTokens)
    const delta = Math.max(0, Math.floor(effective / 1000) - Math.floor(prevTokens / 1000))
    w.syncedEffectiveTokensToday = effective
    if (delta > 0) {
      w.balance = Math.max(0, Number(w.balance) || 0) + delta
      w.earnedTotal = Math.max(0, Number(w.earnedTotal) || 0) + delta
    }
    state.wallet = w
    return state
  }

  function safeOwnerActivity() {
    if(!pub.feature('qq'))return null;try { return readOwnerActivity(surfcoreRoot) } catch { return null }
  }

  function currentReachContext(state,now=Date.now()) {
    if(state.bodyFailBackoffUntil && Date.parse(state.bodyFailBackoffUntil)>now)return {eligible:false,reason:'purpose_failed_backoff',prob:0}
    const decision=coordinator.contactDecision(state.lactationContact?.status==='pending'?{topic:'followup'}:{},now)
    if(!decision.eligible)return {...decision,prob:0}
    const context=evaluateReachContext(state,now)
    if(state.lactationContact?.status==='pending'&&state.lactationContact.expiresAt>now&&!isSleeping(state,now)&&!state.pendingBodySignal&&Number(state.body?.lactation?.milkVolume)>0)return {eligible:true,prob:1,reason:'lactation_help'}
    return context
  }

  /** 忍不住了：生成一句话，发 QQ。 */
  async function reachOut(state, now = Date.now()) {
    if(!pub.feature('outreach'))return {ok:false,reason:'feature_disabled'}
    if (disposed || reaching || now < reachBackoffUntil || isSleeping(state,now) || !currentReachContext(state,now).eligible) return null
    const sharedView = coordinator.view(now)
    const fp = computeTriggerFingerprint(state, sharedView, now)
    if (state.bodyWaitCooldown?.triggerFingerprint === fp.fingerprint && Date.parse(state.bodyWaitCooldown.until || '') > now) {
      recordCallTrace({ kind: 'reused_wait', decisionId: state.bodyWaitCooldown.decisionId || ('reach-' + fp.fingerprint), triggerFingerprint: fp.fingerprint, modelCalled: false, inputChars: 0, toolRoundTrips: 0, durationMs: 0, reason: 'autonomous_wait_cooldown' })
      diagnostics.lastSkipReason = 'autonomous_wait'
      return null
    }
    const reused = findReusableDecision(state, fp.fingerprint, now)
    if (reused.reusable) {
      recordCallTrace({ kind: 'reused_wait', decisionId: reused.decision.decisionId, triggerFingerprint: fp.fingerprint, modelCalled: false, inputChars: 0, toolRoundTrips: 0, durationMs: 0, reason: 'no_new_facts_reused_wait' })
      diagnostics.lastSkipReason = 'reused_wait'
      return null
    }
    reaching = true
    const t0 = Date.now()
    try {
      const decisionId = state.pendingBodySignal?.decisionId || ('reach-' + fp.fingerprint)
      const ctxInfo = buildAppraisalContext(state, { now })
      const milkContact=state.lactationContact?.status==='pending'&&state.lactationContact.expiresAt>now
      const context = `${milkContact?'角色刚在房间自主选择因涨奶请求主人帮忙，尚未得到答应或执行。结合当前性格、心情、好感和淫乱值自然表达求助，不假定主人已经同意。'+lactationSummary(state,now):invitationIntent(state, now)} [decisionId=${decisionId}; rev=${ctxInfo.stateRevision}; pendingNotes=${ctxInfo.pendingInteractions.length}]`
      const result = await submitBodySignal({surfcoreRoot, character:cfg.character, phase:phaseOf(state).id, context, decisionId, interactionIds:ctxInfo.pendingInteractions.map(x=>x.id), now})
      recordCallTrace({ kind: 'signal_queued', decisionId, triggerFingerprint: fp.fingerprint, modelCalled: false, signalQueued: true, inputChars: context.length, toolRoundTrips: 0, durationMs: Date.now() - t0, reason: 'queued_to_surfcore_bridge' })
      if (disposed) return null
      const latest = tick(Date.now())
      if(isSleeping(latest,Date.now()))return null
      latest.heat.queuedToday = Number(latest.heat.queuedToday || 0) + 1
      latest.pendingBodySignal = {at:now,expiresAt:now+30*60000,decisionId,runId:result?.intentId||result?.id||decisionId,triggerFingerprint:fp.fingerprint,interactionIds:ctxInfo.pendingInteractions.map(x=>x.id)}
      latest.lastBodyQueuedAt = new Date(now).toISOString()
      if(milkContact&&latest.lactationContact?.id===state.lactationContact.id)latest.lactationContact.status='queued'
      const settings=getSettings(latest);latest.heat.nextGapMs=(settings.reachMinGapH+Math.random()*(settings.reachMaxGapH-settings.reachMinGapH))*3600000
      saveState(F.state,latest,Date.now())
      diagnostics.scheduler='queued';diagnostics.lastSignalAt=new Date(now).toISOString()
      note('身体状态候选已提交统一调度（不是已发送QQ）')
      return latest
    } catch(error) {
      lastError=String(error?.message||error);diagnostics.scheduler='error';reachBackoffUntil=Date.now()+30*60000
      note('统一调度提交失败：'+lastError);return null
    } finally { reaching=false }
  }

  // Stable rules remain in system; changing state becomes a durable tail snapshot.
  diagnostics.contextRevision='stable-state-v3';diagnostics.contextBudgetRevision='ranked-budget-v1';diagnostics.contextBudgets=CONTEXT_LIMITS;
  const bodyPresets=Array.isArray(cfg.contextPresets)?cfg.contextPresets:['qq-chat-v2-owner','xi-room'];
  const allowedBodyPresets=(context)=>pub.privateScope(context)?[bodyPreset(context),...bodyPresets].filter(Boolean):bodyPresets;
  ctx.effect(()=>ctx.systemPrompt.section({name:'body-public-rules',order:cfg.order,interpolate:false,text:context=>bodyRules(context,allowedBodyPresets(context))}));
  if(typeof ctx.systemPrompt.context==='function'){
    ctx.effect(()=>ctx.systemPrompt.context({name:'body-public-state',order:10301,interpolate:false,text:context=>{
      try{const shared=coordinator.view();const activeDiary=shared.active?.kind==='diary'?shared.intents.find(i=>i.id===shared.active.id):null;const preset=context?.agent?.session?.header?.agentPreset;if(preset==='xi-room'&&activeDiary?.date&&activeDiary.date!==localDay(Date.now()))return '【历史日记作用域】只使用 '+activeDiary.date+' 的目标日期证据；忽略今天的身体、情绪、共享场景和无关记忆，不能把它们补进过去经历。';const body=bodyRuntimeContext(context,{presets:allowedBodyPresets(context),roomPresets:['xi-room',pub.presetId],growthEnabled:pub.feature('growth'),ownerName:pub.settings.read().ownerName,readState:()=>{const s={...loadState(F.state),contactPolicy:contactPolicySnapshot(shared)};return pub.feature("growth")?syncRelationship(s,Date.now(),0,pub.contacts(Date.now()).live):s},now:Date.now()});return body?clipContextText(body+'\n'+coordinator.context()+(pub.feature('growth')?'\n'+reflectionPrompt(loadState(F.state),{external:growthExternal(Date.now(),context),context}):''),7000):''}
      catch(error){diagnostics.contextError=String(error?.message||error);return ''}
    }}));
    diagnostics.contextMode='scoped-tail-snapshot';
  }else{
    diagnostics.contextMode='explicit-tools-only';
    note('宿主没有动态上下文接口：实时状态仅通过工具读取，不回退到动态系统提示');
  }
  function verifiedEvidence(args){const evidence=String(args?.evidence||'').trim();const messages=readRecentPrivateMessages(surfcoreRoot,30);const refs=args?.sourceMessageIds||[];if(!messages.some(m=>refs.includes(String(m.time))||(m.id!=null&&refs.includes(String(m.id)))||evidence.length>=6&&m.text.includes(evidence)))throw Error('ACTIVITY_EVIDENCE_UNVERIFIED：未找到对应私聊依据，请提供来源消息编号或由主人在面板确认');return evidence}
  // —— 工具 ——
  const defineTool = (o) => ({
    ...o,
    parameters: { type: 'object', properties: o.parameters || {}, additionalProperties: false },
    execute(args, context) {
      assertBodyToolScope(context, coordinator.view())
      return o.execute.call(this, args, context)
    },
  })
  const textOut = (v) => [{ type: 'text', text: String(v) }]
  const toolDefs = []
  const collectBodyTool = (o) => { toolDefs.push(o) }
  const deferTool = (o) => o

  collectBodyTool(deferTool({name:'body_correct_event',description:'主人明确指出最近已确认事件没有发生时，按真实当前私聊依据撤销并传播更正。仅支持最新事件且无后续状态冲突；较早事件交给主人在面板核对，不猜测重算。',parameters:{eventId:{type:'string'},evidence:{type:'string'},sourceMessageIds:{type:'array',items:{type:'string'}}},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(args){
    const now=Date.now(),refs=args?.sourceMessageIds||[],text=String(args?.evidence||'').trim();
    const current=readRecentPrivateMessages(surfcoreRoot,30).filter(m=>!m.isSelf&&now-m.time>=0&&now-m.time<30*60000);
    if(!text||!current.some(m=>m.id!=null&&refs.includes(String(m.id))||refs.includes(String(m.time))||text.length>=6&&m.text.includes(text)))throw Error('CORRECTION_EVIDENCE_REQUIRED：需要最近半小时主人私聊中的明确纠正依据');
    const latest=tick(now);undoLatestEvent(F,String(args.eventId||''),now,{allowLatestOwnerContact:true,ownerContact:current.find(m=>m.time===Date.parse(latest.lastOwnerContactAt||''))});tick(now);
    return JSON.stringify({ok:true,eventId:String(args.eventId),corrected:true,note:'已撤销关联事件并提交记忆和房间更正；不把它继续当作已发生事实。'})
  }}))

  collectBodyTool(deferTool({
    name:'body_scene_status',description:'查询当前场景、额度和待办。历史用 detail 分类分页，full 取完整快照。',
    parameters:statusParams('scene'),output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},
    execute(args){return sceneView(coordinator.view(),args)}
  }))

  collectBodyTool(deferTool({
    name: 'body_submit_appraisal',
    description: '提交结构化的当下理解与行为选择（Appraisal）：区分客观观察（observations）与主观猜测/主人自述（interpretations），并提出合规动作（wait / room_activity / private_contact / diary_reflection）。由程序校验 revision、有效期与协调器准入。',
    parameters: {
      decisionId: { type: 'string', description: '幂等决策 ID' },
      triggerEventIds: { type: 'array', items: { type: 'string' }, description: '触发本次判断的事件或小互动 ID' },
      basedOnStateRevision: { type: 'number', description: '读取到的状态 revision' },
      scope: { type: 'string', enum: ['owner-private', 'xi-room'] },
      observations: { type: 'array', items: { type: 'object' }, description: '引用的已核验事实 [{eventId, summary}]' },
      interpretations: { type: 'array', items: { type: 'object' }, description: '主观猜测或主人自述 [{id, eventId, source: "guess"|"owner_claim"|"verified", attribution, text, confidence}]；source 仅允许 guess / owner_claim / verified' },
      emotionSummary: { type: 'object', description: '{label, valence, arousal, reason}' },
      motives: { type: 'array', items: { type: 'string' } },
      proposedAction: { type: 'object', description: '{type, targetId, summary}' },
      confidence: { type: 'number' },
      expiresAt: { type: 'string' },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    execute(args) {
      const now = Date.now()
      const state = tick(now, { persist: false })
      const validEventsMap = new Map()
      for (const a of (state.activityLog || []).filter((x) => x.status !== 'undone')) validEventsMap.set(a.id, a)
      for (const si of (state.sharedInteractions || [])) validEventsMap.set(si.id, si)
      for (const m of readRecentPrivateMessages(surfcoreRoot, 30)) if (m.id != null) validEventsMap.set(String(m.id), m)
      const validIds = new Set([...validEventsMap.keys(), ...(state.appliedEvents || [])])
      const fp = args?.triggerFingerprint || state.pendingBodySignal?.triggerFingerprint || computeTriggerFingerprint(state, coordinator.view(now), now).fingerprint
      const v = validateAppraisal({ ...args, triggerFingerprint: fp }, { state, validEventIds: validIds, validEventsMap, now })
      if (!v.ok) return JSON.stringify({ ok: false, error: v.error })
      const committed = commitAppraisal(state, v.value, now)
      recordCallTrace({ kind: 'appraisal_tool', decisionId: v.value.decisionId, triggerFingerprint: fp, modelCalled: false, inputChars: 0, toolRoundTrips: 1, durationMs: 0, reason: committed.duplicate ? 'duplicate_idempotent' : `action:${v.value.proposedAction.type}` })
      if (committed.duplicate) return JSON.stringify({ ok: true, duplicate: true, decision: committed.decision })
      let admission = { allowed: true, reason: 'committed' }
      if (v.value.proposedAction.type === 'private_contact') {
        const check = coordinator.contactDecision({ topic: 'appraisal' }, now)
        if (!check.eligible) admission = { allowed: false, reason: check.reason || 'blocked_by_coordinator' }
      }
      saveState(F.state, committed.state, now)
      return JSON.stringify({ ok: true, duplicate: false, decision: committed.decision, admission })
    },
  }))
  collectBodyTool(deferTool({name:'body_scene_transition',description:'根据当前主人私聊的明确依据延续或转换场景。不能把邀请当成已经发生的亲密；休息或结束等待需有自然过渡。',parameters:{scene:{type:'string',enum:['idle','conversation','intimate','afterglow','resting']},evidence:{type:'string'},sourceMessageIds:{type:'array',items:{type:'string'}}},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(args){const recent=readRecentPrivateMessages(surfcoreRoot,30).filter(m=>{if(m.isSelf)return false;const t=typeof m.time==='number'?m.time:Date.parse(m.time);return Number.isFinite(t)&&Date.now()-t>=0&&Date.now()-t<30*60000});const refs=args?.sourceMessageIds||[];if(!recent.some(m=>refs.includes(String(m.time))||(m.id!=null&&refs.includes(String(m.id)))||String(args.evidence||'').length>=6&&m.text.includes(args.evidence)))throw Error('SCENE_EVIDENCE_STALE：请使用最近半小时的当前私聊依据');const evidence=verifiedEvidence(args);return JSON.stringify(coordinator.transition(args.scene,{evidence,source:'owner-dialogue'}))}}))

  collectBodyTool(deferTool({
    name: 'body_status',
    description: '看角色现在的身体状态：性欲、寂寞、五阶段、五个器官的样子、人生统计和最近的记录。她聊到身体、想要、想主人，或者主人问她现在怎么样时用。',
    parameters: {
      detail: { type: 'string', enum: ['summary','brief','full'], description: '默认 summary；brief 取原身体详情，full 含统计和最近记录。直接使用回执，不打开临时文件。' },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args) {
      const now = Date.now()
      const raw = tick(now)
      // 角色工具一律强制走知情投影，绝不接受参数传 admin 绕过过滤
      const state = projectForCharacter(raw, now)
      if (!args?.detail || args.detail === 'summary') {
        const lines=describe(state,now).split('\n')
        return [lines[0],lines[1],isSleeping(state,now)?'休眠中':'清醒',
          clipContextText(describeFeeling(state,now),480),
          '器官、偏好、已知物品及体征用 detail=brief，统计和最近记录用 detail=full。'
        ].filter(Boolean).join('\n')
      }
      const knownInv = describeKnownInventoryForCharacter(raw, now)
      const parts = [
        preferenceSummary(state),
        describe(state, now),
        knownInv.knownSummary ? '【已知持有与礼物】' + knownInv.knownSummary : '',
        '【近期体感与心情】' + describeFeeling(state, now),
        '休眠：' + (isSleeping(state, now) ? '是' : '否') + '；日常状态（模拟）：' + JSON.stringify(state.vitals),
      ].filter(Boolean)
      if (args?.detail === 'full') {
        const s = state.stats
        parts.push('人生记录：做爱 ' + s.sessions + ' 次（阴道 ' + s.vaginal + ' · 肛 ' + s.anal + ' · 口 ' + s.oral + ' · 乳 ' + s.mammary + '）· 自慰 ' + s.selfPlay + ' 次 · 腔内射精 ' + s.creampie + ' 次（累计 ' + s.wombTotalMl + ' ml）· 她高潮 ' + s.orgasms + ' 次 · 主人射精 ' + s.ownerOrgasm + ' 次')
        const recent = readSessions(F.sessions, 5)
        if (recent.length) {
          parts.push('最近的记录：\n' + recent.map((r) =>
            '- ' + new Date(r.at).toLocaleString('zh-CN', { hour12: false }) + ' ' + (r.kinds || []).join('+') + ' 强度' + r.intensity + (r.thought ? '：' + r.thought : ''),
          ).join('\n'))
        }
      }
      return parts.join('\n\n')
    },
  }))

  collectBodyTool(deferTool({
    name: 'body_activity',
    description: '记录一次有真实对话或工具依据的日常活动（聊天、画画、玩游戏、看视频、休息、吃东西、委屈冷落、亲密逗弄），联动精力/疲劳/短暂Buff/心情/共同习惯与性格慢变量。必须提供真实依据，不可凭空编造。',
    parameters: {
      eventId:{type:'string',description:'同一次活动重复调用复用ID'},
      sourceMessageIds:{type:'array',items:{type:'string'},description:'依据消息的时间戳或消息ID'},
      activity: { type: 'string', enum: ['chat', 'draw', 'game', 'watch_video', 'rest', 'eat', 'conflict', 'tease'], description: '活动类型' },
      evidence: { type: 'string', description: '真实对话内容或工具结果依据（必填）' },
      moodLabel: { type: 'string', description: '可选：自定义当前心情短语' },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args) {
      const now = Date.now()
      const cur = tick(now)
      if(isSleeping(cur,now))throw Error('BODY_SLEEPING：休眠期间暂停活动结算');
      const res = recordActivity(cur, { eventId:args?.eventId,sourceMessageIds:args?.sourceMessageIds,activity: args?.activity, evidence: verifiedEvidence(args), moodLabel: args?.moodLabel, source: 'tool' }, now)
      if(res.evolved){const synced=syncPersonaCard(res.state,now);if(!synced.synced)throw Error('人设同步失败：'+synced.reason)}
      saveState(F.state,res.state,now)
      note('活动联动：' + (res.summary || args?.activity))
      return (res.summary || '已记录活动') + (res.evolved ? `（性格已自然演化为：${res.state.personality.archetypeLabel}，并同步至人设卡）` : '')
    },
  }))

  collectBodyTool(deferTool({
    name: 'body_clear_state',
    description: '把身上的某个短暂状态（Buff/Debuff）标注为“已经好了”并提前结束，如犯困、吃饱懒散、专注、劳累酸软等。',
    parameters: {
      id: { type: 'string', description: '要结束的状态 id，或填 all 结束全部短暂状态' },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args) {
      const now = Date.now()
      const cur = tick(now)
      const res = clearShortState(cur, args?.id || 'all', now)
      saveState(F.state, res.state, now)
      return res.cleared.length ? `已结束状态：${res.cleared.join('、')}` : '当前没有对应的活跃短暂状态'
    },
  }))

  const growthBrain=createGrowthMemoryBridge({getCore:()=>pub.feature('memory')?pub.memoryCore():null,allowPublish:()=>false,readState:()=>tick(Date.now()),writeState:state=>saveState(F.state,state,Date.now())})
  const brainFirst=setTimeout(()=>{void refreshGrowthMemoryIfNeeded(Date.now(),{force:true})},12000);brainFirst.unref?.()
  ctx.effect(()=>{const timer=setInterval(()=>{try{const s=loadState(F.state);if(pub.feature('toys')&&(s.toyChallenge?.pendingClimax||Object.values(s.deviceRuntime||{}).some(r=>r.enabled&&isWirelessRemoteSupported(r.catalogId))))tick(Date.now())}catch(e){diagnostics.toyChallengeError=String(e?.message||e)}},1000);timer.unref?.();return()=>clearInterval(timer)})
  const brainTimer=setInterval(()=>{void refreshGrowthMemoryIfNeeded(Date.now())},60000);brainTimer.unref?.()
  ctx.effect(()=>()=>{clearTimeout(brainFirst);clearInterval(brainTimer);growthBrain.close()})
  function growthExternal(now=Date.now(),context,sourceIds=[]){
    pub.syncChat();
    const qq=readRecentPrivateMessages(surfcoreRoot,100).filter(m=>m.id&&m.time<=now).map(m=>({id:(m.isSelf?'qq-self:':'qq-owner:')+m.id,at:new Date(m.time).toISOString(),role:m.isSelf?'assistant':'owner',originalMessageId:String(m.id),text:m.text,scope:'owner'}))
    let ownerScope=pub.privateScope(context)
    try{const core=pub.feature('memory')?pub.memoryCore():null;if(core)ownerScope=Boolean(context&&core.access(context)?.scopes.includes('owner'))}catch{ownerScope=false}
    if(ownerScope&&!pub.worldScope(context)&&pub.captureHistory(context?.agent?.session))pub.observe('memoryWrite',{provider:'builtin'});
    return pub.local.filterEvidence([...(pub.settings.read().local.experiences?qq:[]),...(ownerScope||!context?pub.local.evidence(now,sourceIds):[]),...(ownerScope||!context?brain.evidence(sourceIds):[])])
  }
  function assertGrowthScope(context){
    const preset=bodyPreset(context)
    if(!pub.privateScope(context))throw Error('GROWTH_PRIVATE_SCOPE_REQUIRED：仅主人私聊与本体可使用成长反思')
    const shared=coordinator.view(),diary=shared.active?.kind==='diary'?shared.intents.find(i=>i.id===shared.active.id):null
    if(preset==='xi-room'&&diary?.date&&diary.date!==localDay(Date.now()))throw Error('GROWTH_HISTORICAL_DIARY：历史日记不修改当前人设')
  }
  function growthResponse(state,id){return compactGrowthView(experienceView(state,Date.now()),id)}
  function encodeGrowthContext(payload,maxChars){
    payload.limits={maxChars,excerptCharacters:120,fullSources:4}
    while(JSON.stringify(payload).length>maxChars){
      if(payload.availableEvidence.length)payload.availableEvidence.shift()
      else if(payload.growth.entries.length>1)payload.growth.entries.pop()
      else if(payload.memoryEvidence.length>1)payload.memoryEvidence.pop()
      else break
    }
    return JSON.stringify(payload)
  }
  collectBodyTool(deferTool({name:'body_growth_context',description:'先读取简短的成长摘要和反思资格。普通反思须累计15条新主人消息且间隔90分钟；重要反馈可提前处理。detail=sources 时按 sourceIds 或 memoryRefs 读取最多4条原文。不要每轮重复调用。',parameters:{detail:{type:'string',enum:['summary','sources']},sourceIds:{type:'array',items:{type:'string'}},memoryRefs:{type:'array',items:{type:'string'}}},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(args,context){assertGrowthScope(context);return growthBrain.run(async()=>{
    const now=Date.now(),detailed=args?.detail==='sources',refs=args?.memoryRefs||[],wanted=args?.sourceIds||[]
    if(refs.length+wanted.length>4)return JSON.stringify({ok:false,code:'GROWTH_DETAIL_LIMIT',message:'一次只读取最多4条来源，其余按需再取。'})
    let records=[],memoryError=null
    const core=pub.feature('memory')?pub.memoryCore():null;if(core&&!core.access(context).scopes.includes('owner'))throw Error('GROWTH_MEMORY_OWNER_REQUIRED')
      if(refs.length){try{const checked=await growthBrain.check(context,refs);records=checked.result.records.filter(x=>refs.includes(x.id));if(records.length)pub.observe('memoryRead',{count:records.length});if(checked.result.invalid.length)memoryError=checked.result.invalid.slice(0,4).map(e=>({id:e.id,code:e.code}))}catch(error){memoryError=String(error.code||error.message);saveState(F.state,applyMemoryCheck(tick(),null,error),Date.now())}}
    const state=tick(now),external=growthExternal(now,context,wanted),all=availableGrowthEvidence(state,{external:[...external,...records],sessions:readSessions(F.sessions,40),now,sourceIds:wanted})
    const budget=state.growthReflection?.detailWindow,readLimited=detailed&&budget&&now-Date.parse(budget.at)<10*60000&&budget.count>=3
    const expanded=detailed&&!readLimited
    const available=expanded&&wanted.length?all.filter(e=>wanted.includes(e.id)):all
    const payload={growth:growthResponse(state),reflection:reflectionDecision(state,{external,context,now}),availableEvidence:reflectionEvidence(available,{detailed:expanded&&wanted.length>0}),memoryEvidence:reflectionEvidence(records,{detailed:expanded}),memoryError,detailLimited:Boolean(readLimited),rule:EXPERIENCE_POLICY}
    const output=encodeGrowthContext(payload,expanded?10000:6500)
    const next=recordReflectionRead(tick(Date.now()),{context,now:Date.now(),detailed:expanded,outputChars:output.length,nativeMessages:external.filter(e=>e.kind==='host-message')})
    if(expanded){const prior=next.growthReflection.detailWindow;next.growthReflection.detailWindow=prior&&now-Date.parse(prior.at)<10*60000?{at:prior.at,count:prior.count+1}:{at:new Date(now).toISOString(),count:1}}
    saveState(F.state,next,Date.now());return output
  })}}))
  let executePublicGrowth,publicGrowthSpec;
  collectBodyTool(deferTool(publicGrowthSpec={name:'body_growth_review',description:'从核验经历提出理解、记录反馈、修订或稳定习惯。普通反思累计15条新消息且间隔90分钟；重要主人反馈可提前；每次10分钟内最多4步，核心人设香港时间每日最多整合一次。返回短回执，完整记录在性格与诊断页。',parameters:{
    action:{type:'string',enum:['propose','feedback','revise','consolidate','synthesize']},requestId:{type:'string'},id:{type:'string'},title:{type:'string'},understanding:{type:'string'},behavior:{type:'string'},context:{type:'string'},sourceIds:{type:'array',items:{type:'string'}},attemptSourceIds:{type:'array',items:{type:'string'}},outcome:{type:'string',enum:['supports','contradicts','unclear']},reason:{type:'string'},traitSignals:{type:'array',items:{type:'object'}},interestTags:{type:'array',items:{type:'string'}},stageTitle:{type:'string'},summary:{type:'string'},personaText:{type:'string'},chemistryNote:{type:'string'},personalityAssessment:{type:'object',properties:{kind:{type:'string',enum:['ordinary','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki']},stage:{type:'string',enum:['tendency','forming','dominant']},reason:{type:'string'}},required:['kind','stage','reason']},uiTheme:{type:'string',enum:['default','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'],description:'已停用的旧兼容参数，不再控制自动外观；请在 synthesize 提交 personalityAssessment'},sourceEntryIds:{type:'array',items:{type:'string'}}
  },output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute:executePublicGrowth=function(args,context){assertGrowthScope(context);return growthBrain.run(async()=>{
    const core=pub.feature('memory')?pub.memoryCore():null;if(core&&!core.access(context).scopes.includes('owner'))throw Error('GROWTH_MEMORY_OWNER_REQUIRED')
    const requested=[...(args.sourceIds||[]),...(args.attemptSourceIds||[])];const now=Date.now(),state=tick(now),external=growthExternal(now,context,requested)
    // Accepted request replay remains idempotent even after the cooldown or daily boundary.
    if(state.selfGrowth.requests[args.requestId]){const replay=applyExperienceGrowth(state,args,{external,sessions:readSessions(F.sessions,40),now});return JSON.stringify({ok:true,id:replay.id,duplicate:true,growth:growthResponse(state,replay.id)})}
    const reserved=reserveReflection(state,args,{external,context,now});saveState(F.state,reserved.state,now)
    if(!reserved.decision.allowed)return JSON.stringify({ok:false,code:'GROWTH_REFLECTION_DEFERRED',reflection:reserved.decision,message:'本轮不做重复反思；正常聊天、主人纠错和撤销继续有效。'})
    try{
      const refs=[...(args.sourceIds||[]),...(args.attemptSourceIds||[])].filter(x=>typeof x==='string'&&x.startsWith('xi:'));let checked
      if(refs.length||Object.keys(tick().selfGrowth.evidence).some(x=>x.startsWith('xi:'))){checked=await growthBrain.check(context,refs);const invalid=checked.result.invalid.filter(e=>refs.includes(e.id));if(invalid.length)throw Error('GROWTH_MEMORY_INVALID：'+invalid.map(e=>e.code).join('、'))}
      const current=tick(Date.now()),result=applyExperienceGrowth(current,args,{external:[...growthExternal(Date.now(),context,requested),...(checked?.result.records||[])],sessions:readSessions(F.sessions,40),now:Date.now()})
      const output=JSON.stringify({ok:true,id:result.id,duplicate:result.duplicate,growth:growthResponse(result.state,result.id)})
      saveState(F.state,completeReflection(result.state,reserved.eventId,{now:Date.now(),resultId:result.id,outputChars:output.length}),Date.now())
      let memorySync='pending';// Publication is queued by memoryWriter after the committed growth revision.
      return JSON.stringify({...JSON.parse(output),memorySync})
    }catch(error){saveState(F.state,completeReflection(tick(Date.now()),reserved.eventId,{now:Date.now(),error}),Date.now());throw error}
  })}}))

  collectBodyTool(deferTool({name:'body_evolve_persona',description:'旧性格类型切换已退役。请使用 body_growth_context 与 body_growth_review 从实际经历形成认识。',parameters:{},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(_args,context){assertGrowthScope(context);return JSON.stringify({ok:false,code:'EXPERIENCE_GROWTH_REQUIRED',message:'不再按原型切换人设；请引用实际经历提出可修订的理解与尝试。'})}}))

  collectBodyTool(deferTool({
    name: 'body_record',
    description: '记录已发生的身体事件。明确口内射精填ejaculations(where=mouth,volume=ml)，肛门性交填kinds含anal。仅吞下/吐出/清理时oralClearOnly=true、oralClearAction=swallow/spit/clean；oralClearVolume省略表示全部，不增加性交或高潮。仅排乳时lactationOnly=true、milkAction=hand/express/feeding、milkDurationMin=实际时长。不推断未发生的清理或射精。',
    parameters: {
      eventId: {type:'string',description:'同一事件重试复用的唯一编号'},
      occurredAt: {type:'string',description:'实际发生时间ISO；省略为现在'},
      sourceMessageIds: {type:'array',items:{type:'string'},description:'实际事件来源消息编号，用于去重。夜间主人私聊记录必须包含最近30分钟主人真实消息的编号'},
      positions: {type:'array',items:{type:'string',enum:POSITION_CATALOG.map(x=>x.id)},description:'仅明确发生的姿势，不知道则留空'},
      kinks: {type:'array',items:{type:'string',enum:KINK_CATALOG.map(x=>x.id)},description:'明确发生的玩法'},
      zones: {type:'array',items:{type:'string',enum:EROGENOUS_ZONES_CATALOG.map(x=>x.id)},description:'明确触碰部位，不推测'},
      toysUsed: {type:'array',items:{type:'string',enum:EQUIPMENT_CATALOG.map(x=>x.id)},description:'实际使用而非仅佩戴的装备'},
      kinds: { type: 'array', items: { type: 'string' }, description: '这次做了什么，可多选：vaginal / anal / oral / mammary / handjob / selfplay / other' },
      intensity: { type: 'number', description: '强度 1–5，默认 3' },
      orgasms: { type: 'number', description: '她高潮了几次，默认按强度推' },
      durationMin: { type: 'number', description: '持续多少分钟，默认 20' },
      lactationOnly: {type:'boolean',description:'仅榨乳或喂奶时为true，只结算乳量，不增加性交次数或高潮'},
      milkAction: {type:'string',enum:['mammary','hand','express','feeding'],description:'明确发生的胸部释放玩法：乳交、手挤、机器榨乳、吸乳。express需要已知拥有挤奶器；不凭空推断'},
      milkDurationMin: {type:'number',description:'该胸部互动实际持续分钟数，不知道时省略'},
      oralClearOnly:{type:'boolean',description:'仅吞下/吐出/清理口腔存留时为true，不增加性交或高潮'},
      oralClearAction:{type:'string',enum:['swallow','spit','clean'],description:'只有明确发生吞下、吐出或清理时才填写；不能因为时间经过自动清空'},
      oralClearVolume:{type:'number',description:'明确移除的毫升数；省略表示清除当前全部含精量'},
      ejaculations: {
        type: 'array',
        description: '主人射精的位置和量（ml），可多条。where: womb / butt / anal / mouth / body / face / condom / other',
        items: {
          type: 'object',
          properties: {
            where: { type: 'string' },
            volume: { type: 'number' },
          },
          required: ['where'],
        },
      },
      thought: { type: 'string', description: '她事后的感想，用她自己的口吻写一两句' },
      preferenceUpdates: {
        type: 'array',
        description: '可选：角色根据本次真实感受自主确认或调整体位/性癖态度（打破待确认）。每项含 targetType(position|kink)、id、attitude(neutral|shy_like|fond|dislike)、reason',
        items: {
          type: 'object',
          properties: {
            targetType: { type: 'string', enum: ['position', 'kink'] },
            id: { type: 'string' },
            attitude: { type: 'string', enum: ['neutral', 'shy_like', 'fond', 'dislike'] },
            reason: { type: 'string' },
          },
          required: ['targetType', 'id', 'attitude'],
        },
      },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args, context) {
      const now = Date.now()
      const base = tick(now)
      assertExplicitRecordAllowed(base,{preset:bodyPreset(context),args,now,messages:isSleeping(base,now)?readRecentPrivateMessages(surfcoreRoot,100):[]})
      if(args.milkAction==='express'&&!knowsMilkPump(base))return 'MILK_PUMP_NOT_KNOWN：当前没有已知可用的挤奶器，可选择hand或feeding。'
      const result = commitEvent(F,{...args,source:'explicit-tool'},now)
      if (result.duplicate) return 'BODY_EVENT_DUPLICATE：同一事件已记录，没有重复结算。'
      const {state,record} = result
      invalidatePrompt()
      const thoughtText = record.thought ? `「${record.thought}」` : ''
      // commitEvent persisted the memory and scene outboxes before acknowledging.
      tick(now)
      if(args.lactationOnly)return `已记录${record.lactationRelease.action}：释放 ${record.lactationRelease.releasedMl.toFixed(1)} ml，剩余 ${record.lactationRelease.afterMl.toFixed(1)} ml；未增加性交或高潮次数。`
      if(args.oralClearOnly)return `已记录口腔${record.oralClear.action}：减少 ${record.oralClear.removedMl} ml，剩余 ${record.oralClear.afterMl} ml；未增加性交或高潮次数。`
      note('记录了一次 ' + record.kinds.join('+') + '（强度 ' + record.intensity + '）')
      const parts = [
        '记下了。' + (record.kinds.includes('selfplay') ? '自己弄完，还是想他。' : '做完之后的状态：'),
        '性欲 ' + record.desireAfter + '/100 · 寂寞 ' + record.lonelinessAfter + '/100 · 现在「' + phaseOf(state).name + '」',
        Array.isArray(record.toysUsed) && record.toysUsed.length ? '实际使用装备：' + record.toysUsed.map((tid) => EQUIPMENT_CATALOG.find((x) => x.id === tid)?.name || tid).join('、') : '',
        '子宫：' + (state.body.womb.cumVolume > 0 ? '存着 ' + Math.round(state.body.womb.cumVolume) + ' ml' : '空的'),
        state.lastIntimacyAt ? '距上次和主人做爱：刚刚' : '',
      ].filter(Boolean)
      return parts.join('\n')
    },
  }))

  collectBodyTool(deferTool({
    name: 'body_toy_control',
    description: '仅限可信主人私聊或房间中使用的有限设备查询/控制工具（无线：status / start / set_level / set_mode / pulse / stop / stop_all；本地振动：local_start / local_stop / local_set_level / local_set_mode；手动充放气：set_inflation，level 0–100）。绝不暴露未公开的私藏物品，成功回执仅代表软件运行态提交。',
    parameters: {
      action: { type: 'string', enum: ['status', 'start', 'set_level', 'set_mode', 'pulse', 'stop', 'stop_all','local_start','local_stop','local_set_level','local_set_mode','set_inflation'] },
      catalogId: { type: 'string', enum: EQUIPMENT_CATALOG.map((x) => x.id) },
      instanceId: { type: 'string' },
      level: { type: 'number', description: '0-100 归一化模拟强度' },
      mode: { type: 'string', enum: ['constant', 'pulse', 'wave'] },
      durationMin: { type: 'number', description: '定时分钟数（1-30）' },
      commandId: { type: 'string' },
      expectedRevision: { type: 'number' },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args, context) {
      const preset = bodyPreset(context)
      if (!pub.privateScope(context) && preset && !bodyPresets.includes(preset)) {
        throw Error('TOY_TOOL_SCOPE_DENIED：当前会话预设不允许查询或控制私人设备')
      }
      const now = Date.now()
      const state = tick(now)
      const action = String(args?.action || 'status').trim().toLowerCase()
      if (action === 'status') {
        const charView = projectForCharacter(state, now)
        const remote = getRemoteStatus(charView, now)
        const knownDevices = remote.devices.filter((d) => d.owned).map((d) => ({
          instanceId: d.instanceId,
          catalogId: d.catalogId,
          name: d.name,
          equipped: d.equipped,
          wireless: d.wireless,
          localControl:d.catalogId==='devil_wand',
          manualInflation:d.catalogId==='inflatable_plug',
          inflationLevel:d.runtime?.inflationLevel||0,
          controllable: d.controllable,
          disabledReason: d.disabledReason || null,
          enabled: Boolean(d.runtime?.enabled),
          level: Number(d.runtime?.level || 0),
          mode: d.runtime?.mode || 'constant',
          revision: Number(d.runtime?.revision || 0),
        }))
        return JSON.stringify({ ok: true, sleeping: remote.sleeping, activeCount: remote.activeCount, devices: knownDevices, meaning: remote.meaning })
      }
      if (action === 'stop_all') {
        const res = stopAllRemote(state, now, { reason: 'stop_all', commandId: args?.commandId || null })
        if (res.stoppedCount > 0) {
          saveState(F.state, res.state, now)
          flushToyConsumers(now)
          note(`工具一键全部停机：${res.stoppedCount} 台`)
        }
        return JSON.stringify({ ok: true, stoppedCount: res.stoppedCount, stoppedInstances: res.stoppedInstances, meaning: 'software_state_committed_not_model_reaction_or_unobserved_outcome' })
      }
      const charView = projectForCharacter(state, now)
      const reqId = String(args?.instanceId || '').trim()
      const reqCat = String(args?.catalogId || '').trim()
      const knownTarget = (charView.deviceInstances || []).find((x) => (reqId && x.instanceId === reqId) || (reqCat && x.catalogId === reqCat))
      if (!knownTarget) {
        return JSON.stringify({ ok: false, code: 'TOY_NOT_KNOWN_TO_CHARACTER', error: '当前已知设备中未找到该装备（或尚未向角色展示）' })
      }
      const durationMs = Number.isFinite(Number(args?.durationMin)) ? Math.max(1, Math.min(30, Number(args.durationMin))) * 60000 : undefined
      const command=action==='set_inflation'?executeManualInflation:action.startsWith('local_')?executeLocalCommand:executeRemoteCommand
      const res = command(state, {
        commandId: args?.commandId,
        instanceId: knownTarget.instanceId,
        catalogId: knownTarget.catalogId,
        expectedRevision: args?.expectedRevision,
        action: action.replace(/^local_/,''),
        level: args?.level,
        mode: args?.mode,
        durationMs,
      }, now)
      if (!res.ok) {
        return JSON.stringify({ ok: false, code: res.code, error: res.error, ...(res.actualRevision !== undefined ? { actualRevision: res.actualRevision } : {}) })
      }
      if (!res.duplicate) {
        saveState(F.state, res.state, now)
        flushToyConsumers(now)
      }
      return JSON.stringify({ ok: true, duplicate: Boolean(res.duplicate), receipt: res.receipt })
    },
  }))

  collectBodyTool(deferTool({
    name: 'body_think',
    description: '不结算任何数值，只把角色此刻心里的一句话记进身体流水（想他了、身体哪里不对劲、忽然有点难受）。',
    parameters: { text: { type: 'string', description: '她想说的那句话' } },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args) {
      const now = Date.now()
      const state = tick(now)
      const text = String(args?.text || '').trim().slice(0, 500)
      if (!text) return '没写内容。'
      try {
        appendSession(F.sessions, {
          at: new Date(now).toISOString(), kinds: ['thought'], intensity: 0, orgasms: 0, durationMin: 0,
          ejaculations: [], creampieMl: 0, thought: text,
          desireAfter: Math.round(state.desire), lonelinessAfter: Math.round(state.loneliness),
        })
      } catch (error) {
        return '记不下来：' + (error?.message ?? error)
      }
      return '记下了：' + text
    },
  }))

  collectBodyTool(deferTool({
    name: 'body_adjust',
    description: '手动调一个值：性欲、寂寞、子宫里的量、湿润度、紧致度。主人想改一下今天的状态、或者补一个特殊情况时用。',
    parameters: {
      field: { type: 'string', enum: ['desire', 'loneliness', 'wombVolume', 'wetness', 'tightness', 'sensitivity', 'mouthVolume', 'breastFullness', 'buttSoreness','analUsage'] },
      value: { type: 'number', description: '目标值（0–100；wombVolume 是 0–容量）' },
    },
    output: { schema: { type: 'string' }, render: (_a, v) => textOut(v) },
    async execute(args) {
      const now = Date.now()
      const state = tick(now)
      const v = Number(args?.value)
      if (!Number.isFinite(v)) return 'value 要给个数字。'
      switch (args?.field) {
        case 'desire': state.desire = clamp(v, 0, 100); break
        case 'loneliness': state.loneliness = clamp(v, 0, 100); break
        case 'wombVolume': state.body.womb.cumVolume = clamp(v, 0, state.body.womb.capacity); break
        case 'wetness': state.body.cunt.wetness = clamp(v, 0, 100); break
        case 'tightness': state.body.cunt.tightness = clamp(v, 0, 100); break
        case 'sensitivity': state.body.cunt.sensitivity = clamp(v, 0, 100); break
        case 'mouthVolume': state.body.mouth.cumVolume = clamp(v, 0, state.body.mouth.capacity); break
        case 'analUsage': state.body.butt.usage = clamp(v, 0, 100); break
        case 'breastFullness': state.body.lactation.milkVolume = clamp(v, 0, 100) / 100 * state.body.lactation.capacity; state.body.breasts.fullness = clamp(v, 0, 100); break
        case 'buttSoreness': state.body.butt.soreness = clamp(v, 0, 100); break
        default: return '不认识的 field：' + args?.field
      }
      state.phase = phaseOf(state).id
      saveState(F.state, state, now)
      // 阶段/数值变了，提示缓存作废
      note('手动调整 ' + args.field + ' → ' + v)
      return describe(state, now)
    },
  }))


  const toolSummary = registerBodyTools(ctx, toolDefs, {
    cfg,
    defineTool,
    textOut,
    assertToolFeature: (name) => pub.assertFeature(toolFeature(name)),
  })
  diagnostics.toolProfile = toolSummary.profile
  diagnostics.registeredTools = toolSummary.registered
  diagnostics.collapsedTools = toolSummary.collapsed
  diagnostics.omittedTools = toolSummary.omitted
  note(`工具档位 ${toolSummary.profile}：已直出 ${toolSummary.registered.length} 个工具，收敛 ${toolSummary.collapsed.length} 个低频工具，省略 ${toolSummary.omitted.length} 个退役/冗余工具`)

  // —— 面板接口 ——
  function panelPayload(now = Date.now()) {
    const state = tick(now)
    if (hasStaleMemoryEvidence(state, now)) void refreshGrowthMemoryIfNeeded(now)
    const p = phaseOf(state)
    const growth=experienceView(state,now)
    return {
      stateRevision:state.revision,
      publicProfile:pub.view(),
      activeUiTheme:growth.activeUiTheme,
      uiAppearance:growth.uiAppearance,
      coordination:coordinator.view(now),
      rest: {...sleepInfo(state,now), manual:Boolean(state.rest?.sleeping)},
      vitals: state.vitals || defaultVitals(),
      diagnostics: {...state.diagnostics,...diagnostics,lastError},
      externalSignals: activeExternalSignals(state, now, { limit: 12 }),
      candidates: (state.candidates||[]).filter(c=>c.status==='pending'),
      updatedText: new Date(state.updatedAt).toLocaleString('zh-CN', { hour12: false }),
      phase: p.id,
      phaseName: p.name,
      blurb: p.blurb,
      heatIndex: p.index,
      desire: Math.round(state.desire * 10) / 10,
      loneliness: Math.round(state.loneliness * 10) / 10,
      lastIntimacyAt: state.lastIntimacyAt,
      lastOrgasmAt: state.lastOrgasmAt,
      lastSelfPlayAt: state.lastSelfPlayAt,
      lastCreampieAt: state.lastCreampieAt || null,
      afterglowUntil: state.afterglowUntil || null,
      sulking: Boolean(state.sulking),
      sulkingSince: state.sulkingSince || null,
      sulkingReason: state.sulkingReason || '',
      sulkingCoaxCount: Number(state.sulkingCoaxCount || 0),
      sensitivePeriod: isSensitivePeriod(state, now),
      sensitiveOverride: state.sensitiveOverride ?? null,
      buffs: computeActiveBuffs(state, now),
      lewdness: lewdnessOf(state),
      intimacyTendency: lewdnessOf(state),
      intimacyStyle: intimacyStyleOf(lewdnessOf(state)),
      familiarity: state.familiarity || {},
      preferences: state.preferences || {},
      playCatalog: PLAY_CATALOG,
      erogenousZones: state.erogenousZones || {},
      erogenousZonesCatalog: EROGENOUS_ZONES_CATALOG,
      positionCatalog: POSITION_CATALOG,
      positionFamiliarity: state.positionFamiliarity || {},
      positionPreferences: state.positionPreferences || {},
      kinkCatalog: KINK_CATALOG,
      kinkFamiliarity: state.kinkFamiliarity || {},
      kinkPreferences: state.kinkPreferences || {},
      preferenceLabels: PREFERENCE_LABELS,
      equipment: Array.isArray(state.equipment) ? state.equipment : [],
      remote: getRemoteStatus(state, now),
      shopAdmin: projectForAdmin(state, now),
      wallet: state.wallet || { balance: 0, earnedTotal: 0, spentTotal: 0, syncedDay: localDay(now), syncedEffectiveTokensToday: 0 },
      unlockedItems: Array.isArray(state.unlockedItems) ? state.unlockedItems : [],
      inventory: state.inventory && typeof state.inventory === 'object' ? state.inventory : {},
      activeEffects: state.activeEffects && typeof state.activeEffects === 'object' ? state.activeEffects : {},
      toyChallenge: challengeView(state,now),
      edgingStats: state.edgingStats && typeof state.edgingStats === 'object' ? state.edgingStats : { edges: 0, maxCombo: 0, currentCombo: 0, forcedClimaxes: 0 },
      lastEdgingEvent: state.lastEdgingEvent || null,
      lastToyEggEvent: state.lastToyEggEvent || null,
      shopCatalog: SHOP_CATALOG,
      reachContext: evaluateReachContext(state, now),
      shortStates: (Array.isArray(state.shortStates) ? state.shortStates : []).filter((s) => (Date.parse(s?.expiresAt || '') || 0) > now),
      mood: state.mood || computeMood(state, now),
      habits: Array.isArray(state.habits) ? state.habits : [],
      personaAuthority: {owner:'dsh-body',live:true,historyScoped:true,character:cfg.character,policyVersion:3,growthMode:'experience'},
      personaProjection: (()=>{const p=personaManager.render({privateScope:true});return {owner:p.owner,revision:p.revision,source:p.source,traits:p.traits,available:p.available,degradedReason:p.degradedReason,applied:p.applied,dynamicOmitted:p.dynamicOmitted,lockScope:p.lockScope,policyVersion:p.policyVersion}})(),
      personality: state.personality || { archetype: 'natural_sweet', archetypeLabel: '温柔大姐姐', axes: {}, snapshots: [] },
      personalityGrowth: growth,
      reflectionDiagnostics: reflectionView(state,{external:growthExternal(now),now}),
      personalityBlend: {...computePersonalityBlend(state),referenceOnly:true},
      activityLog: (Array.isArray(state.activityLog) ? state.activityLog : []).slice(0, 30),
      recentActivityChanges: (Array.isArray(state.recentActivityChanges) ? state.recentActivityChanges : []).slice(0, 8),
      feelingSummary: describeFeeling(state, now),
      activityCatalog: ACTIVITY_CATALOG,
      personalityArchetypes: PERSONALITY_ARCHETYPES,
      roomSnapshot: readRoomSnapshot(),
      penalty: state.penalty || { level: 0, label: '', coaxNeeded: 0 },
      growthNarrative: {
        interpretations: (Array.isArray(state.eventInterpretations) ? state.eventInterpretations : []).slice(0, 10),
        beliefs: state.relationshipBeliefs || {},
        tendencies: getCoexistingTendencies(state),
        behavioralShifts: Array.isArray(state.behavioralShifts) ? state.behavioralShifts : [],
        sediments: Array.isArray(state.personaSediments) ? state.personaSediments : [],
        healingDebt: Number(state.healingDebt || 0),
      },
      sharedInteractions: Array.isArray(state.sharedInteractions) ? state.sharedInteractions : [],
      appraisalDecisions: Array.isArray(state.appraisalDecisions) ? state.appraisalDecisions.slice(0, 8) : [],
      appraisalContext: buildAppraisalContext(state, { now }),
      callTraces: diagnostics.callTraces || [],
      equipmentCatalog: EQUIPMENT_CATALOG.map(item=>({...item,effect:describeEquipmentEffect(item.id)})),
      settings: getSettings(state),
      body: state.body,
      womb: { cumVolume: state.body.womb.cumVolume, capacity: state.body.womb.capacity, absorbRate: state.body.womb.absorbRate },
      stats: state.stats,
      heat: { reachedToday: state.heat.reachedToday, maxPerDay: state.heat.maxPerDay, threshold: state.heat.threshold },
      organs: organLines(state, now),
      timeline: buildTimeline({F,state,surfcoreRoot,roomDir:cfg.roomDir,limit:100}),
      sessions: readSessions(F.sessions, 100).filter((r) => r.kinds?.includes('thought') === false),
      notes: (state.notes || []).slice(0, 5),
    }
  }

  const route = (makeBody, type) => (req, res) => {
    let body
    try { body = makeBody(req) } catch (error) { body = '生成失败：' + (error?.message ?? error) }
    if (res && typeof res.setHeader === 'function') {
      res.setHeader('content-type', type)
      res.setHeader('cache-control', 'no-store')
    }
    if (res && typeof res.end === 'function') {
      if (typeof res.writeHead === 'function') res.writeHead(200)
      res.end(body)
      return undefined
    }
    return new Response(body, { headers: { 'content-type': type, 'cache-control': 'no-store' } })
  }

  async function readReqJson(req){
    const requestPath=new URL(req.url||'/','http://localhost').pathname,limit=['/body/public/restore','/body/public/migration-check'].includes(requestPath)?MIGRATION_MAX_BYTES+1024:32*1024*1024,chunks=[];let size=0;const stream=req?.body&&typeof req.body[Symbol.asyncIterator]==='function'?req.body:req;
    if(stream&&typeof stream[Symbol.asyncIterator]==='function'){for await(const value of stream){const chunk=Buffer.from(value);size+=chunk.length;if(size>limit)throw Error('BODY_REQUEST_TOO_LARGE');chunks.push(chunk)}try{return JSON.parse(Buffer.concat(chunks).toString('utf8'))}catch{throw Error('BODY_REQUEST_INVALID_JSON')}}
    if(req&&typeof req.json==='function'){const value=await req.json();if(Buffer.byteLength(JSON.stringify(value))>limit)throw Error('BODY_REQUEST_TOO_LARGE');return value}throw Error('BODY_REQUEST_INVALID_JSON')
  }

  const postRoute = (fn) => async (req, res, peer) => {
    let body
    try {
      const headers=req?.headers;const get=n=>typeof headers?.get==='function'?headers.get(n):headers?.[n];const origin=get('origin'),host=get('host');if(get('sec-fetch-site')==='cross-site'||(origin&&host&&new URL(origin).host!==host))throw Error('BODY_ORIGIN_REJECTED：请从DSH本机面板操作')
      const input = await readReqJson(req)
      const requestPath=new URL(req.url||'/','http://localhost').pathname;
      if(requestPath==='/body/shop/use'){
        const id=String(input.id||'');if(['milk_tea','milk_tonic','lactation_elixir'].includes(id))pub.assertFeature('lactation');
        if(['aphro_oil','tingling_oil','rose_lube','tipsy_wine','strawberry_candy','edging_lock_charm'].includes(id))pub.assertFeature('body');
      }
      if(requestPath==='/body/activity'&&['tease','self_play'].includes(input.activity))pub.assertFeature('body');
      const value = await fn(input, req, peer)
      if(value?.ok!==false&&requestPath!=='/body/public/migration-check')await syncIntegrations()
      if(value?.state){
        let privateAllowed=false
        try{privateAllowed=pub.authorize(req,peer)===null}catch{}
        if(!privateAllowed){delete value.state.personalityGrowth;delete value.state.reflectionDiagnostics;delete value.state.uiAppearance;value.state.activeUiTheme='default'}
      }
      body = JSON.stringify(value)
    } catch (error) {
      body = JSON.stringify({ ok: false, code:error?.code||'BODY_OPERATION_FAILED', error: error?.message ?? String(error),hint:'刷新面板查看状态；有冲突时不要重复确认，先检查事件流水。' })
    }
    if (res && typeof res.setHeader === 'function') {
      res.setHeader('content-type', 'application/json; charset=utf-8')
      res.setHeader('cache-control', 'no-store')
    }
    if (res && typeof res.end === 'function') {
      if (typeof res.writeHead === 'function') res.writeHead(200)
      res.end(body)
      return undefined
    }
    return new Response(body, { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } })
  }

  const registerRoute = (spec) => ctx.effect(() => ctx.webServer.register({ kind: 'exact', ...spec }))
  const roomGrowthContext={agent:{session:{id:'body-public-room-'+cfg.character,header:{agentPreset:pub.presetId}}}};
  ctx.effect(()=>ctx.systemPrompt.section({name:'body-public-room-mode',order:10100,interpolate:false,text:context=>pub.companionScope(context)?roomMode(pub.settings.read()):''}));
  ctx.effect(()=>ctx.systemPrompt.context({name:'body-public-memory',order:10303,interpolate:false,text:context=>{if(!pub.privateScope(context))return '';const memory=brain.context();if(memory)pub.observe('memoryRead',{provider:'builtin'});return memory}}));
  const room=createPublicRoom({readAgreements:pub.readAgreements,readViews:()=>pub.feature('growth')?experienceView(brain.projectState()):null,readMemories:()=>brain.memories(),readGrowth:()=>pub.feature('growth')?{eligibility:reflectionDecision(brain.projectState(),{external:brain.evidence(),context:roomGrowthContext}),current:compactGrowthView(experienceView(brain.projectState())),parameters:publicGrowthSpec.parameters,rule:'成长字段可省略。只有新主人原话或已核验经历支持时才提出理解；日记不充当主人反馈，不编造未做过的行为尝试。'}:null,readPersonalityEvents:()=>pub.feature('growth')?resolveConfirmedPersonalityForRoomEvents(loadState(F.state),Date.now(),{growthEnabled:true,ownerName:pub.settings.read().ownerName}):null,readPersona:()=>[pub.feature('persona')?personaManager.render({privateScope:true,maxChars:4000,includeDynamic:pub.feature('growth')}).text:'',pub.settings.read().dailyPreset.enabled?'【日常相处风格参考】只作为表达风格，当前生活任务的输出协议仍须遵守。\n'+pub.settings.read().dailyPreset.interaction:''].filter(Boolean).join('\n\n'),readFacts:date=>{const state=projectForCharacter(loadState(F.state)),same=at=>{const t=typeof at==='number'?at:Date.parse(at);return Number.isFinite(t)&&new Date(t+28800000).toISOString().slice(0,10)===date};const known=new Set((state.deviceInstances||[]).filter(i=>i.visibility==='shared'||i.knownTo?.includes('xi')||(state.equipment||[]).includes(i.catalogId)).map(i=>i.instanceId));const shop=(state.shopTransactions||[]).filter(tx=>same(tx.at)&&(tx.mode==='together'||tx.visibility==='known'||tx.kind==='use')).map(tx=>({id:'shop:'+tx.id,at:tx.at,kind:'body-shop-receipt',text:'已确认商品事件：'+JSON.stringify({itemId:tx.itemId,kind:tx.kind,mode:tx.mode})}));const toys=(state.toyEvents||[]).filter(ev=>same(ev.at||ev.endedAt)&&ev.kind==='toy_use_completed'&&(known.has(ev.instanceId)||ev.knownToCharacter===true)).map(ev=>({id:'toy:'+ev.eventId,at:ev.at||ev.endedAt,kind:'body-toy-receipt',text:'已结束的设备使用摘要：'+JSON.stringify({catalogId:ev.catalogId,durationMin:ev.durationMin,stopReason:ev.stopReason})}));return [...shop,...toys].slice(-20)},home:pub.baseHome,character:cfg.character,settings:pub.settings,readBody:()=>loadState(F.state),identity:()=>({name:pub.settings.read().displayName,owner:pub.settings.read().ownerName}),getModel:()=>{try{return ctx.get?.('llm')||ctx.llm}catch{return null}},writeOwnerNote:input=>pub.local.note(input),commitActivity:async(activity,requestId,actor)=>{const now=Date.now(),result=changeLife(tick(now),{action:'activity',activity,requestId},{now,dailyLimit:pub.settings.read().local.dailyLimit,actor,recordActivity,stopAllRemote});if(!result.duplicate)saveState(F.state,result.state,now);const record=result.state.publicLife.records.find(r=>r.bodyEventId==='local-life:'+requestId);return {bodyEventId:record?.bodyEventId,duplicate:result.duplicate}},readSources:date=>{const checks=brain.sourceChecks(),same=at=>{const t=typeof at==='number'?at:Date.parse(at);return Number.isFinite(t)&&new Date(t+28800000).toISOString().slice(0,10)===date};return [...checks.rows.values()].filter(r=>r.kind!=='body-room'&&same(r.at)&&checks.check(r.id).valid).map(r=>({...r,text:r.text.slice(0,1000)}))},onComplete:async(run,draft)=>{try{pub.observe('room',{provider:'builtin'})}catch{}pub.observe('memoryWrite',{provider:'builtin'});if(!draft)return {status:'none'};if(!pub.feature('growth'))return {status:'disabled',reason:'性格成长已关闭'};const refs=[...(draft.sourceIds||[]),...(draft.attemptSourceIds||[])];if(refs.some(id=>!run.sourceIds.includes(id)&&!(run.purpose==='catchup'&&/^body-(absence|selfplay):/.test(id))))return {status:'failed',reason:'成长引用不在本轮已提供的记忆范围内'};const receipt=JSON.parse(await executePublicGrowth({...draft,requestId:'room-growth:'+run.id},roomGrowthContext));return {status:receipt.ok?'applied':'deferred',action:draft.action,id:receipt.id||null,reason:receipt.reflection?.reasonText||receipt.message||null,sourceIds:refs};}});pub.bindRoom(room);
  const roomHome=createRoomHome({home:pub.baseHome,character:cfg.character,cwd:path.join(charDir,'room'),presetId:pub.presetId,settings:pub.settings,service:name=>{try{return ctx.get?.(name)||ctx[name]}catch{return null}}});
  const memoryWriter=createMemoryWriter({home:pub.baseHome,character:cfg.character,settings:pub.settings,snapshot:()=>memorySnapshot({body:loadState(F.state),brain,room:pub.room?.store.read(),sessions:readSessions(F.sessions,5000)}),getAdapter:()=>{let a;try{a=ctx.get?ctx.get('bodyMemoryAdapter'):ctx.bodyMemoryAdapter}catch{}if(a?.version===2)return a;const core=globalThis[Symbol.for('dsh-xi-core')];return core?.mode==='full'&&core.roleId===cfg.character&&core.client?{version:2,id:'xi-core',character:cfg.character,capabilities:{write:true,idempotent:true},async write(event){const r=await deliverPublicBodyMemory({core,character:cfg.character,payload:{eventId:event.eventId,title:event.category+' / '+event.operation,text:event.text,detail:JSON.stringify(event),at:Date.parse(event.at)||Date.now()}});return {status:'accepted',eventId:event.eventId,ref:r.ref}}}:null}});
  const memoryTimer=setInterval(()=>{try{memoryWriter.scan();void memoryWriter.flush()}catch{}},15000);memoryTimer.unref?.();ctx.effect(()=>()=>{clearInterval(memoryTimer);memoryWriter.close()});
  registerRoute({path:'/body/public/memory-writeback',handler:route(()=>JSON.stringify({ok:true,...memoryWriter.status()}),'application/json; charset=utf-8')});
  registerRoute({path:'/body/public/memory-sync',method:'POST',handler:postRoute(async input=>{memoryWriter.scan();if(input.retry)memoryWriter.retry(input.retry);await memoryWriter.flush();return {ok:true,...memoryWriter.status()}})});
  registerRoute({path:'/body/public/memory-help',handler:route(()=>JSON.stringify({ok:true,...memoryLink.help(),writeback:memoryWriter.status()}),'application/json; charset=utf-8')});
  registerRoute({path:'/body/public/qq-help',handler:route(()=>JSON.stringify({ok:true,...qqSetupHelp(pub.settings.read(),cfg.character)}),'application/json; charset=utf-8')});
  pub.bindRoomHome(roomHome);ctx.effect(()=>()=>roomHome.close());if(typeof ctx.inject==='function')ctx.inject(['bodyWorldAdapter'],async()=>{try{await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}});
  if(typeof ctx.provide==='function')ctx.provide('bodyPublicRoom',{version:1,character:cfg.character,home:HOME,capabilities:['activity-receipt','schedule','diary','rest-budget'],status:()=>({...room.status(),home:roomHome.status()})});
  ctx.effect(()=>{const timer=setInterval(()=>{pub.syncChat();void room.tick().catch(error=>{diagnostics.publicRoom=String(error.code||error.message)})},30000);timer.unref?.();return async()=>{clearInterval(timer);await room.close()}});
  if(typeof ctx.inject==='function')ctx.inject(['agentPresets'],async scope=>{const dispose=await scope.agentPresets.register({id:pub.presetId,name:'大肥鱼日常 · '+pub.settings.read().displayName,description:'小窝专属日常相处：自然聊天，保留原人设；普通工作会话和全局默认预设不变。',order:60,plugins:[{id:'body-public-tools',name:new URL('./public-agent.js',import.meta.url).href},{id:'time-context',name:'@deepseek-ai/dsh-time-context'}]});scope.effect(()=>dispose);try{await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}});
  if(typeof ctx.inject==='function')ctx.inject(['workspaceController','sessionController','agentPresets'],async()=>{try{await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}});
  if(typeof ctx.inject==='function')ctx.inject(['workspaceController','sessionController','sessionQuery','agentPresets'],async()=>{try{await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}});
  ctx.effect(()=>ctx.systemPrompt.context({name:'body-public-memory-world-rules',order:10300,interpolate:false,text:context=>pub.worldScope(context)&&pub.feature('body')?bodyRules(context,[bodyPreset(context)]):''}));
  registerRoute({path:'/body/public/world',handler:route(()=>JSON.stringify({ok:true,world:pub.worldStatus()}),'application/json; charset=utf-8')});
  ctx.effect(()=>ctx.systemPrompt.context({name:'body-public-memory-world-growth',order:10304,interpolate:false,text:context=>pub.worldScope(context)&&pub.settings.read().world.growthContext&&pub.feature('growth')?'【Body成长补充】仅作为可修订的行为理解，不替换世界人设与“我”文件。\n'+personaManager.dynamic({privateScope:true,maxChars:1800}):''}));
  registerRoute({path:'/body/public/room',handler:route(()=>JSON.stringify({ok:true,room:{...room.status(),home:roomHome.status()}}),'application/json; charset=utf-8')});
  registerRoute({path:'/body/public/room-wake',method:'POST',handler:postRoute(async input=>({...(await room.wake({requestId:input.requestId,kind:input.kind,date:input.date,automatic:false})),room:room.status(),state:panelPayload()}))});
  registerRoute({path:'/body/public/room-interact',method:'POST',handler:postRoute(async input=>({...(await room.interact(input)),room:room.status(),state:panelPayload()}))});
  registerRoute({path:'/body/public/room-retract',method:'POST',handler:postRoute(async input=>{room.retractDiary(input);saveState(F.state,loadState(F.state));return {ok:true,room:room.status(),state:panelPayload()}})});
  registerRoute({path:'/body/public/room-chat',method:'POST',handler:postRoute(async()=>{const home=await roomHome.ensure();if(home.status!=='ready')throw Error(home.error||'请先启用小窝');return {ok:true,...home,preset:pub.presetId}})});
  registerRoute({path:'/body/public/room-models',method:'POST',handler:postRoute(async input=>{const llm=ctx.get?.('llm');if(!llm)return {ok:true,providers:[],models:[]};const provider=input.provider;return {ok:true,providers:llm.listProviders().map(p=>({id:p.id,name:p.name||p.id})),models:provider?(await llm.listModels(provider)).slice(0,200).map(m=>({id:m.id,name:m.name||m.id})):[]}})});
  ctx.tools.register(defineTool({
    name:'body_room_status',description:'查询小窝心情、计划、日记状态与预算。日记、活动和回执按 detail 分页。手记不是主人反馈。',
    parameters:statusParams('room'),output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},
    execute(args){return roomView(room.status(),args)}
  }))
  if(typeof ctx.systemPrompt.context==='function')ctx.effect(()=>ctx.systemPrompt.context({
    name:'body-private-agreements',order:10305,interpolate:false,text:context=>{
      if(!pub.privateScope(context)||!pub.feature('growth'))return ''
      const state=loadState(F.state)
      if(state.selfGrowth?.paused||state.personality?.locked||state.selfGrowth?.corePersona?.locked)return ''
      return agreementText(pub.readAgreements())
    }
  }))
  const dailyPresetEditor=createDailyPresetEditor({settings:pub.settings,manager:personaManager,ensurePersona:pub.ensurePersona});
  registerRoute({path:'/body/public/daily-preset',handler:route(()=>JSON.stringify(dailyPresetEditor.read()),'application/json; charset=utf-8')});
  registerRoute({path:'/body/public/daily-preset-save',method:'POST',handler:postRoute(async input=>({...dailyPresetEditor.save(input),profile:pub.view(),state:panelPayload()}))});
  registerRoute({path:'/body/public/config',handler:route(()=>JSON.stringify({ok:true,profile:pub.view()}),'application/json; charset=utf-8')})
  registerRoute({path:'/body/public/sessions',handler:async(req,res)=>{
    let payload
    try{payload=JSON.stringify({ok:true,...(await pub.listBindableSessions())})}
    catch(error){payload=JSON.stringify({ok:false,error:String(error?.message||error)})}
    if(res&&typeof res.setHeader==='function'){res.setHeader('content-type','application/json; charset=utf-8');res.setHeader('cache-control','no-store')}
    if(res&&typeof res.end==='function'){if(typeof res.writeHead==='function')res.writeHead(200);res.end(payload);return undefined}
    return new Response(payload,{headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})
  }})
  registerRoute({path:'/body/public/experience',handler:route(()=>JSON.stringify({ok:true,experience:pub.experience()}),'application/json; charset=utf-8')})
  registerRoute({path:'/body/public/settings',method:'POST',handler:postRoute(async input=>{
    memoryWriter.scan();pub.settings.transaction(input,()=>{if(input.room?.enabled===false||input.room?.autoEnabled===false)pub.room?.cancel();pub.ensurePersona();let state=pub.initializeState(loadState(F.state));if(!pub.feature('toys')){state=stopAllRemote(state,Date.now(),{reason:'feature_disabled'}).state;resetToyChallenge(state,Date.now(),'feature_disabled')}saveState(F.state,state,Date.now())})
    memoryWriter.scan();
    try{pub.worldAdapter()?.refresh?.();await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}
    return {ok:true,profile:pub.view(),state:panelPayload()}
  })})
  registerRoute({path:'/body/public/settings-reset',method:'POST',handler:postRoute(async input=>{
    const now=Date.now()
    const backup=pub.data.backup({kind:'auto',label:'重置设置前自动保护'})
    memoryWriter.scan()
    pub.settings.reset({expectedRevision:input?.expectedRevision})
    pub.room?.cancel()
    let state=tick(now)
    const next=structuredClone(state)
    next.settings={...DEFAULT_BODY_SETTINGS}
    next.sensitiveOverride=null
    next.heat.maxPerDay=Math.max(0,Math.round(DEFAULT_BODY_SETTINGS.maxReachPerDay))
    next.heat.quietFrom=Math.round(DEFAULT_BODY_SETTINGS.quietStart)
    next.heat.quietTo=Math.round(DEFAULT_BODY_SETTINGS.quietEnd)
    diagnostics.qqReviewMode=DEFAULT_BODY_SETTINGS.qqReviewMode
    state=pub.initializeState(next)
    if(!pub.feature('toys')){state=stopAllRemote(state,now,{reason:'settings_reset'}).state;resetToyChallenge(state,now,'settings_reset')}
    saveState(F.state,state,now)
    memoryWriter.scan()
    try{pub.worldAdapter()?.refresh?.();await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}
    note('已重置所有插件设置与调参为默认值（已自动备份）')
    return {ok:true,reset:true,backup,profile:pub.view(),state:panelPayload(now)}
  })})
  registerRoute({path:'/body/public/brain',handler:route(()=>JSON.stringify({ok:true,brain:brain.status()}),'application/json; charset=utf-8')});
  registerRoute({path:'/body/public/memories',handler:route(req=>{const u=new URL(req.url,'http://localhost');return JSON.stringify({ok:true,...brain.search({query:u.searchParams.get('q')||'',sourceId:u.searchParams.get('sourceId')||undefined})})},'application/json; charset=utf-8')});
  registerRoute({path:'/body/public/local',handler:route(req=>{const u=new URL(req.url,'http://localhost');return JSON.stringify({ok:true,status:pub.local.status(),records:pub.local.list({query:u.searchParams.get('q')||'',includeRevoked:true})})},'application/json; charset=utf-8')})
  registerRoute({path:'/body/public/local-note',method:'POST',handler:postRoute(async input=>({ok:true,...pub.local.note(input)}))})
  registerRoute({path:'/body/public/local-retract',method:'POST',handler:postRoute(async input=>{const result=pub.local.retract(input);const now=Date.now();saveState(F.state,loadState(F.state),now);return {ok:true,...result,state:panelPayload(now)}})})
  registerRoute({path:'/body/public/life',handler:route(()=>JSON.stringify({ok:true,enabled:pub.settings.read().local.life,life:{...lifeView(loadState(F.state)),interests:pub.settings.read().local.interests}}),'application/json; charset=utf-8')})
  registerRoute({path:'/body/public/life-action',method:'POST',handler:postRoute(async input=>{if(!pub.settings.read().local.life)throw Error('简化生活已关闭');const now=Date.now(),result=changeLife(tick(now),input,{now,dailyLimit:pub.settings.read().local.dailyLimit,recordActivity,stopAllRemote});if(!result.duplicate)saveState(F.state,result.state,now);return {ok:true,duplicate:result.duplicate,life:lifeView(result.state,now),state:panelPayload(now)}})})
  ctx.tools.register(defineTool({name:'body_life_activity',description:'仅在当前私人对话确实选择做一件角色的虚构小事时调用。先读 body_simple_life 核对兴趣、休眠与活动额度。不能把它写成与用户共同发生的真实事件；不补演离线生活，不改变用户意愿。重复请求复用 requestId。',parameters:{activity:{type:'string',enum:['draw','game','eat','rest','watch_video']},requestId:{type:'string'}},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(args){if(!pub.settings.read().local.life)throw Error('简化生活已关闭');const now=Date.now(),result=changeLife(tick(now),{action:'activity',activity:args.activity,requestId:args.requestId},{now,dailyLimit:pub.settings.read().local.dailyLimit,actor:'model-choice',recordActivity,stopAllRemote});if(!result.duplicate)saveState(F.state,result.state,now);return JSON.stringify({ok:true,duplicate:result.duplicate,record:result.state.publicLife.records.at(-1),fictional:true})}}))
  ctx.tools.register(defineTool({name:'body_simple_life',description:'只读本机简化生活状态、计划和最近已确认活动。计划未确认就不是已发生的经历；本地回顾不是模型反思。',parameters:{},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(){if(!pub.settings.read().local.life)return JSON.stringify({ok:false,error:'简化生活已关闭'});const view=lifeView(loadState(F.state));return JSON.stringify({ok:true,...view,interests:pub.settings.read().local.interests,requests:undefined,records:view.records.slice(-12),plans:view.plans.slice(-20)})}}))
  ctx.tools.register(defineTool({name:'body_experiences',description:'检索本机轻量经历。返回可核对的原消息来源、主人自述或模型表达；这些文字不等于客观发生的事实。只读，不结算身体。',parameters:{query:{type:'string'},sourceId:{type:'string'}},output:{schema:{type:'string'},render:(_a,v)=>textOut(v)},execute(args){const found=brain.search(args);if(found.records.length)pub.observe('memoryRead',{provider:'builtin'});return JSON.stringify({ok:true,...found})}}))
  registerRoute({path:'/body/public/export',handler:route(()=>JSON.stringify(pub.data.capture()),'application/json; charset=utf-8')})
  registerRoute({path:'/body/public/backups',handler:route(()=>JSON.stringify({ok:true,saveDir:pub.data.paths.saves,slotCount:pub.data.slotCount,backups:pub.data.list()}),'application/json; charset=utf-8')})
  registerRoute({path:'/body/public/backup',method:'POST',handler:postRoute(async input=>{const b=pub.data.backup(input||{});return {ok:true,backup:b,backups:pub.data.list(),saveDir:pub.data.paths.saves}})})
  registerRoute({path:'/body/public/backup/delete',method:'POST',handler:postRoute(async input=>{const res=pub.data.deleteBackup(input?.id);return {ok:true,...res,backups:pub.data.list()}})})
  registerRoute({path:'/body/public/backup/rename',method:'POST',handler:postRoute(async input=>{const b=pub.data.renameBackup(input?.id,input?.label);return {ok:true,backup:b,backups:pub.data.list()}})})
  registerRoute({path:'/body/public/backup/download',handler:(req,res,peer)=>{
    try{
      const id=new URL(req.url||'/','http://localhost').searchParams.get('id')||''
      const raw=pub.data.readBackupRaw(id)
      const headers={'content-type':'application/json; charset=utf-8','content-disposition':`attachment; filename="${id.replace(/[^A-Za-z0-9_.-]/g,'_')}"`,'cache-control':'no-store'}
      if(res?.end){res.writeHead(200,headers);res.end(raw);return}
      return new Response(raw,{status:200,headers})
    }catch(error){
      const body=JSON.stringify({ok:false,error:String(error?.message||error)})
      if(res?.end){res.writeHead(400,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(body);return}
      return new Response(body,{status:400,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})
    }
  }})
  registerRoute({path:'/body/public/migration-check',method:'POST',handler:postRoute(async input=>({ok:true,migration:pub.data.inspect(input.save)}))})
  registerRoute({path:'/body/public/restore',method:'POST',handler:postRoute(async input=>{
    const save=input.id?pub.data.readBackup(input.id):input.save;pub.data.validate(save);memoryWriter.reset();pub.room?.cancel();
    let state=loadState(F.state);state=stopAllRemote(state,Date.now(),{reason:'restore'}).state;saveState(F.state,state,Date.now());
    const result=pub.data.restore(save,{keepBindings:Boolean(input.keepBindings),backupLabel:input.id?'读档前自动保护':'导入前自动保护'});try{await roomHome.ensure()}catch(error){diagnostics.publicRoomHome=String(error.message)}return {ok:true,...result,backups:pub.data.list(),state:panelPayload()}
  })})
  registerRoute({path:'/body/public/portrait',method:'POST',handler:postRoute(async input=>({ok:true,image:pub.assets.upload(input),profile:pub.view()}))})

  try {
    const linkage=()=>linkageStatus({state:loadState(F.state),F,roomDir:cfg.roomDir,coordinator,diagnostics})
    registerRoute({path:'/body/persona-preview',handler:(req,res,peer)=>{
      const respond=(status,data)=>{const body=JSON.stringify(data);if(res?.end){res.writeHead(status,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(body);return}return new Response(body,{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store'}})}
      if(req?.method!=='GET')return respond(405,{ok:false,error:'只支持读取预览'})
      const denied=pub.authorize(req,peer)
      if(denied===503)return respond(503,{ok:false,error:'本机登录校验暂不可用'})
      if(denied!==null)return respond(typeof denied==='number'?denied:403,{ok:false,error:'请从已登录的 DSH 界面查看人设'})
      const u=new URL(req.url||'/','http://localhost'),scope=u.searchParams.get('scope')||'owner'
      const scopes={owner:{scene:'qq-private',privateScope:true,maxChars:6000},group:{scene:'qq-group',privateScope:false,maxChars:6000},other:{scene:'qq-private',privateScope:false,maxChars:6000},bili:{scene:'bili',privateScope:false,maxChars:2200},room:{scene:'room',privateScope:true,maxChars:8000},native:{scene:'',privateScope:true,maxChars:8000}}
      if(!scopes[scope])return respond(400,{ok:false,error:'未知预览场景'})
      const sc=scopes[scope],projection=personaManager.render(sc),staticProj=personaManager.render({...sc,includeDynamic:false}),dynamicText=personaManager.dynamic({privateScope:sc.privateScope,maxChars:3200});let bodyContextText='';if(sc.privateScope){try{bodyContextText=promptSection(tick(Date.now()),Date.now())||''}catch{}}return respond(200,{ok:true,scope,projection,staticText:staticProj.text||'',dynamicText:dynamicText||'',bodyContextText})
    }})
    registerRoute({path:'/body/growth/manage',method:'POST',handler:postRoute(async(input,req,peer)=>{
      if(pub.authorize(req,peer)!==null)throw Error('GROWTH_LOGIN_REQUIRED：请从已登录的本机界面操作')
      if(!['pause','resume','retract','restore','public','rollback_core','lock_core','set_ui_theme'].includes(input.action))throw Error('GROWTH_ADMIN_ACTION_INVALID')
      const now=Date.now(),state=tick(now),result=applyExperienceGrowth(state,input,{now,admin:true});saveState(F.state,result.state,now);return {ok:true,state:panelPayload(now)}
    })})
    registerRoute({path:'/body/linkage',handler:route(()=>JSON.stringify(linkage()),'application/json; charset=utf-8')})
    registerRoute({path:'/body/linkage/',handler:route(()=>LINKAGE_PAGE,'text/html; charset=utf-8')})
    registerRoute({path:'/body/linkage/retry',method:'POST',handler:postRoute(async()=>{tick();await syncIntegrations();return {ok:true,status:linkage()}})})
    // DSH indexes exact routes by path, not by HTTP method. Register once.
    const coordinationGet=route(()=>JSON.stringify(coordinator.view()),'application/json; charset=utf-8')
    const coordinationPost=postRoute(async input=>({ok:true,settings:coordinator.configure(input),coordination:coordinator.view()}))
    registerRoute({path:'/body/coordination',handler:(req,res)=>{
      const method=String(req?.method||'GET').toUpperCase()
      if(method==='GET')return coordinationGet(req,res)
      if(method==='POST')return coordinationPost(req,res)
      if(res&&typeof res.end==='function'){res.statusCode=405;res.setHeader?.('allow','GET, POST');res.end('Method Not Allowed');return}
      return new Response('Method Not Allowed',{status:405,headers:{allow:'GET, POST'}})
    }})
    const extSignalGet=route(()=>JSON.stringify({ok:true,signals:activeExternalSignals(tick(Date.now()),Date.now(),{limit:24})}),'application/json; charset=utf-8')
    const extSignalPost=postRoute(async input=>{
      const now=Date.now(),state=tick(now),action=String(input?.action||'ingest').trim().toLowerCase()
      if(action==='clear'){
        const res=clearExternalSignals(state,{id:input?.id||input?.eventId||'',source:input?.source||''},now)
        saveState(F.state,res.state,now)
        return {ok:true,removed:res.removed,activeCount:res.activeCount}
      }
      const res=ingestExternalSignal(state,input,now)
      if(!res.duplicate)saveState(F.state,res.state,now)
      return {ok:true,duplicate:res.duplicate,signal:res.signal,activeCount:res.activeCount}
    })
    registerRoute({path:'/body/external-signal',handler:(req,res)=>{
      const method=String(req?.method||'GET').toUpperCase()
      if(method==='GET')return extSignalGet(req,res)
      if(method==='POST')return extSignalPost(req,res)
      if(res&&typeof res.end==='function'){res.statusCode=405;res.setHeader?.('allow','GET, POST');res.end('Method Not Allowed');return}
      return new Response('Method Not Allowed',{status:405,headers:{allow:'GET, POST'}})
    }})
    registerRoute({path:'/body/sleep',method:'POST',handler:postRoute(async input=>{
      if(typeof input.sleeping!=='boolean')throw Error('sleeping必须为boolean')
      let state=tick(),now=Date.now();
      if(state.rest?.sleeping&&!input.sleeping&&state.rest.since)state.sleepIntervals=[...(state.sleepIntervals||[]),{from:state.rest.since,until:new Date(now).toISOString()}].slice(-256)
      if(state.rest?.sleeping!==input.sleeping)state.rest={sleeping:input.sleeping,since:new Date(now).toISOString()};
      if(input.sleeping){
        const stopped=stopAllRemote(state,now,{reason:'sleep'})
        if(stopped.stoppedCount>0){state=stopped.state;note(`进入休眠，已自动停机 ${stopped.stoppedCount} 个无线设备`)}
      }
      saveState(F.state,state,now)
      return {ok:true,state:panelPayload()}
    })})
    registerRoute({path:'/body/lactation',method:'POST',handler:postRoute(async input=>{
      const state=tick(),now=Date.now();
      if(input.action!==undefined && !['express','feeding'].includes(input.action))throw Error('LACTATION_INVALID_ACTION');
      if(input.action)throw Error('LACTATION_CONFIRM_REQUIRED：请先准备互动并确认后执行');
      if(typeof input.active==='boolean'){
        state.body.lactation.active=input.active;
        note(input.active?'开启泌乳系统':'关闭泌乳系统');
      }
      saveState(F.state,state,now);
      return {ok:true,state:panelPayload()};
    })})
    const sendPanelInteractionFeedback = async ({ req, descriptor, eventId, now }) => dispatchPanelFeedback({
      state: loadState(F.state, now),
      saveQqTimestamp: (ts) => {
        const latest = loadState(F.state, now)
        latest.lastPanelQqAt = ts
        saveState(F.state, latest, now)
      },
      surfcoreRoot,
      roomOrigin: resolveRoomOrigin(req),
      ...(!pub.feature('qq')?{triggerQq:async()=>({ok:true,skipped:true,reason:'feature_disabled'})}:{}),
      ...(!pub.feature('room')?{wakeRoom:async()=>({ok:true,skipped:true,reason:'feature_disabled'})}:{}),
      eventId,
      now,
      ...descriptor,
    })
    registerRoute({path:'/body/lactation/interaction',method:'POST',handler:postRoute(async (input, req)=>{
      const now=Date.now();let state=tick(now)
      if(input.action==='prepare'){
        const request=prepareMilkInteraction(state,input,now);saveState(F.state,state,now)
        return {ok:true,request,state:panelPayload(now)}
      }
      const reqItem=(state.lactationRequests||[]).find(x=>x.id===input.requestId)
      if(!reqItem)throw Error('LACTATION_REQUEST_MISSING')
      if(input.action==='cancel'){
        if(reqItem.status==='pending')reqItem.status='cancelled'
        saveState(F.state,state,now);return {ok:true,state:panelPayload(now)}
      }
      if(input.action!=='confirm')throw Error('LACTATION_INVALID_ACTION')
      if(reqItem.status==='confirmed')return {ok:true,duplicate:true,state:panelPayload(now)}
      if(reqItem.status!=='pending'||reqItem.expiresAt<=now)throw Error('LACTATION_REQUEST_EXPIRED')
      if(isSleeping(state,now))throw Error('BODY_SLEEPING')
      let milkPumpRevealed=false
      if(reqItem.method==='express'){
        if(!(state.unlockedItems||[]).includes('milk_pump'))throw Error('MILK_PUMP_REQUIRED')
        const shown=revealItemToCharacter(state,{catalogId:'milk_pump',eventId:'milk-show-'+reqItem.id},now,{surfcoreRoot,character:cfg.character})
        if(!shown.ok)throw Error(shown.error);milkPumpRevealed=Boolean(shown.revealEvent&&!shown.duplicate);state=shown.state;saveState(F.state,state,now)
      }
      const result=commitEvent(F,{eventId:'milk-interaction-'+reqItem.id,lactationOnly:true,milkAction:reqItem.method,milkDurationMin:reqItem.durationMin,source:'owner-panel'},now)
      state=loadState(F.state,now)
      const saved=state.lactationRequests.find(x=>x.id===reqItem.id);saved.status='confirmed';saved.eventId=result.record.eventId
      saveState(F.state,state,now);flushLactationJobs(now)
      let feedback = {}
      if (!result.duplicate && Number(result.record?.lactationRelease?.releasedMl || 0) > 0) {
        feedback = await sendPanelInteractionFeedback({
          req,
          eventId: result.record.eventId,
          now,
          descriptor: describeMilkInteraction({
            method: reqItem.method,
            durationMin: reqItem.durationMin,
            release: result.record.lactationRelease,
            eventId: result.record.eventId,
            milkPumpRevealed,
          }),
        })
      }
      return {ok:true,duplicate:result.duplicate,lactationRelease:result.record.lactationRelease,...feedback,state:panelPayload(now)}
    })})
    registerRoute({path:'/body/mouth/clear',method:'POST',handler:postRoute(async (input, req)=>{
      const now=Date.now(),base=tick(now)
      if(isSleeping(base,now))throw Error('BODY_SLEEPING')
      const result=commitEvent(F,{eventId:input.eventId||randomUUID(),oralClearOnly:true,oralClearAction:input.action,oralClearVolume:input.volume,source:'owner-panel'},now)
      flushLactationJobs(now)
      let feedback = {}
      if (!result.duplicate && Number(result.record?.oralClear?.removedMl || 0) > 0) {
        feedback = await sendPanelInteractionFeedback({
          req,
          eventId: result.record.eventId,
          now,
          descriptor: describeOralClearInteraction({
            action: result.record.oralClear.action,
            oralClear: result.record.oralClear,
            eventId: result.record.eventId,
          }),
        })
      }
      return {ok:true,duplicate:result.duplicate,oralClear:result.record?.oralClear,...feedback,state:panelPayload(now)}
    })})
    registerRoute({path:'/body/vitals',method:'POST',handler:postRoute(async input=>{
      const state=tick();for(const key of ['energy','fatigue','comfort','hunger'])if(input[key]!==undefined){const n=Number(input[key]);if(!Number.isFinite(n))throw Error('状态值必须为数字');state.vitals[key]=clamp(n,0,100)}
      saveState(F.state,state);return {ok:true,state:panelPayload()}
    })})
    registerRoute({path:'/body/events/review',method:'POST',handler:postRoute(async input=>{
      const state=tick(),candidate=(state.candidates||[]).find(c=>c.id===input.id)
      if(!candidate||candidate.status!=='pending')throw Error('候选不存在或已处理')
      if(input.action==='reject'){candidate.status='rejected';saveState(F.state,state);return {ok:true,state:panelPayload()}}
      if(input.action!=='confirm')throw Error('action必须为confirm或reject')
      if(isSleeping(state))throw Error('BODY_SLEEPING：醒来后再确认')
      // Require actual parameters supplied by the operator; do not convert detector guesses into facts.
      if(!input.event || !Array.isArray(input.event.kinds)||!input.event.kinds.length)throw Error('确认时必须明确提供事件参数')
      const result=commitEvent(F,{...input.event,eventId:candidate.id,sourceMessageIds:candidate.sourceMessageIds,occurredAt:input.event.occurredAt||candidate.occurredAt,source:'review-confirmed'})
      const latest=loadState(F.state);const c=latest.candidates.find(c=>c.id===input.id);c.status='confirmed';saveState(F.state,latest)
      // Confirmed detector events use the same durable event effects.

      return {ok:true,duplicate:result.duplicate,state:panelPayload()}
    })})
    registerRoute({path:'/body/personality/lock',method:'POST',handler:postRoute(async input=>{
      const now=Date.now(),state=tick(now),next=structuredClone(state),locked=Boolean(input?.locked);
      const frozenBlend=locked?{...computePersonalityBlend({...next,personality:{...(next.personality||{}),locked:false,lockedBlend:null}}),locked:true}:null;
      next.personality={...(next.personality||{}),locked,lockedBlend:frozenBlend};
      saveState(F.state,next,now);invalidatePrompt();
      note(locked?'已锁定当前性格混合比例':'已解除性格锁定，恢复自由演化');
      return {ok:true,state:panelPayload(now)};
    })})
    registerRoute({path:'/body/events/clear-pending',method:'POST',handler:postRoute(async ()=>{
      const now=Date.now(),state=tick(now),next=structuredClone(state);let cleared=0;
      next.candidates=(next.candidates||[]).map(c=>{if(c.status==='pending'){cleared++;return{...c,status:'rejected'}}return c});
      if(cleared>0){saveState(F.state,next,now);note('已一键忽略 '+cleared+' 条待核对草稿')}
      return {ok:true,cleared,state:panelPayload(now)}
    })})
    registerRoute({path:'/body/events/undo',method:'POST',handler:postRoute(async input=>{
      const id=String(input.eventId||'');undoLatestEvent(F,id);invalidatePrompt();return {ok:true,state:panelPayload()}
    })})
    registerRoute({path:'/body/timeline',handler:route(req=>{const u=new URL(req?.url||'/','http://localhost');return JSON.stringify(buildTimeline({F,state:tick(),surfcoreRoot,roomDir:cfg.roomDir,limit:Math.max(1,Math.min(1000,Number(u.searchParams.get('limit'))||100)),offset:Math.max(0,Number(u.searchParams.get('offset'))||0)}))},'application/json; charset=utf-8')})
    registerRoute({ path: '/body/state.json', handler: (req,res,peer)=>{try{const view=panelPayload();let growthReadAllowed=false;try{growthReadAllowed=pub.authorize(req,peer)===null}catch{}if(!growthReadAllowed){delete view.personalityGrowth;delete view.reflectionDiagnostics;delete view.uiAppearance;view.activeUiTheme='default';}const payload=JSON.stringify(view);return route(()=>payload,'application/json; charset=utf-8')(req,res)}catch(error){const data=JSON.stringify({ok:false,code:error.code||'BODY_STATE_UNAVAILABLE',error:error.message});if(res?.end){res.writeHead(503,{'content-type':'application/json; charset=utf-8','cache-control':'no-store'});res.end(data);return}return new Response(data,{status:503,headers:{'content-type':'application/json; charset=utf-8'}})}} })
    registerRoute({
      path: '/body/settings',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const next = structuredClone(state)
        const s = input?.reset === true ? { ...DEFAULT_BODY_SETTINGS } : { ...getSettings(next) }
        if (input?.reset === true) {
          next.sensitiveOverride = null
        } else {
          for (const k of ['growthMin', 'growthMax', 'freezeStart', 'freezeEnd', 'quietStart', 'quietEnd', 'maxReachPerDay', 'reachMinGapH', 'reachMaxGapH', 'selfPlayHeatProb', 'selfPlayOverflowProb', 'qqScanIntervalMin', 'qqAfterglowBlockMin']) {
            if (input[k] !== undefined && Number.isFinite(Number(input[k]))) s[k] = Number(input[k])
          }
          if (input.qqReviewMode !== undefined) {
            const mode = String(input.qqReviewMode || '').trim()
            if (!['auto', 'manual', 'off'].includes(mode)) throw Error('qqReviewMode 仅支持 auto / manual / off')
            s.qqReviewMode = mode
          }
          if (input.sensitivePeriodEnabled !== undefined) s.sensitivePeriodEnabled = Boolean(input.sensitivePeriodEnabled)
          if (input.sensitiveOverride === true || input.sensitiveOverride === false || input.sensitiveOverride === null) {
            next.sensitiveOverride = input.sensitiveOverride
          }
        }
        if(s.growthMin<0||s.growthMax<s.growthMin||s.reachMinGapH<=0||s.reachMaxGapH<s.reachMinGapH||s.maxReachPerDay<0)throw Error('增长/冷却/配额范围无效');
        for(const key of ['freezeStart','freezeEnd','quietStart','quietEnd'])if(s[key]<0||s[key]>=24)throw Error('时间必须在0到24小时之间');
        for(const key of ['selfPlayHeatProb','selfPlayOverflowProb'])if(s[key]<0||s[key]>1)throw Error('概率必须在0到1之间');
        if(s.qqScanIntervalMin<1||s.qqScanIntervalMin>60||s.qqAfterglowBlockMin<0||s.qqAfterglowBlockMin>180)throw Error('自动审核扫描/余韵屏蔽分钟数超出范围');
        diagnostics.qqReviewMode = s.qqReviewMode
        next.settings = s
        next.heat.maxPerDay = Math.max(0, Math.round(s.maxReachPerDay))
        next.heat.quietFrom = Math.round(s.quietStart)
        next.heat.quietTo = Math.round(s.quietEnd)
        saveState(F.state, next, now)
        note(input?.reset === true ? '面板已恢复默认调参设置' : '面板更新了调参设置')
        return { ok: true, reset: input?.reset === true, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/equip',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const id = String(input?.id || '').trim()
        const item = EQUIPMENT_CATALOG.find((x) => x.id === id)
        if (!item) return { ok: false, error: '未知装备' }
        const state = tick(now)
        let next = structuredClone(state)
        const cur = new Set(Array.isArray(next.equipment) ? next.equipment : [])
        const on = input?.equipped !== undefined ? Boolean(input.equipped) : !cur.has(id)
        const explicitEventId = input?.eventId !== undefined ? String(input.eventId || '').trim().slice(0, 160) : ''
        if (explicitEventId) {
          const prevEquip = (Array.isArray(next.appliedEquipEvents) ? next.appliedEquipEvents : []).find((x) => x.id === explicitEventId)
          if (prevEquip) {
            if (prevEquip.itemId !== id || prevEquip.equipped !== on) {
              return { ok: false, code: 'EQUIP_EVENT_CONFLICT', error: '装备事件ID与原请求不一致' }
            }
            return { ok: true, duplicate: true, state: panelPayload(now) }
          }
        }
        if(cur.has(id)===on)return {ok:true,duplicate:true,state:panelPayload(now)}
        const swappedOut = []
        if (on) {
          const unlocked = Array.isArray(next.unlockedItems) ? next.unlockedItems : []
          if (!item.free && !unlocked.includes(id)) {
            return { ok: false, error: '该物品尚未解锁，请先在商店购买' }
          }
          // 同部位互斥：佩戴同一 group 的新装备时，自动摘下该部位原有装备（并停机旧设备）
          if (item.group) {
            for (const other of EQUIPMENT_CATALOG) {
              if (other.id !== item.id && other.group === item.group && cur.has(other.id)) {
                cur.delete(other.id)
                swappedOut.push(other.id)
              }
            }
          }
          cur.add(id)
          // 实际佩戴到身上时，仅同步公开被佩戴的这一件实例给角色（不影响其他秘藏库存）
          ensureToyState(next, now)
          const wornInst = (next.deviceInstances || []).find((x) => x.catalogId === id)
          if (wornInst && wornInst.visibility !== 'shared') {
            wornInst.visibility = 'shared'
            wornInst.knownTo = [...new Set([...(wornInst.knownTo || ['owner', 'system']), 'xi'])]
            wornInst.revealedAt = wornInst.revealedAt || new Date(now).toISOString()
          }
        } else cur.delete(id)
        next.equipment = [...cur]
        if (!on) {
          const stopped = stopDevicesForCatalogIds(next, [id], now, 'unequip')
          if (stopped.stoppedCount > 0) next = stopped.state
        } else if (swappedOut.length) {
          const stopped = stopDevicesForCatalogIds(next, swappedOut, now, 'slot_swap')
          if (stopped.stoppedCount > 0) next = stopped.state
        }
        const equipEventId = explicitEventId || `equip-${id}-${on ? 'on' : 'off'}-${now}`
        if (explicitEventId) {
          next.appliedEquipEvents = [...(Array.isArray(next.appliedEquipEvents) ? next.appliedEquipEvents : []), { id: equipEventId, itemId: id, equipped: on, at: new Date(now).toISOString() }].slice(-500)
        }
        queueBodyMemory(next, {
          surfcoreRoot,
          character: cfg.character,
          eventId: equipEventId,
          title: `装备变更：${on ? '佩戴' : '摘下'}${item.name}`,
          text: on ? `面板操作佩戴了${item.name}（${item.prompt}）。` : `面板操作摘下了${item.name}。`,
          detail: item.effect,
          importance: 70,
          at: now,
        })
        saveState(F.state, next, now)
        await flushMemory()
        note(`${on ? '佩戴' : '摘下'}装备：${item.name}`)
        return { ok: true, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/shop/visit',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = manageShopVisit(state, input || {}, now)
        if (!res.ok) return { ok: false, code: res.code, error: res.error }
        if (!res.duplicate) saveState(F.state, res.state, now)
        return { ok: true, duplicate: Boolean(res.duplicate), visit: res.visit, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/shop/buy',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = executeShopPurchase(state, input || {}, now, { surfcoreRoot, character: cfg.character })
        if (!res.ok) {
          if (res.code === 'SHOP_MISSING_TRANSACTION_ID' || res.code === 'SHOP_TRANSACTION_CONFLICT') {
            throw Error(res.error)
          }
          return { ok: false, code: res.code, error: res.error }
        }
        if (!res.duplicate) {
          saveState(F.state, res.state, now)
          const item = SHOP_CATALOG.find((x) => x.id === res.transaction.itemId)
          note(`商店购买(${res.mode})：${item?.name || res.transaction.itemId}（-${res.transaction.price} 鲸元券）`)
        }
        return {
          ok: true,
          duplicate: Boolean(res.duplicate),
          mode: res.transaction?.mode || res.mode || 'solo',
          visibility: res.transaction?.visibility || res.visibility || 'owner_only',
          transaction: res.transaction,
          purchaseEvent: res.purchaseEvent,
          state: panelPayload(now),
        }
      }),
    })
    registerRoute({
      path: '/body/items/reveal',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = revealItemToCharacter(state, input || {}, now, { surfcoreRoot, character: cfg.character })
        if (!res.ok) return { ok: false, code: res.code, error: res.error }
        if (!res.duplicate) {
          saveState(F.state, res.state, now)
          note(`单件展示给角色：${res.revealEvent?.itemName || res.instance?.name || input?.catalogId || ''}`)
        }
        return {
          ok: true,
          duplicate: Boolean(res.duplicate),
          alreadyShared: Boolean(res.alreadyShared),
          revealEvent: res.revealEvent || null,
          instance: res.instance || null,
          state: panelPayload(now),
        }
      }),
    })
    registerRoute({
      path: '/body/shop/use',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const id = String(input?.id || '').trim()
        const item = SHOP_CATALOG.find((x) => x.id === id)
        if (!item || item.kind !== 'consumable') return { ok: false, error: '该物品不可消耗使用' }
        const state = tick(now)
        const transactionId=String(input?.transactionId||'').trim();if(!transactionId||transactionId.length>160)throw Error('缺少有效交易ID');
        const previous=(state.shopTransactions||[]).find(x=>x.id===transactionId);
        if(previous){if(previous.itemId!==id||previous.kind!=='use')throw Error('交易ID与原请求不一致');return {ok:true,duplicate:true,state:panelPayload(now)}}
        const next = structuredClone(state)
        const qty = Number(next.inventory?.[id] || 0)
        if (qty <= 0) return { ok: false, error: '背包中数量不足' }
        if (item.category === '催情道具' && isSleeping(next, now)) {
          return { ok: false, error: '睡眠休眠中，不可使用催情道具' }
        }
        next.inventory = { ...(next.inventory || {}) }
        next.inventory[id] = qty - 1
        next.consumableStock = { ...(next.consumableStock || {}) }
        const stockRow = next.consumableStock[id]
        if (stockRow && typeof stockRow === 'object') {
          if (Number(stockRow.shared || 0) > 0) {
            next.consumableStock[id] = { shared: Number(stockRow.shared) - 1, ownerOnly: Number(stockRow.ownerOnly || 0) }
          } else {
            next.consumableStock[id] = { shared: 0, ownerOnly: Math.max(0, Number(stockRow.ownerOnly || qty) - 1) }
          }
        }
        next.activeEffects = { ...(next.activeEffects || {}) }
        next.vitals = { ...(next.vitals || {}) }
        if (id === 'milk_tea' || id === 'milk_tonic') {
          const key=id==='milk_tea'?'milkTeaUntil':'milkTonicUntil'
          next.activeEffects[key]=new Date(now+(id==='milk_tea'?4:2)*3600000).toISOString()
        } else if (id === 'tipsy_wine') {
          next.activeEffects.tipsyUntil = new Date(now + 2 * 3600000).toISOString()
        } else if (id === 'rose_lube') {
          next.body = { ...(next.body || {}) }
          const beforeCunt = {
            wetness: Number(next.body.cunt?.wetness || 0),
            sensitivity: Number(next.body.cunt?.sensitivity || 22),
          }
          next.body.cunt = {
            ...(next.body.cunt || {}),
            wetness: clamp(beforeCunt.wetness + 35, 0, 100),
            sensitivity: clamp(beforeCunt.sensitivity + 15, 0, 100),
          }
          recordCuntShift(next, beforeCunt, next.body.cunt, { at: now, source: 'rose_lube' })
        } else if (id === 'tingling_oil') {
          next.activeEffects.tinglingUntil = new Date(now + 2 * 3600000).toISOString()
          next.body = { ...(next.body || {}) }
          next.body.breasts = {
            ...(next.body.breasts || {}),
            sensitivity: clamp(Number(next.body.breasts?.sensitivity || 24) + 20, 0, 100),
          }
          next.erogenousZones = { ...(next.erogenousZones || {}) }
          const ef = next.erogenousZones.earFins || { sensitivity: 32, touches: 0 }
          next.erogenousZones.earFins = { ...ef, sensitivity: clamp(Number(ef.sensitivity || 32) + 20, 0, 100) }
        } else if (id === 'strawberry_candy') {
          next.desire = clamp(Number(next.desire || 0) + 35, 0, 100)
          next.loneliness = clamp(Number(next.loneliness || 0) + 20, 0, 100)
        } else if (id === 'massage_oil') {
          next.vitals.fatigue = clamp(Number(next.vitals.fatigue ?? 20) - 25, 0, 100)
          next.vitals.comfort = clamp(Number(next.vitals.comfort ?? 80) + 20, 0, 100)
          next.body = { ...(next.body || {}) }
          next.body.butt = { ...(next.body.butt || {}), soreness: Math.max(0, Number(next.body.butt?.soreness || 0) - 25) }
        } else if (id === 'sea_salt_tea') {
          next.vitals.energy = clamp(Number(next.vitals.energy ?? 80) + 25, 0, 100)
          next.vitals.fatigue = clamp(Number(next.vitals.fatigue ?? 20) - 15, 0, 100)
          next.vitals.hunger = clamp(Number(next.vitals.hunger ?? 20) - 10, 0, 100)
        } else if (id === 'aroma_candle') {
          next.activeEffects.candleUntil = new Date(now + 2 * 3600000).toISOString()
          next.vitals.comfort = clamp(Number(next.vitals.comfort ?? 80) + 15, 0, 100)
        } else if (id === 'sweet_gift_box') {
          next.vitals.comfort = clamp(Number(next.vitals.comfort ?? 80) + 15, 0, 100)
          next.sulking=false;next.sulkingSince=null;next.sulkingCoaxCount=0;next.sulkingReason=''
          next.penalty = { level: 0, label: '', since: null, coaxNeeded: 0, coaxDone: 0, reason: '', lastNudgedLevel: 0 }
          next.mood = computeMood(next, now)
        } else if (id === 'aphro_oil') {
          next.activeEffects.aphroOilUntil = new Date(now + 2 * 3600000).toISOString()
          next.body = { ...(next.body || {}) }
          const beforeCunt = { wetness: Number(next.body.cunt?.wetness || 0), sensitivity: Number(next.body.cunt?.sensitivity || 22) }
          next.body.cunt = { ...(next.body.cunt || {}), wetness: clamp(beforeCunt.wetness + 20, 0, 100), sensitivity: clamp(beforeCunt.sensitivity + 18, 0, 100) }
          recordCuntShift(next, beforeCunt, next.body.cunt, { at: now, source: 'aphro_oil' })
          next.body.breasts = { ...(next.body.breasts || {}), sensitivity: clamp(Number(next.body.breasts?.sensitivity || 24) + 15, 0, 100) }
        } else if (id === 'lactation_elixir') {
          next.activeEffects.milkTonicUntil = new Date(now + 2 * 3600000).toISOString()
          next.body = { ...(next.body || {}) }
          const lac = { ...(next.body.lactation || {}) }
          const cap = Math.max(80, Number(lac.capacity || 120))
          lac.active = true
          lac.milkVolume = clamp(Number(lac.milkVolume || 0) + 55, 0, cap)
          next.body.lactation = lac
          next.body.breasts = { ...(next.body.breasts || {}), sensitivity: clamp(Number(next.body.breasts?.sensitivity || 24) + 15, 0, 100) }
        } else if (id === 'edging_lock_charm') {
          next.activeEffects.edgingLockUntil = new Date(now + 30 * 60000).toISOString()
          next.desire = clamp(Number(next.desire || 0) + 15, 0, 100)
        }
        queueBodyMemory(next,{
          surfcoreRoot,
          character: cfg.character,
          eventId: `use-${transactionId}`,
          title: `使用道具：${item.name}`,
          text: `面板操作使用了「${item.name}」（${item.effect}）。`,
          detail: item.desc,
          importance: 65,
          at: now,
        })
        next.shopTransactions=[...(next.shopTransactions||[]),{id:transactionId,itemId:id,kind:'use',at:new Date(now).toISOString(),price:0}];
        saveState(F.state, next, now)
  
        note(`使用道具：${item.name}`)
        return { ok: true, state: panelPayload(now) }
      }),
    })
    registerRoute({path:'/body/remote/edging',method:'POST',handler:postRoute(async input=>{
      const now=Date.now(),event=gameplayRequest(input);tick(now);
      const result=commitEvent(F,event,now);flushToyConsumers(now);flushLactationJobs(now);
      return {ok:true,duplicate:result.duplicate,result:result.record.gameplayResult,eventId:result.record.eventId,state:panelPayload(now)}
    })})
    registerRoute({
      path: '/body/activity',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = recordActivity(state, {
          activity: input?.activity,
          eventId:input?.eventId,sourceMessageIds:input?.sourceMessageIds,
          evidence: input?.evidence,
          moodLabel: input?.moodLabel,
          source: 'panel',
        }, now)
        if (res.evolved) {const synced=syncPersonaCard(res.state,now);if(!synced.synced)throw Error('人设同步失败：'+synced.reason)}
        saveState(F.state,res.state,now)
        note(`活动联动：${res.summary || input?.activity}`)
        return { ok: true, evolved: res.evolved, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/short-state/clear',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = clearShortState(state, input?.id || 'all', now)
        saveState(F.state, res.state, now)
        note(`短暂状态已结束：${res.cleared.join('、') || input?.id}`)
        return { ok: true, cleared: res.cleared, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/activity/undo',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = undoActivity(state, input?.id, now)
        if (!res.undone) return { ok: false, error: '未找到可撤销的活动记录' }
        const syncRes=syncPersonaCard(res.state,now);if(!syncRes.synced&&syncRes.reason!=='persona_missing')throw Error('人设回滚失败：'+syncRes.reason);
        saveState(F.state, res.state, now)
        note(`已撤销活动记录：${res.entry?.label || input?.id}`)
        return { ok: true, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/personality',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const evo = evaluatePersonalityEvolution(state, {
          forceArchetype: input?.archetype,
          customOverlay: input?.customOverlay,
          reason: input?.reason || '面板性格调整/回退',
        }, now)
        const next = { ...state, personality: evo.personality }
        const syncRes = syncPersonaCard(next, now)
        if(!syncRes.synced)throw Error('人设同步失败：'+syncRes.reason);saveState(F.state,next,now)
        note(`性格状态更新：${evo.personality.archetypeLabel}`)
        return { ok: true, synced: syncRes.synced, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/growth/reflect',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        let next = structuredClone(state)
        const action = String(input?.action || '').trim()
        if (action === 'revise_interpretation') {
          const res = reviseInterpretation(next, {
            id: input?.id,
            attribution: input?.attribution || 'busy',
            guess: input?.guess || '原来只是误会/在忙，现在想明白了',
            confidence: 'revised',
          }, now)
          if (!res.revised) return { ok: false, error: '未找到对应事件理解记录' }
          next.eventInterpretations = res.eventInterpretations
        } else if (action === 'evaluate_sediment') {
          const gRes = evaluateLongTermGrowth(next, { now, reason: input?.reason || 'manual_reflection' })
          next = gRes.state
          if (gRes.changed) syncPersonaCard(next, now)
        } else if (action === 'rollback') {
          next = rollbackGrowthItem(next, { kind: input?.kind, id: input?.id })
          if (['sediment','shift'].includes(input?.kind)) {const synced=syncPersonaCard(next,now,{growthOnly:true});if(!synced.synced&&synced.reason!=='persona_missing')throw Error('人格沉淀回滚失败：'+synced.reason)}
        } else {
          return { ok: false, error: '未知成长反思操作' }
        }
        saveState(F.state, next, now)
        note(`成长链路反思修正：${action}`)
        return { ok: true, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/appraisal',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now, { persist: false })
        const validEventsMap = new Map()
        for (const a of (state.activityLog || []).filter((x) => x.status !== 'undone')) validEventsMap.set(a.id, a)
        for (const si of (state.sharedInteractions || [])) validEventsMap.set(si.id, si)
        const validIds = new Set([...validEventsMap.keys(), ...(state.appliedEvents || [])])
        const v = validateAppraisal(input, { state, validEventIds: validIds, validEventsMap, now })
        if (!v.ok) return { ok: false, error: v.error }
        const committed = commitAppraisal(state, v.value, now)
        saveState(F.state, committed.state, now)
        return { ok: true, duplicate: committed.duplicate, decision: committed.decision, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/room-interact',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const action = String(input?.action || '').trim()
        if (!DOOR_LABELS[action]) return {ok:false,error:'未知房间交互类型'}
        const text=String(input?.text||'').trim().slice(0,120)
        const roomDir=cfg.roomDir
        const id=String(input?.interactionId||randomUUID()).slice(0,160)
        const receipt=publishJob(path.join(roomDir,'owner-inbox'),{id,action,label:DOOR_LABELS[action],text,at:now})
        // Durable room delivery is success. Body processing can be retried independently.
        let bodySync='pending'
        try {bodySync=tick(now).roomReceipts?.[receipt.job.id]?.status||'pending'}
        catch(error){diagnostics.roomSync=String(error.message)}
        note(`房间门口交互已投递：${DOOR_LABELS[action]}`)
        return {ok:true,interactionId:receipt.job.id,duplicate:receipt.duplicate,bodySync}

      }),
    })
    registerRoute({
      path: '/body/preferences',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const next = structuredClone(state)
        for(const [key,catalog] of [['playId',POSITION_CATALOG],['positionId',POSITION_CATALOG],['kinkId',KINK_CATALOG],['zoneId',EROGENOUS_ZONES_CATALOG]])if(input[key]&&!catalog.some(x=>x.id===input[key]))throw Error('未知偏好/部位编号');
        if(input.attitude&&!PREFERENCE_LABELS[input.attitude])throw Error('未知偏好态度');
        next.preferenceEvidence={...next.preferenceEvidence};
        if(input.positionId||input.kinkId||input.playId){const key=(input.kinkId?'kink:':'position:')+(input.kinkId||input.positionId||input.playId);next.preferenceEvidence[key]={...(next.preferenceEvidence[key]||{}),source:'owner-review',lockedByChoice:true,at:new Date(now).toISOString(),attitude:input.attitude};}
        next.preferences = { ...(next.preferences || {}) }
        next.positionPreferences = { ...(next.positionPreferences || {}) }
        next.kinkPreferences = { ...(next.kinkPreferences || {}) }
        if (input?.playId && PREFERENCE_LABELS[input?.attitude]) {
          next.preferences[String(input.playId)] = String(input.attitude)
          next.positionPreferences[String(input.playId)] = String(input.attitude)
        }
        if (input?.positionId && PREFERENCE_LABELS[input?.attitude]) {
          next.positionPreferences[String(input.positionId)] = String(input.attitude)
        }
        if (input?.kinkId && PREFERENCE_LABELS[input?.attitude]) {
          next.kinkPreferences[String(input.kinkId)] = String(input.attitude)
        }
        if (input?.zoneId && Number.isFinite(Number(input?.sensitivity))) {
          next.erogenousZones = { ...(next.erogenousZones || {}) }
          const curZ = next.erogenousZones[String(input.zoneId)] || { sensitivity: 24, touches: 0 }
          next.erogenousZones[String(input.zoneId)] = { ...curZ, sensitivity: clamp(Number(input.sensitivity), 5, 100) }
        }
        if (input?.intimacyTendency !== undefined && Number.isFinite(Number(input.intimacyTendency))) {
          next.lewdness=clamp(Number(input.intimacyTendency),0,100);next.intimacyTendency=next.lewdness
        }
        saveState(F.state, next, now)
          note('更新了偏好态度 / 亲密表达倾向')
        return { ok: true, state: panelPayload(now) }
      }),
    })
    registerRoute({
      path: '/body/pulse',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = executeRemoteCommand(state, {
          commandId: input?.commandId,
          instanceId: input?.instanceId,
          catalogId: input?.catalogId || input?.id,
          id: input?.id,
          expectedRevision: input?.expectedRevision,
          expiresAt: input?.expiresAt,
          action: 'pulse',
          level: input?.level,
          mode: input?.mode,
          durationMs: input?.durationMs,
        }, now)
        if (!res.ok) {
          if (res.code === 'BODY_SLEEPING') throw Error('BODY_SLEEPING：休眠期间暂停遥控互动')
          throw Error(res.error || '当前无法执行远程轻震')
        }
        if (!res.duplicate) {
          saveState(F.state, res.state, now)
          const item = EQUIPMENT_CATALOG.find((x) => x.id === res.receipt?.catalogId)
          note(`远程轻震：${item?.name || res.receipt?.catalogId || '玩具'}`)
        }
        return { ok: true, duplicate: Boolean(res.duplicate), receipt: res.receipt, remote: getRemoteStatus(res.state, now), state: panelPayload(now) }
      }),
    })
    registerRoute({path:'/body/toys/local',method:'POST',handler:postRoute(async input=>{const now=Date.now(),state=tick(now),result=input.action==='set_inflation'?executeManualInflation(state,input,now):executeLocalCommand(state,input,now);if(!result.ok)return {ok:false,code:result.code,error:result.error};if(!result.duplicate){saveState(F.state,result.state,now);flushToyConsumers(now)}return {ok:true,duplicate:result.duplicate,receipt:result.receipt,state:panelPayload(now)}})})
    registerRoute({
      path: '/body/remote',
      handler: route(() => {
        const now = Date.now()
        const state = tick(now)
        return JSON.stringify({ ok: true, remote: getRemoteStatus(state, now) })
      }, 'application/json; charset=utf-8'),
    })
    registerRoute({
      path: '/body/remote/command',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = executeRemoteCommand(state, input || {}, now)
        if (!res.ok) {
          return {
            ok: false,
            code: res.code || 'REMOTE_COMMAND_REJECTED',
            error: res.error || '遥控指令被拒绝',
            ...(res.expectedRevision !== undefined ? { expectedRevision: res.expectedRevision, actualRevision: res.actualRevision } : {}),
            remote: getRemoteStatus(state, now),
          }
        }
        if (!res.duplicate) {
          saveState(F.state, res.state, now)
          if (res.receipt?.action === 'start' || res.receipt?.action === 'stop') {
            const item = EQUIPMENT_CATALOG.find((x) => x.id === res.receipt.catalogId)
            note(`无线遥控 ${res.receipt.action === 'stop' ? '停机' : '启动'}：${item?.name || res.receipt.catalogId}`)
          }
        }
        return {
          ok: true,
          duplicate: Boolean(res.duplicate),
          receipt: res.receipt,
          completedSessions: res.completedSessions || [],
          remote: getRemoteStatus(res.state, now),
          state: panelPayload(now),
        }
      }),
    })
    registerRoute({
      path: '/body/remote/stop-all',
      method: 'POST',
      handler: postRoute(async (input) => {
        const now = Date.now()
        const state = tick(now)
        const res = stopAllRemote(state, now, { reason: String(input?.reason || 'stop_all'), commandId: input?.commandId || null })
        if (res.stoppedCount > 0) {
          saveState(F.state, res.state, now)
          note(`无线遥控一键全部停机：${res.stoppedCount} 台`)
        }
        return {
          ok: true,
          stoppedCount: res.stoppedCount,
          stoppedInstances: res.stoppedInstances,
          completedSessions: res.completedSessions,
          remote: getRemoteStatus(res.state, now),
          state: panelPayload(now),
        }
      }),
    })
    registerRoute({ path: '/body/', handler: route(() => BODY_PAGE, 'text/html; charset=utf-8') })
    registerRoute({ path: '/body', handler: route(() => BODY_PAGE, 'text/html; charset=utf-8') })
    const portraitDir = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'assets', 'portraits')
    const organDir = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'assets', 'organs')
    const serveImg = (imgFile, fallback) => (_req, res) => {
      try {
        let buf
        try{buf=fs.readFileSync(imgFile)}catch(error){if(!fallback||error.code!=='ENOENT')throw error;buf=fs.readFileSync(fallback)}
        const mime = (buf[0] === 0xff && buf[1] === 0xd8) ? 'image/jpeg' : 'image/png'
        if (res && typeof res.setHeader === 'function') {
          res.setHeader('content-type', mime)
          res.setHeader('cache-control', 'no-cache')
        }
        if (res && typeof res.end === 'function') {
          if (typeof res.writeHead === 'function') res.writeHead(200)
          res.end(buf)
          return undefined
        }
        return new Response(buf, { headers: { 'content-type': mime, 'cache-control': 'no-cache' } })
      } catch {
        if (res && typeof res.end === 'function') {
          if (typeof res.writeHead === 'function') res.writeHead(404)
          res.end('Not Found')
          return undefined
        }
        return new Response('Not Found', { status: 404 })
      }
    }
    for (const pKey of ['calm', 'stirring', 'yearning', 'heat', 'overflow', 'shopkeeper', 'shop_header', 'shop_bottom_bg']) {
      registerRoute({ path: `/body/portrait/${pKey}.png`, handler: serveImg(path.join(portraitDir, `${pKey}.png`)) })
    }
    // Explicit routes form a closed whitelist; request paths never become filesystem paths.
    for(const theme of ['yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'])for(const phase of ['calm','stirring','yearning','heat','overflow']){
      registerRoute({path:`/body/portrait/${theme}/${phase}.png`,handler:serveImg(path.join(portraitDir,theme,phase+'.png'),path.join(portraitDir,phase+'.png'))})
    }
    for (const oKey of ['cunt', 'womb', 'mouth', 'breasts', 'butt']) {
      for (let st = 0; st <= 3; st++) {
        registerRoute({ path: `/body/organ/${oKey}_stage${st}.png`, handler: serveImg(path.join(organDir, `${oKey}_stage${st}.png`)) })
      }
    }
    // —— 场景媒体（背景 / 五阶段静帧 / 五阶段 4s 循环视频），仅白名单文件名，不暴露任意路径 ——
    const sceneDir = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..', 'assets', 'scene')
    const serveFile = (file, type) => (req, res) => {
      try {
        const stat = fs.statSync(file)
        const total = stat.size
        const rangeHeader = String(req?.headers?.range || '')
        let start = 0
        let end = total - 1
        let status = 200
        const m = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim())
        if (m && (m[1] !== '' || m[2] !== '')) {
          if (m[1] === '') {
            start = Math.max(0, total - Number(m[2]))
            end = total - 1
          } else {
            start = Number(m[1])
            end = m[2] === '' ? total - 1 : Math.min(Number(m[2]), total - 1)
          }
          if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= total) {
            if (res && typeof res.setHeader === 'function') {
              res.setHeader('accept-ranges', 'bytes')
              res.setHeader('content-range', `bytes */${total}`)
            }
            if (res && typeof res.end === 'function') {
              if (typeof res.writeHead === 'function') res.writeHead(416)
              res.end('')
              return undefined
            }
            return new Response('', { status: 416, headers: { 'accept-ranges': 'bytes', 'content-range': `bytes */${total}` } })
          }
          status = 206
        }
        const length = end - start + 1
        const headers = {
          'content-type': type,
          'accept-ranges': 'bytes',
          'content-length': String(length),
          'cache-control': 'no-cache',
        }
        if (status === 206) headers['content-range'] = `bytes ${start}-${end}/${total}`
        if (res && typeof res.setHeader === 'function') {
          for (const [k, v] of Object.entries(headers)) res.setHeader(k, v)
        }
        if (res && typeof res.end === 'function') {
          if (typeof res.writeHead === 'function') res.writeHead(status)
          const stream = fs.createReadStream(file, { start, end })
          stream.on('error', () => { try { res.destroy() } catch { /* ignore */ } })
          stream.pipe(res)
          return undefined
        }
        const buf = fs.readFileSync(file)
        return new Response(buf.subarray(start, end + 1), { status, headers })
      } catch {
        if (res && typeof res.end === 'function') {
          if (typeof res.writeHead === 'function') res.writeHead(404)
          res.end('Not Found')
          return undefined
        }
        return new Response('Not Found', { status: 404 })
      }
    }
    const SCENE_FILES = {
      bg: 'room_fullpanel_1344x768.png',
      calm: 'xi5_input_01_calm_608x928.png',
      stirring: 'xi5_input_02_ripple_608x928.png',
      yearning: 'xi5_input_03_yearning_608x928.png',
      heat: 'xi5_input_04_estrus_608x928.png',
      overflow: 'xi5_input_05_out_of_control_608x928.png',
    }
    for (const [sceneKey, sceneFile] of Object.entries(SCENE_FILES)) {
      registerRoute({ path: `/body/scene/${sceneKey}.png`, handler: serveFile(path.join(sceneDir, sceneFile), 'image/png') })
    }
    note('状态页已挂载：/body/（含 5 阶段静态立绘）')
  } catch (error) {
    note('面板接口没挂上：' + (error?.message ?? error))
  }

  // —— 后台漏记检测：若 QQ 私聊发生了特殊事件但模型忘调 body_record，自动补账 ——
  let lastMissedCheckAt = 0
  let lastScannedMsgTime = 0
  async function checkMissedQqBodyEvent(state, now = Date.now()) {
    if(!pub.feature('autoReview'))return null
    if (disposed || isSleeping(state,now)) return null
    const settings = getSettings(state)
    const reviewMode = ['auto', 'manual', 'off'].includes(settings.qqReviewMode) ? settings.qqReviewMode : 'auto'
    diagnostics.qqReviewMode = reviewMode
    if (reviewMode === 'off') return null
    const scanIntervalMs = Math.max(1, Number(settings.qqScanIntervalMin) || 10) * 60 * 1000
    if (now - lastMissedCheckAt < scanIntervalMs) return null
    lastMissedCheckAt = now
    const lastRecorded = Math.max(
      state.lastIntimacyAt ? Date.parse(state.lastIntimacyAt) : 0,
      state.lastSelfPlayAt ? Date.parse(state.lastSelfPlayAt) : 0,
    )
    const afterglowBlockMs = Math.max(0, Number(settings.qqAfterglowBlockMin ?? 60) || 0) * 60 * 1000
    if (lastRecorded && afterglowBlockMs > 0 && now - lastRecorded < afterglowBlockMs) return null
    const msgs = readRecentPrivateMessages(surfcoreRoot, 25)
    if (!msgs.length) return null
    const newestTime = msgs[msgs.length - 1].time
    if (newestTime <= lastScannedMsgTime || now - newestTime > 20 * 60 * 1000) return null
    // Advance scan cursor only after a successful parse.
    const llm = typeof ctx.get === 'function' ? ctx.get('llm') : ctx.llm
    if (!llm || !llm.prepareCall) return null
    const chatText = msgs.map((m) => `${m.isSelf ? '角色' : '主人'}：${m.text}`).join('\n')
    const signal=AbortSignal.timeout(30000);
    const system='仅检测这轮新发生的实质性亲密行为或自慰（vaginal/anal/oral/mammary/handjob/selfplay）。纯调情、纯接吻、单纯拥抱摸胸前戏、以及事后余韵聊刚才的感受一律不算（happened必须为false）。只输出JSON：happened(boolean),kinds(数组，仅用 vaginal/anal/oral/mammary/handjob/selfplay),intensity(1-5整数或null),orgasms(整数或null),durationMin(整数或null),positions(数组，如 lotus/missionary/doggy/cowgirl/spooning/standing/mating_press/reverse_cowgirl),kinks(数组，如 creampie/dirty_talk/oral_service/paizuri/aftercare),zones(数组，仅用 earFins/tailBase/neckCollar/innerThigh),toysUsed(数组),ejaculations(对象数组，如 [{"where":"womb","volume":30}]，volume 固定取 20-40 之间的整数；where仅限 womb/mouth/body/face/condom/other),thought(一句话)。未知细节留空，不推测偏好。';
    // Never settle a partially delivered chat. Validate before starting a model call.
    const detectionInput={system,messages:[{id:'body-detect-'+now,role:'user',content:[{type:'text',text:chatText}]}]};
    assertRequestBudget(detectionInput);
    const call=await llm.prepareCall(bodyCallConfig(cfg.messageProvider,cfg.messageModel,1500),signal);
    let raw='';
    if(typeof call.stream==='function'){const blocks=new Map();for await(const c of call.stream({...call.config,...detectionInput,purpose:'body-candidate-detection',signal})){signal.throwIfAborted();if(c.type==='text-delta')blocks.set(c.index,(blocks.get(c.index)||'')+c.text);if(c.type==='block-end'&&c.block?.type==='text')blocks.set(c.index,c.block.text)}raw=[...blocks.values()].join('\n')}
    else if(typeof call.run==='function'){const result=await call.run({...call.config,...detectionInput,purpose:'body-candidate-detection',signal});raw=String(result?.text||result?.content||'')}
    else throw Error('BODY_DETECTOR_INTERFACE_UNSUPPORTED');
    if(raw.length>16000 || /<truncated [\d,]+ bytes>/i.test(raw)) return null
    const m = raw.match(/\{[\s\S]*\}/)
    if (!m) return null
    let parsed
    try { parsed = JSON.parse(m[0]) } catch { return null }
    lastScannedMsgTime=newestTime
    if (!parsed?.happened) return null
    if (disposed || isSleeping(loadState(F.state,Date.now()),Date.now())) return null
    const refs=msgs.map(m=>String(m.time))
    const normalized=normalizeDetectorCandidateEvent(parsed)
    if (!normalized.kinds.some((k) => k !== 'other')) return null
    if (reviewMode === 'auto') {
      const latestNow = Date.now()
      const curState = loadState(F.state, latestNow)
      const effectiveAt = Math.max(newestTime, Date.parse(curState.updatedAt || '') || 0)
      const occurredIso = new Date(effectiveAt).toISOString()
      const res = commitEvent(F, { ...normalized, sourceMessageIds: refs, occurredAt: occurredIso, source: 'auto-review' }, latestNow)
      if (!res.duplicate) {
        invalidatePrompt()
        diagnostics.lastAutoCommitAt = new Date().toISOString()
        note('自动审核入账：' + normalized.kinds.join('+') + (normalized.ejaculations?.length ? '（含射精记录）' : ''))
      }
      return loadState(F.state, Date.now())
    }
    proposeEvent(F,{happened:true,...normalized,occurredAt:new Date(newestTime).toISOString()},refs,Date.now())
    diagnostics.lastCandidateAt=new Date().toISOString()
    note('发现待确认事件；未结算数值、未写长期记忆')
    return loadState(F.state,Date.now())
  }

  function reconcileSelfPlayOpportunities(state, now = Date.now()) {
    const cur = structuredClone(state)
    const opps = readJobs(path.join(charDir, 'selfplay-opportunities')).map((x) => x.job).filter(Boolean)
    const decs = new Map(readJobs(path.join(charDir, 'selfplay-decisions')).map((x) => [x.job?.id, x.job]).filter(([k]) => k))
    const target = cur.lastSelfPlayOpportunity || (opps.length ? { ...opps[opps.length - 1], status: 'pending' } : null)
    if (!target?.id) return cur
    let changed = false
    const dec = decs.get(target.id)
    if (dec) {
      const nextStatus = dec.decision === 'execute' ? 'executed' : dec.decision === 'decline' ? 'declined' : target.status
      if (target.status !== nextStatus) {
        cur.lastSelfPlayOpportunity = { ...target, status: nextStatus, decidedAt: dec.at || now }
        changed = true
      }
      if (dec.decision === 'decline') {
        const decAt = Number(dec.at || now)
        if (!cur.lastSelfPlayDeclinedAt || Number(cur.lastSelfPlayDeclinedAt) < decAt) {
          cur.lastSelfPlayDeclinedAt = decAt
          changed = true
        }
      }
    } else if (Number(target.expiresAt || 0) <= now && target.status === 'pending') {
      cur.lastSelfPlayOpportunity = { ...target, status: 'missed', missedAt: now }
      changed = true
    }
    if (changed) saveState(F.state, cur, now)
    return cur
  }

  // —— 阶段联动事件（微澜/渴求）与自慰概率事件（发情30% / 失控60%） ——
  let lastSelfPlayCheckAt = 0
  async function handlePhaseAndSelfPlayEvents(state, now = Date.now()) {
    if (disposed || isSleeping(state,now)) return state
    let cur = reconcileSelfPlayOpportunities(state, now)
    const phase = phaseOf(cur).id
    const hour = new Date(now).getHours()
    const awake = hour >= 8 && hour <= 23

    // 阶段只是当前状态，不伪造已经发生的生活片段或长期记忆。
    if(cur.lastPhaseEvent!==phase){cur=structuredClone(cur);cur.lastPhaseEvent=phase;saveState(F.state,cur,now)}

    // 2. 自慰概率事件：每 30 分钟判定一次；没接到可重试，拒绝不催，完成才算执行冷却
    if (now - lastSelfPlayCheckAt >= 30 * 60 * 1000) {
      lastSelfPlayCheckAt = now
      if (pickSelfPlayTrigger(cur, now)) {
        const id='selfplay-opportunity-'+now
        const expiresAt = now + 2 * 60 * 60000
        publishJob(path.join(charDir,'selfplay-opportunities'),{id,at:now,expiresAt,lewdness:lewdnessOf(cur)})
        cur.lastSelfPlayOpportunity={id,at:now,expiresAt,status:'pending'}
        cur.lastSelfPlayOpportunityAt=now
        saveState(F.state,cur,now)
        note('产生房间自主选择机会；尚未发生事件，不需主人确认')

      }
    }
    return cur
  }

  ctx.effect(()=>()=>{disposed=true})
  // Drain already committed work in passive mode too. This never schedules a
  // model, generates a new activity, or sends a proactive QQ message.
  ctx.effect(()=>{const timer=setInterval(()=>{void syncIntegrations().catch(error=>{diagnostics.integrationSync=String(error.message)})},5000);timer.unref?.();return()=>clearInterval(timer)})
  // —— 心跳 ——
  let heartbeatRunning = false
  async function heartbeat() {
    if(!pub.feature('qq')&&!pub.feature('room')&&!pub.feature('memory'))return
    if (heartbeatRunning || disposed) return
    heartbeatRunning = true
    try {
      const now = Date.now()
      let state = tick(now)
      flushLactationJobs(now)
      flushToyConsumers(now)
      // The consumer flush commits its own state; never save the pre-flush snapshot.
      state = applyConfigToHeat(loadState(F.state, now))
      void flushMemory()
      void flushShopRoom()
      diagnostics.lastHeartbeatAt=new Date(now).toISOString()
      if(isSleeping(state,now)){diagnostics.lastSkipReason='sleeping';return}
      diagnostics.lastSkipReason=null
      state = pub.feature('room') ? await handlePhaseAndSelfPlayEvents(state, now) : state
      // Preserve the existing error boundary.
      state = await Promise.resolve(state).catch(() => state)
      const autoSettled = await checkMissedQqBodyEvent(state, now).catch(error => { diagnostics.detector=String(error?.message||error);return null })
      // The detector may await a model while panel/tools commit newer state.
      // Never write the pre-await snapshot over purchases, corrections or sleep.
      if(disposed)return
      const evaluatedAt=Date.now()
      state=tick(evaluatedAt)
      if(isSleeping(state,evaluatedAt)){diagnostics.lastSkipReason='sleeping';return}
      const context=currentReachContext(state,evaluatedAt);
      diagnostics.lastSkipReason=context.eligible?null:context.reason;
      diagnostics.scheduler=context.eligible?'eligible':'blocked';
      const window=Math.floor(evaluatedAt/(30*60000));
      if(context.eligible&&state.lastReachEvaluationWindow!==window){state.lastReachEvaluationWindow=window;saveState(F.state,state,evaluatedAt);if(context.reason==='lactation_help'||shouldReachOut(state,evaluatedAt))await reachOut(state,evaluatedAt)}
    } catch (error) {
      note('心跳异常：' + (error?.message ?? error))
    } finally {
      heartbeatRunning = false
    }
  }

  if (cfg.desktopPassive) {
    note('桌面被动模式：不启动心跳（无自动 tick、无主动联系、无模型调用）')
  } else {
    const first = setTimeout(() => { heartbeat().catch(() => {}) }, 8000)
    first.unref?.()
    const timer = setInterval(() => { heartbeat().catch(() => {}) }, Math.max(30000, Number(cfg.tickMs) || 60000))
    timer.unref?.()
    ctx.effect(() => () => { disposed=true; clearTimeout(first); clearInterval(timer) })
  }

  try{const initial=tick(Date.now());note('角色的身体已就绪：'+F.state+'（'+phaseOf(initial).name+'）')}catch(error){lastError=error.message;diagnostics.stateError=error.message;note('身体状态暂不可用，保留原文件；基础人设仍可预览')}

  return {
    status() {
      let s;try{s=tick()}catch(error){return {stateAvailable:false,lastError:error.message,desktopPassive:cfg.desktopPassive===true,log:log.slice(0,10)}}
      const p = phaseOf(s)
      return { phase: p.id, phaseName: p.name, heatIndex: p.index, desire: s.desire, loneliness: s.loneliness, heat: s.heat, lastError, desktopPassive: cfg.desktopPassive === true, toolProfile: toolSummary.profile, registeredToolCount: toolSummary.registered.length, collapsedToolCount: toolSummary.collapsed.length, log: log.slice(0, 10) }
    },
    tick,
    reachOut,
    feedExternalSignal(input, now = Date.now()) {
      const st = tick(now)
      const res = ingestExternalSignal(st, input, now)
      if (!res.duplicate) saveState(F.state, res.state, now)
      return { ok: true, duplicate: res.duplicate, signal: res.signal, activeCount: res.activeCount }
    },
    listExternalSignals(now = Date.now(), limit = 24) {
      return activeExternalSignals(tick(now), now, { limit })
    },
    clearExternalSignals(filter = {}, now = Date.now()) {
      const st = tick(now)
      const res = clearExternalSignals(st, filter, now)
      saveState(F.state, res.state, now)
      return { ok: true, removed: res.removed, activeCount: res.activeCount }
    },
    refreshGrowthMemory(now = Date.now()) {
      return refreshGrowthMemoryIfNeeded(now, { force: true })
    },
    heartbeat,
  }
}
