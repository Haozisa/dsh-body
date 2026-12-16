/**
 * 角色的身体 · QQ 联动
 *
 * 两条线：
 *   1. 读主人最近在私聊里说话的时间（寂寞值的真实来源）；
 *   2. 发情到忍不住时，主动给主人发 QQ 私聊（走 Surfcore 桥接 /api/send/private）。
 * 不依赖 dsh-xi 的模块，只按同样的协议直接说话，避免插件互相缠住。
 */
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'

function readText(file) {
  try {
    return fs.readFileSync(file, 'utf8')
  } catch {
    return ''
  }
}

function readJson(file, fallback) {
  const raw = readText(file)
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}
export function validConsoleToken(value){const token=String(value||'').trim();return token.length>=16&&token.length<=128&&/^[A-Za-z0-9_-]+$/.test(token)?token:''}

export function ownerQQOf(surfcoreRoot) {
  const cfg = readJson(path.join(surfcoreRoot, 'config.json'), {}) || {}
  return String(cfg.ownerQQ || cfg.qq?.ownerQQ || '').replace(/^private:/i, '').trim()
}

/**
 * 主人最近一次主动说话是什么时候（只算他发的，不算角色自己发的）。
 * 返回 { ownerQQ, lastOwnerMessageAt, sample } 或 null。
 */
export function readOwnerActivity(surfcoreRoot) {
  const ownerQQ = ownerQQOf(surfcoreRoot)
  if (!/^\d{5,12}$/.test(ownerQQ)) return null
  const social = readJson(path.join(surfcoreRoot, 'state', 'social-v2.json'), {}) || {}
  const conv = social?.conversations?.[`private:${ownerQQ}`]
  if (!conv) return { ownerQQ, lastOwnerMessageAt: null, sample: '' }
  let last = 0
  let sample = '',messageId=null
  const recent = Array.isArray(conv.recentMessages) ? conv.recentMessages : []
  for (const m of recent) {
    if (!m || m.isSelf) continue
    const t = Number(m.time || m.at || 0)
    if (t > last) {
      last = t
      sample = String(m.plain || m.text || '').slice(0, 500)
      messageId=m.messageId??m.id??String(t)
    }
  }
  const incoming = Number(conv.lastIncomingAt || 0)
  if (incoming > last) {last = incoming;sample='';messageId=null}
  return { ownerQQ, lastOwnerMessageAt: last || null, sample,messageId }
}

/** 读取主人私聊最近的几条消息（用于后台漏记检测）。 */
export function readRecentPrivateMessages(surfcoreRoot, limit = 12) {
  const ownerQQ = ownerQQOf(surfcoreRoot)
  if (!/^\d{5,12}$/.test(ownerQQ)) return []
  const social = readJson(path.join(surfcoreRoot, 'state', 'social-v2.json'), {}) || {}
  const conv = social?.conversations?.[`private:${ownerQQ}`]
  const recent = Array.isArray(conv?.recentMessages) ? conv.recentMessages : []
  return recent.slice(-Math.max(1, limit)).map((m) => ({
    id: m?.messageId != null ? String(m.messageId) : m?.id != null ? String(m.id) : null,
    time: Number(m?.time || m?.at || 0),
    isSelf: Boolean(m?.isSelf),
    text: String(m?.plain || m?.text || '').trim(),
  })).filter((m) => m.text && m.time > 0)
}

/** 主动私聊主人。和 dsh-xi 走同一套接口，成功才返回。 */
export async function sendProactiveQqToOwner({ surfcoreRoot, message }) {
  const text = String(message || '').trim()
  if (!text) throw new Error('发送内容不能为空')
  const cfgFile = path.join(surfcoreRoot, 'config.json')
  const cfg = readJson(cfgFile, {}) || {}
  const ownerQQ = String(cfg.ownerQQ || cfg.qq?.ownerQQ || '').replace(/^private:/i, '').trim()
  if (!/^\d{5,12}$/.test(ownerQQ)) throw new Error('未找到有效的 ownerQQ 配置')
  const port = Number(cfg.consolePort) || 3102
  const social = readJson(path.join(surfcoreRoot, 'state', 'social-v2.json'), {}) || {}
  const key = `private:${ownerQQ}`
  const agentToken = String(social?.conversations?.[key]?.agentToken || '').trim()
  const tokenFile = path.join(surfcoreRoot, 'state', 'console-token')
  const consoleToken = validConsoleToken(cfg.consoleToken)||validConsoleToken(readText(tokenFile))
  const headers = {
    'content-type': 'application/json',
    accept: 'application/json',
    ...(consoleToken ? { 'x-console-token': consoleToken } : {}),
  }

  if (agentToken) {
    const res = await fetch(`http://127.0.0.1:${port}/api/send/private`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ userId: ownerQQ, message: text, token: agentToken }),
      signal: AbortSignal.timeout(30000),
    })
    const data = await res.json().catch(() => ({}))
    if (res.ok && data?.ok) return { ok: true, via: 'send-private', ownerQQ, sent: data.sent ?? 1 }
  }

  const res = await fetch(`http://127.0.0.1:${port}/api/notify/owner`, {
    method: 'POST',
    headers,
    body: JSON.stringify({ message: text }),
    signal: AbortSignal.timeout(20000),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data?.ok) throw new Error(data?.error || `HTTP ${res.status}`)
  return { ok: true, via: 'notify-owner', ownerQQ, sent: 1 }
}

