import {clipContextText,contextBytes} from './context-budget.js'

// These views are for model tools only. UI, persistence and action receipts use the source data.
const sceneLists = ['pending','intents','contacts','activities','attempts','tasks']
const roomLists = ['diaries','interactions','receipts','runs']
const budget = 2900
export function statusParams(kind) {
  const sections = kind === 'room' ? roomLists : sceneLists
  return {
    detail:{type:'string',enum:['brief',...sections,'full'],description:'默认摘要；按分类从新到旧查询。full 返回原版完整快照。'},
    offset:{type:'integer', minimum:0,description:'下一页使用上页的 nextOffset'},
    limit:{type:'integer',minimum:1,maximum:10,description:'每页最多 10 条，默认 4 条'}
  }
}

function page(records, detail, args, revision) {
  const offset = Number.isSafeInteger(args.offset) ? Math.max(0,args.offset) : 0
  const limit = Number.isInteger(args.limit) ? Math.max(1,Math.min(10,args.limit)) : 4
  const result = {detail,revision,offset,total:records.length,items:[],nextOffset:null}
  for (const record of records.slice(offset, offset+limit)) {
    result.items.push(record)
    // Keep one oversized record intact instead of cutting JSON, IDs or receipts.
    if (result.items.length > 1 && contextBytes(result) > budget-32) {
      result.items.pop()
      break
    }
  }
  const next = offset + result.items.length
  if (next < records.length) result.nextOffset = next
  return JSON.stringify(result)
}
const more = '用 detail 按分类查询，nextOffset 续页。优先分页，不读取临时文件。'
export function sceneView(s,args={}) {
  const detail=args?.detail
  if (detail==='full') return JSON.stringify(s)
  if (sceneLists.includes(detail)) {
    const rows=detail==='tasks' ? Object.entries(s.tasks||{}).map(([id,value])=>({id,...value})).sort((a,b)=>a.at-b.at)
      : s[detail]||[]
    return page([...rows].reverse(),detail,args,s.revision)
  }
  const {version,revision,updatedAt,settings,counts,ownerLastMessageAt,contactHold,active}=s
  const current=active && s.intents.find(i=>i.id===active.id)
  const pending=(s.pending||[]).filter(i=>i.id!==active?.id).slice(-3).reverse().map(
    ({id,kind,topic,status,expiresAt,blockedBy})=>({id,kind,topic,status,expiresAt,blockedBy:clipContextText(blockedBy||'',160)}))
  const result={version,revision,updatedAt,settings,counts,ownerLastMessageAt,contactHold,
    scene:{...s.scene,summary:clipContextText(s.scene?.summary||'',420)},
    active:active ? {...active,topic:current?.topic,opportunityId:current?.opportunityId||undefined}:null,
    pending,totals:Object.fromEntries(sceneLists.map(k=>[k,k==='tasks'?Object.keys(s.tasks||{}).length:s[k]?.length||0])),more}
  while (pending.length && contextBytes(result)>budget) pending.pop()
  return JSON.stringify(result)
}

export function roomView(s,args={}) {
  const detail=args?.detail
  if (detail==='full') return JSON.stringify(s)
  // The room store already presents newest records first.
  if (roomLists.includes(detail)) return page(s[detail]||[],detail,args)
  const {character,gate,automaticGate,busy,usedToday,remainingToday,activityRemainingToday,
    dailyDiary,nextAt,backoffUntil,mood,lastSuccessAt,activityVerified,diaryVerified,automaticEnabled,sleeping}=s
  return JSON.stringify({character,gate,automaticGate,busy,usedToday,remainingToday,activityRemainingToday,
    dailyDiary,nextAt,backoffUntil,mood,lastSuccessAt,activityVerified,diaryVerified,automaticEnabled,sleeping,
    totals:Object.fromEntries(roomLists.map(k=>[k,s[k]?.length||0])),more})
}
