import {applyGameplayEvent} from './toy-gameplay.js'
import {queueEventEffects,queueUndoEffects} from './event-effects.js'
import {releaseMilk} from './lactation.js'
import {recordMilkExperience} from './milk-preferences.js'
import {clearMouth} from './organ-metrics.js'
import fs from 'node:fs'
import path from 'node:path'
import {createHash,randomUUID} from 'node:crypto'
import {loadState,saveState,appendSession,readSessions} from './store.js'
import {settle,advance,noteOwnerContact,computeMood,normalizeKind,applyPreferenceUpdates,POSITION_CATALOG,KINK_CATALOG,EROGENOUS_ZONES_CATALOG,EQUIPMENT_CATALOG} from './engine.js'
const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x
const hash = x => createHash('sha256').update(JSON.stringify(canonical(x))).digest('hex')
const fields = ['mood','personality','preferenceEvidence','desire','loneliness','lewdness','lewdnessGrowth','selfPlayDaily','intimacyTendency','erogenousZones','positionFamiliarity','positionPreferences','kinkFamiliarity','kinkPreferences','familiarity','preferences','vitals','body','cuntShift','stats','lastIntimacyAt','lastOrgasmAt','lastSelfPlayAt','lastCreampieAt','afterglowUntil','sulking','sulkingSince','sulkingCoaxCount','sulkingReason','phase']
const projection = s => Object.fromEntries(fields.map(k=>[k,s[k] ?? null]))
const put = (file,data) => { fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.tmp-'+randomUUID();fs.writeFileSync(tmp,JSON.stringify(data));fs.renameSync(tmp,file) }
export function eventKey(event,now=Date.now()) {
  if(event.eventId) return String(event.eventId).slice(0,160)
  const refs=Array.isArray(event.sourceMessageIds)?event.sourceMessageIds.map(String).sort():[]
  return 'event-'+hash({refs,at:refs.length?null:Math.floor(now/120000),kinds:event.kinds,intensity:event.intensity,orgasms:event.orgasms,durationMin:event.durationMin,ejaculations:event.ejaculations,...(event.oralClearOnly||event.oralClearAction?{oralClearOnly:event.oralClearOnly===true,oralClearAction:event.oralClearAction,oralClearVolume:event.oralClearVolume}:{}),...(event.lactationOnly||event.milkAction?{lactationOnly:event.lactationOnly===true,milkAction:event.milkAction,milkDurationMin:event.milkDurationMin}:{})}).slice(0,24)
}
export function recoverEvent(F,now=Date.now()) {
  const file=F.state+'.pending-event.json';if(!fs.existsSync(file))return null
  const pending=JSON.parse(fs.readFileSync(file,'utf8')),current=loadState(F.state,now)
  if(!(current.appliedEvents||[]).includes(pending.id)) {
    if((current.revision||0)!==pending.baseRevision)throw Error('BODY_RECOVERY_CONFLICT: inspect pending transaction before changing state')
    appendSession(F.sessions,pending.record);saveState(F.state,pending.after,now)
  } else appendSession(F.sessions,pending.record)
  fs.unlinkSync(file);return loadState(F.state,now)
}
export function commitEvent(F,event,now=Date.now()) {
  recoverEvent(F,now)
  const base=loadState(F.state,now), id=eventKey(event,now)
  if((base.appliedEvents||[]).includes(id)){
    const cached=base.gameplayReceipts?.find(x=>x.eventId===id),record=readSessions(F.sessions,500).find(r=>r.eventId===id)||cached?.record;
    if(event.gameplayOnly&&event.gameplayRequestHash!==(record?.gameplayRequestHash||cached?.requestHash))throw Object.assign(Error('同一操作编号对应的参数已变化'),{code:'GAMEPLAY_COMMAND_CONFLICT'});
    return {duplicate:true,state:base,record}
  }
  const reqUseSessions = Array.isArray(event.useSessionIds) ? [...new Set(event.useSessionIds.map((x) => String(x || '').trim()).filter(Boolean))] : []
  if (reqUseSessions.length) {
    const confirmedMap = base.confirmedUseSessionIds && typeof base.confirmedUseSessionIds === 'object' ? base.confirmedUseSessionIds : {}
    const existingEventId = reqUseSessions.map((sid) => confirmedMap[sid]).find(Boolean)
    if (existingEventId) {
      const sessions = readSessions(F.sessions, 500)
      const isUndone = sessions.some((r) => r.undoOf === existingEventId)
      if (!isUndone) {
        return { duplicate: true, overlappedUseSession: true, state: base, record: sessions.find((r) => r.eventId === existingEventId) }
      }
    }
  }
  const at=event.occurredAt ? Date.parse(event.occurredAt) : now
  if(!Number.isFinite(at)||at>now+1000)throw Error('BODY_EVENT_TIME_INVALID: event time must be valid and not in the future')
  for(const [key,catalog] of [['positions',POSITION_CATALOG],['plays',POSITION_CATALOG],['kinks',KINK_CATALOG],['zones',EROGENOUS_ZONES_CATALOG],['toysUsed',EQUIPMENT_CATALOG]])if(event[key]!==undefined){if(!Array.isArray(event[key])||event[key].some(id=>!catalog.some(x=>x.id===id)))throw Error('BODY_INVALID_TAG: '+key);event={...event,[key]:[...new Set(event[key])]};}
  for(const key of ['toyInstances','useSessionIds'])if(event[key]!==undefined){if(!Array.isArray(event[key])||event[key].some(x=>!String(x||'').trim()))throw Error('BODY_INVALID_TAG: '+key);event={...event,[key]:[...new Set(event[key].map(x=>String(x).trim().slice(0,120)))].slice(0,20)};}
  if(Array.isArray(event.ejaculations))event={...event,ejaculations:event.ejaculations.map((e)=>({...e,volume:Math.min(40,Math.max(20,Math.round(Number(e.volume)||30)))}))};
  if(event.lactationOnly&&event.oralClearOnly)throw Error('BODY_CONFLICTING_EVENT_MODES');
  if(!event.gameplayOnly&&!event.lactationOnly&&!event.oralClearOnly&&(!Array.isArray(event.kinds)||!event.kinds.length||event.kinds.some(k=>!['vaginal','anal','oral','mammary','handjob','selfplay','other'].includes(k))))throw Error('BODY_INVALID_KIND');
  const historical=at<Date.parse(base.updatedAt||new Date(now).toISOString())-1000;
  if(event.lactationOnly&&historical)throw Error('LACTATION_HISTORICAL_UNSUPPORTED: cannot infer historical milk inventory');
  if(event.oralClearOnly&&historical)throw Error('MOUTH_CLEAR_HISTORICAL_UNSUPPORTED');
  let settled;
  if(event.gameplayOnly){if(historical)throw Error('GAMEPLAY_HISTORICAL_UNSUPPORTED');settled=applyGameplayEvent(base,event,now)}else if(event.oralClearOnly){
    const next=structuredClone(base),oralClear=clearMouth(next,{action:event.oralClearAction,volume:event.oralClearVolume});
    settled={state:next,record:{at:new Date(at).toISOString(),kinds:['oral-clear'],oralClear,thought:String(event.thought||'').slice(0,800)}};
  }else if(event.lactationOnly){
    const next=structuredClone(base);
    const lactationRelease=releaseMilk(next,{action:event.milkAction||'hand',durationMin:event.milkDurationMin??event.durationMin??10},at);
    const kinks=recordMilkExperience(next,lactationRelease,{eventId:id,source:event.source,now:at});
    applyPreferenceUpdates(next,event.preferenceUpdates,new Date(at).toISOString());
    settled={state:next,record:{at:new Date(at).toISOString(),kinds:['lactation'],kinks,durationMin:lactationRelease.durationMin,lactationRelease,thought:String(event.thought||'').slice(0,800)}};
  }else settled=settle(base,{...event,eventId:id,skipLactation:historical,at},at);
  // A historical correction updates cumulative facts, not today's transient state.
  if(historical){
    delete settled.record.cuntShift
    for(const key of ['mood','personality','desire','loneliness','body','cuntShift','vitals','erogenousZones','sulking','sulkingSince','sulkingCoaxCount','sulkingReason','phase','afterglowUntil'])settled.state[key]=structuredClone(base[key]);
    for(const key of ['lastIntimacyAt','lastOrgasmAt','lastSelfPlayAt','lastCreampieAt'])if(Date.parse(base[key]||'')>at)settled.state[key]=base[key];
  }
  // A backfill changes no simulation clock and must remain distinguishable from a new event.
  settled.state.updatedAt=base.updatedAt
  settled.state.appliedEvents=[...(base.appliedEvents||[]),id].slice(-2000)
  if (Array.isArray(settled.record?.useSessionIds) && settled.record.useSessionIds.length) {
    settled.state.confirmedUseSessionIds = { ...(base.confirmedUseSessionIds || {}) }
    for (const sid of settled.record.useSessionIds) {
      settled.state.confirmedUseSessionIds[sid] = id
    }
  }
  const record={...settled.record,eventId:id,occurredAt:new Date(at).toISOString(),recordedAt:new Date(now).toISOString(),source:event.source||'tool',sourceMessageIds:event.sourceMessageIds||[],ownerContactBefore:base.lastOwnerContactAt||null,before:projection(base),after:projection(settled.state)}
  if(event.gameplayOnly)settled.state.gameplayReceipts=[...(base.gameplayReceipts||[]),{eventId:id,requestHash:event.gameplayRequestHash,record:{eventId:id,gameplayRequestHash:event.gameplayRequestHash,gameplayResult:record.gameplayResult,gameplayAction:record.gameplayAction}}].slice(-2000);
  queueEventEffects(settled.state,record,{historical});
  put(F.state+'.pending-event.json',{id,baseRevision:base.revision||0,after:settled.state,record})
  appendSession(F.sessions,record);saveState(F.state,settled.state,now);fs.unlinkSync(F.state+'.pending-event.json')
  return {state:settled.state,record,duplicate:false}
}
export function undoLatestEvent(F,eventId,now=Date.now(),{allowLatestOwnerContact=false,ownerContact=null}={}) {
  recoverEvent(F,now)
  const current=loadState(F.state,now),records=readSessions(F.sessions,500)
  const event=records.find(r=>r.eventId&&r.before&&r.after)
  if(!event||event.eventId!==eventId)throw Error('BODY_UNDO_NOT_LATEST: only the latest recorded event can be undone')
  if(records.some(r=>r.undoOf===eventId))throw Error('BODY_ALREADY_UNDONE')
  if(event.gameplayAction)throw Error('GAMEPLAY_UNDO_REQUIRES_CORRECTION: completed device interactions must not restart devices through undo')
  // Permit deterministic clock advancement; refuse unrelated edits or later events.
  const clock=Date.parse(current.updatedAt)||now,at=Date.parse(event.recordedAt)||clock;
  const expected=advance({...structuredClone(current),...structuredClone(event.after)},at,clock);
  const comparable=x=>{const p=projection(x);delete p.phase;for(const key of ['mood','personality'])if(!Object.hasOwn(event.before,key)||!Object.hasOwn(event.after,key))delete p[key];return p};
  const matchesExpected=candidate=>hash(comparable(current))===hash(comparable(candidate))||(Object.hasOwn(event.after,'mood')&&hash(comparable(current))===hash(comparable({...candidate,mood:computeMood(candidate,clock)})));
  let rebaseOwner=false,contactPersonality=false;
  if(!matchesExpected(expected)){
    const contactAt=Date.parse(current.lastOwnerContactAt||'');
    const rebased=Number.isFinite(contactAt)?noteOwnerContact(expected,contactAt,{fromQq:true,rebase:true}):null;
    const verifiedContact=ownerContact&&Number(ownerContact.time)===contactAt&&Object.hasOwn(event,'ownerContactBefore');
    const contactEffect=verifiedContact?noteOwnerContact({...expected,lastOwnerContactAt:event.ownerContactBefore},contactAt,{fromQq:true,text:ownerContact.text,messageId:ownerContact.id}):null;
    if(allowLatestOwnerContact&&contactAt>=at&&contactAt<=clock&&(matchesExpected(rebased)||(contactEffect&&matchesExpected({...rebased,personality:contactEffect.personality})))){rebaseOwner=true;contactPersonality=Boolean(contactEffect&&!matchesExpected(rebased));}
    else throw Error('BODY_UNDO_CONFLICT: later manual changes or events require review');
  }
  const restored={...structuredClone(current),...structuredClone(event.before)}
  // Legacy records predate this field. Remove only feedback linked to that event,
  // without discarding a later independent item action.
  const shift=current.cuntShift
  if(!Object.hasOwn(event.before,'cuntShift') && shift && (shift.eventId===eventId || (!shift.eventId && ['intimacy','selfplay'].includes(shift.source) && shift.at===event.occurredAt)))restored.cuntShift=null
  if(contactPersonality)restored.personality=noteOwnerContact({...restored,lastOwnerContactAt:event.ownerContactBefore},Date.parse(current.lastOwnerContactAt),{fromQq:true,text:ownerContact.text,messageId:ownerContact.id}).personality;
  let next=advance(restored,at,clock);
  if(rebaseOwner){next=noteOwnerContact(next,Date.parse(current.lastOwnerContactAt),{fromQq:true,rebase:true});next.updatedAt=new Date(clock).toISOString();}
  const id='undo-'+eventId
  const record={eventId:id,undoOf:eventId,at:new Date(now).toISOString(),occurredAt:new Date(now).toISOString(),recordedAt:new Date(now).toISOString(),kinds:['correction'],...(Array.isArray(event.useSessionIds)&&event.useSessionIds.length?{useSessionIds:event.useSessionIds}:{}),thought:'撤销最近一次事件；原流水保留'}
  next.appliedEvents=[...(current.appliedEvents||[]),id].slice(-2000)
  if (Array.isArray(event.useSessionIds) && event.useSessionIds.length && current.confirmedUseSessionIds) {
    next.confirmedUseSessionIds = { ...current.confirmedUseSessionIds }
    for (const sid of event.useSessionIds) delete next.confirmedUseSessionIds[sid]
  }
  queueUndoEffects(next,record);
  put(F.state+'.pending-event.json',{id,baseRevision:current.revision||0,after:next,record})
  appendSession(F.sessions,record);saveState(F.state,next,now);fs.unlinkSync(F.state+'.pending-event.json');return next
}
const VALID_KINDS = new Set(['vaginal', 'anal', 'oral', 'mammary', 'handjob', 'selfplay', 'other'])
const DETECTOR_POS_MAP = [
  [/面对面抱坐|抱坐|跨坐|莲花/i, 'lotus'],
  [/正常位|传教士/i, 'missionary'],
  [/后入/i, 'doggy'],
  [/背对骑乘|背坐/i, 'reverse_cowgirl'],
  [/骑乘|女上/i, 'cowgirl'],
  [/侧卧|侧入/i, 'spooning'],
  [/压墙|站立/i, 'standing'],
  [/压腿|种马|深顶/i, 'mating_press'],
]
const DETECTOR_ZONE_MAP = [
  [/耳鳍|耳根|耳朵/i, 'earFins'],
  [/尾根|腰窝|尾巴/i, 'tailBase'],
  [/后颈|锁骨|颈|脖子/i, 'neckCollar'],
  [/大腿内侧|腿根|腿间/i, 'innerThigh'],
]
const DETECTOR_KINK_MAP = [
  [/内射|灌满|腔内/i, 'creampie'],
  [/低语|耳边|羞话/i, 'dirty_talk'],
  [/口交|深喉/i, 'oral_service'],
  [/乳交/i, 'paizuri'],
  [/束缚|蒙眼|捆/i, 'light_bondage'],
  [/镜前|视线/i, 'mirror_watch'],
  [/突袭|捉弄/i, 'surprise_touch'],
  [/足|踩|腿间厮磨/i, 'thigh_foot'],
  [/温存|抱睡/i, 'aftercare'],
]

function mapDetectorTag(raw, catalog, regexMap) {
  const s = String(raw || '').trim()
  if (!s) return ''
  if (catalog.some((x) => x.id === s)) return s
  const hit = regexMap.find(([re]) => re.test(s))
  return hit ? hit[1] : ''
}

function mapDetectorKind(raw) {
  const s = String(raw || '').trim()
  if (!s) return ''
  const lower = s.toLowerCase()
  if (VALID_KINDS.has(lower)) return lower
  if (/阴道|插入|性交|做爱|抽插|内射/i.test(s)) return 'vaginal'
  if (/肛|后庭/i.test(s)) return 'anal'
  if (/口交|口含|舔弄下体|吹/i.test(s)) return 'oral'
  if (/乳交|胸推/i.test(s)) return 'mammary'
  if (/手交|指交|手指|抚弄|揉/i.test(s)) return 'handjob'
  if (/自慰|自己弄/i.test(s)) return 'selfplay'
  return normalizeKind(s) === 'vaginal' ? 'other' : normalizeKind(s)
}

function parseDetectorNum(val) {
  if (typeof val === 'number' && Number.isFinite(val)) return val
  const s = String(val || '').trim()
  if (!s) return undefined
  const n = Number(s)
  if (Number.isFinite(n)) return n
  if (/极高|激烈|很强/.test(s)) return 5
  if (/中高|偏高/.test(s)) return 4
  if (/中等|中|适中/.test(s)) return 3
  if (/高/.test(s)) return 4
  if (/低|轻|微/.test(s)) return 2
  return undefined
}

/** 将后台检测模型输出归一化为可通过 events/review → commitEvent 校验的标准事件草稿。 */
export function normalizeDetectorCandidateEvent(raw = {}) {
  const rawKinds = Array.isArray(raw.kinds) ? raw.kinds : (raw.kinds ? [raw.kinds] : [])
  const kinds = [...new Set(rawKinds.map(mapDetectorKind).filter((k) => VALID_KINDS.has(k)))]
  if (!kinds.length) kinds.push('other')
  const mapList = (v, catalog, regexMap) => [...new Set((Array.isArray(v) ? v : []).map((x) => mapDetectorTag(x, catalog, regexMap)).filter(Boolean))]
  const positions = mapList(raw.positions, POSITION_CATALOG, DETECTOR_POS_MAP)
  const kinks = mapList(raw.kinks, KINK_CATALOG, DETECTOR_KINK_MAP)
  const zones = mapList(raw.zones, EROGENOUS_ZONES_CATALOG, DETECTOR_ZONE_MAP)
  const toysUsed = mapList(raw.toysUsed, EQUIPMENT_CATALOG, [])
  const rawBlob = `${rawKinds.join(' ')} ${raw.thought || ''}`
  if (!positions.length) {
    for (const [re, id] of DETECTOR_POS_MAP) if (re.test(rawBlob) && !positions.includes(id)) positions.push(id)
  }
  const ejacs = Array.isArray(raw.ejaculations)
    ? raw.ejaculations
        .filter((e) => e && typeof e.where === 'string' && ['womb', 'butt', 'anal', 'mouth', 'body', 'face', 'condom', 'other'].includes(e.where))
        .map((e) => ({ where: e.where, volume: Number.isFinite(Number(e.volume)) && Number(e.volume) > 0 ? Math.min(40, Math.max(20, Math.round(Number(e.volume)))) : 30 }))
    : []
  if (!ejacs.length && /内射|射进|灌满/.test(rawBlob)) ejacs.push({ where: 'womb', volume: 30 })
  const intensity = parseDetectorNum(raw.intensity)
  const orgasms = parseDetectorNum(raw.orgasms)
  const durationMin = parseDetectorNum(raw.durationMin)
  return {
    kinds,
    ...(positions.length ? { positions } : {}),
    ...(kinks.length ? { kinks } : {}),
    ...(zones.length ? { zones } : {}),
    ...(toysUsed.length ? { toysUsed } : {}),
    ...(ejacs.length ? { ejaculations: ejacs } : {}),
    ...(intensity !== undefined ? { intensity: Math.max(1, Math.min(5, Math.round(intensity))) } : {}),
    ...(orgasms !== undefined ? { orgasms: Math.max(0, Math.min(10, Math.round(orgasms))) } : {}),
    ...(durationMin !== undefined ? { durationMin: Math.max(1, Math.min(300, Math.round(durationMin))) } : {}),
    thought: String(raw.thought || '').trim().slice(0, 800),
  }
}

export function proposeEvent(F,event,sourceMessageIds,now=Date.now()) {
  const id=eventKey({sourceMessageIds},now),state=loadState(F.state,now)
  if((state.candidates||[]).some(c=>c.id===id))return {id,duplicate:true}
  const candidate={id,createdAt:new Date(now).toISOString(),occurredAt:event.occurredAt||null,source:sourceMessageIds.some(id=>String(id).startsWith('simulation:'))?'simulation':'qq-detector',sourceMessageIds,event,status:'pending'}
  state.candidates=[...(state.candidates||[]),candidate].slice(-30);saveState(F.state,state,now);return candidate
}