/** 把身体插件发生的事件追加到 Surfcore 记忆卡收件箱，标签固定包含「身体状况」。 */
export async function appendBodyMemory({
  surfcoreRoot,
  inboxHome,
  character = 'xi',
  title = '身体状况',
  text = '',
  detail = '',
  importance = 72,
  eventId = '',
  correctionOf = '',
  at = Date.now(),
} = {}) {
  const cleanText = String(text || '').trim()
  if (!cleanText) return { ok: false, reason: 'empty' }
  if(!inboxHome||!path.isAbsolute(inboxHome))throw Error('BODY_MEMORY_HOME_REQUIRED');
  const inboxFile = path.join(inboxHome, 'surfcore', 'characters', String(character || 'xi'), 'memory', 'memory-inbox.jsonl')
  fs.mkdirSync(path.dirname(inboxFile), { recursive: true })
  const createdAt = new Date(at).toISOString()
  const entry = {
    id: eventId || `body_${at}_${Math.random().toString(36).slice(2, 8)}`,
    source: 'xi-body',
    sourceId: eventId || `xi-body:${at}`,
    platform: 'qq',
    scope: 'qq',
    private: true,
    sensitive: true,
    conversationKey: surfcoreRoot?`private:${ownerQQOf(surfcoreRoot)}`:'owner',
    kind: correctionOf ? 'correction' : 'event',
    correctionOf: String(correctionOf||''),
    eventId: eventId||'',
    at,
    title: String(title || '身体状况').slice(0, 80),
    text: cleanText.slice(0, 1200),
    detail: String(detail || '').slice(0, 600),
    tags: ['身体状况'],
    importance: Math.max(1, Math.min(100, Math.round(Number(importance) || 72))),
    createdAt,
    lastSeenAt: createdAt,
  }
  if(eventId&&readText(inboxFile).split(/\r?\n/).some(line=>{try{return JSON.parse(line).id===eventId}catch{return false}}))return {ok:true,duplicate:true}
  fs.appendFileSync(inboxFile, JSON.stringify(entry) + '\n', { encoding: 'utf8', mode: 0o600 })

  // The old /notify endpoint sends capacity warnings to QQ; it is not an inbox signal.
  return { ok: true, inboxFile }
}

export function resolveConsoleEndpoint(surfcoreRoot) {
  const candidates = [];
  if (surfcoreRoot) candidates.push(surfcoreRoot);
  const rootCfg = readJson(path.join(surfcoreRoot || '', 'config.json'), {}) || {};
  if (rootCfg.qqbotRoot && !candidates.includes(rootCfg.qqbotRoot)) candidates.push(rootCfg.qqbotRoot);
  for (const dir of candidates) {
    const cfg = readJson(path.join(dir, 'config.json'), {}) || {};
    const token = validConsoleToken(cfg.consoleToken)||validConsoleToken(readText(path.join(dir, 'state', 'console-token')));
    if (token) return { port: Number(cfg.consolePort) || Number(rootCfg.consolePort) || 3102, token };
  }
  return { port: Number(rootCfg.consolePort) || 3102, token: '' };
}

export async function submitBodySignal({surfcoreRoot,character='xi',phase,context='',decisionId=null,interactionIds=[],now=Date.now()}) {
 const { port, token } = resolveConsoleEndpoint(surfcoreRoot);
 if(!token)throw Error('BODY_CONSOLE_TOKEN_MISSING');
 const res=await fetch('http://127.0.0.1:'+port+'/api/purpose/body-signal',{method:'POST',headers:{'content-type':'application/json','x-console-token':token},body:JSON.stringify({character,phase,context:String(context).slice(0,600),decisionId,interactionIds,at:now}),signal:AbortSignal.timeout(5000)});
 const data=await res.json();if(!res.ok||!data.ok)throw Error(data.error||'BODY_SIGNAL_FAILED');return data;
}

export async function triggerPanelQqInteraction({surfcoreRoot,payload={},timeoutMs=8000}) {
  const { port, token } = resolveConsoleEndpoint(surfcoreRoot);
  if(!token)return {ok:false,reason:'missing-token',error:'BODY_CONSOLE_TOKEN_MISSING'};
  const res=await fetch('http://127.0.0.1:'+port+'/api/purpose/panel-interaction',{method:'POST',headers:{'content-type':'application/json','x-console-token':token},body:JSON.stringify(payload),signal:AbortSignal.timeout(timeoutMs)});
  const data=await res.json().catch(()=>({ok:false,error:`HTTP ${res.status}`}));
  return data;
}

function localDayStr(ts = Date.now()) {
  const d = new Date(ts)
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

/**
 * 读取今日有效 Token 消耗（cacheMiss + output）。
 * 优先读取 Surfcore 的 state/token-usage.jsonl；若今日无记录，回退读取 ~/.dsh/.dshw-usage.json（按 10% 折算有效 Token）。
 */
export {todayUsage as readTodayEffectiveTokens} from './usage-rewards.js'
