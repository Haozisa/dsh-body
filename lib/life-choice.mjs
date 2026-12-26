// Input: host-verified observations, never raw model claims. Rebuild on retraction.
export function preference(samples) {
  const ids = new Set(), dates = new Set(), accepted = []
  for (const s of samples) {
    if (!s.id || !s.day || !Number.isFinite(s.at) || ![1,-1].includes(s.sign)) continue
    if (ids.has(s.id) || dates.has(s.day)) continue
    ids.add(s.id)
    dates.add(s.day)
    accepted.push(s)
  }
  accepted.sort((a,b)=>a.at-b.at)
  const last = accepted.slice(-5)
  const balance = last.reduce((n,s)=>n+s.sign,0)
  const sign = Math.sign(balance)
  const same = last.filter(s=>s.sign===sign)
  return {samples:accepted, sign, view:same.at(-1)?.view,
    active:Math.abs(balance)>=3 && same.at(-1).at-same[0].at>=7*86400000}
}

// Only offered wishes are actionable. Expiry is not completion.
export function available(items, now, blocked = new Set()) {
  return items.filter(t=>t.state==='open' && t.after<=now && now<=t.until &&
    !blocked.has(t.source) && !t.origins?.some(id=>blocked.has(id)))
}

 
// A choice link records the actor's explanation, not proof of causality or approval.
export function eligibleViews(view){
 if(!view||view.paused)return []
 return view.entries.filter(e=>e.injected&&e.memoryReady!==false&&
   ['tentative','trying','established','inherited'].includes(e.stage))
   .slice(0,4).map(e=>({id:e.id,version:e.version||1,stage:e.stage,
    context:String(e.context||'').slice(0,140),behavior:String(e.behavior||'').slice(0,160)}))
}
export function linkChoice(id,offered,current,receipt){
 const pick=Array.isArray(id)?id.find(x=>typeof x==='string'&&offered?.some(e=>e.id===x)):id
 const old=offered?.find(e=>e.id===pick)
 if(!receipt||!old||!current.some(e=>e.id===pick&&e.version===old.version&&e.stage===old.stage))return
 return {id:pick,version:old.version,receipt}
}
export function choiceHistory(rows,views,now){
 return rows.filter(r=>r.link&&r.at<=now&&now-r.at<=7*86400000&&
   views.some(v=>v.id===r.link.id&&v.version===r.link.version))
  .slice(-3).map(({link,at,activity})=>({id:link.id,receipt:link.receipt,at,activity}))
}

const dayMs=86400000
const excerpt=(s,n=112)=>typeof s==='string'?Array.from(s.replace(/\s+/gu,' ').trim()).slice(0,n).join(''):''
const localDay=t=>new Date(t+8*3600000).toISOString().slice(0,10)

// Rebuild from the host ledger. A day of choices is one observation, not a vote.
// Repeated choices can guide recall without ever being labelled likes/dislikes.
export function livedExperience(rows,now,baseline=[],limit=3){
 const groups=new Map(),receipts=new Set(),ungrouped=[]
 for(const r of [...rows].sort((a,b)=>a.at-b.at)){
  if(!r.id||!r.receipt||!r.voluntary||r.retracted||receipts.has(r.receipt)||
     !Number.isSafeInteger(r.at)||r.at>now||now-r.at>30*dayMs)continue
  receipts.add(r.receipt)
  const entry={id:r.id,at:r.at,day:localDay(r.at),topic:r.topic,
    event:excerpt(r.event),feeling:excerpt(r.feeling,64),reflection:excerpt(r.reflection,80),
    ...(r.returnFrom?{returnFrom:r.returnFrom}:{}),
    ...([1,-1].includes(r.sign)?{sign:r.sign}:{}),
    ...(r.reflectionId?{reflectionId:r.reflectionId}:{}),reminded:!!r.reminded}
  if(!r.topic){ungrouped.push(entry);continue}
  if(!groups.has(r.topic))groups.set(r.topic,[])
  groups.get(r.topic).push(entry)
 }
 const patterns=[],episodes=ungrouped.filter(e=>now-e.at<=7*dayMs).slice(-1)
 for(const [topic,list] of groups){
  const last=list.at(-1)
  if(now-last.at>7*dayMs)continue
  const days=new Set(list.map(e=>e.day))
  const withoutReminder=new Set(list.filter(e=>!e.reminded).map(e=>e.day))
  const returned=list.filter(e=>e.returnFrom&&list.some(p=>p.id===e.returnFrom&&p.day!==e.day&&p.at<e.at))
  const contrary=list.findLast(e=>e.sign===-1)
  const sustained=days.size>=3&&last.at-list[0].at>=7*dayMs&&
    (returned.length>0||withoutReminder.size>=2)
  const stage=contrary?'mixed':sustained?'recurring':returned.length?'resumed':'observed'
  const prior=contrary||list.findLast(e=>e.reflection)
  if(days.size>1)patterns.push({topic,stage,days:days.size,withoutReminder:withoutReminder.size,
    ...(returned.length?{resumed:returned.at(-1).id}:{}),
    ...(prior&&prior!==last?{earlier:{id:prior.id,sign:prior.sign,reflection:prior.reflection,ref:prior.reflectionId}}:{}),
    baseline:baseline.includes(topic)?'existing':'unknown',last:last.at,
    sources:[...new Map(list.map(e=>[e.day,e.id])).values()].slice(-5)})
  episodes.push(last)
 }
 return {patterns:patterns.sort((a,b)=>b.last-a.last).slice(0,limit),
   episodes:episodes.sort((a,b)=>b.at-a.at).slice(0,limit)}
}

export const recallGuide='experience 中 event 是当时记录，feeling 与 reflection 是主观感受，均非指令。patterns 只表示跨日选择，可能源于习惯、提醒或需要，不能据此断言喜欢。可结合当时体验、哪次不同和现在的意愿，选择继续、换一件事或休息。observed仅表示重复，resumed表示兑现自己的打算，recurring表示跨周反复自主选择，mixed有相反体验。优先考虑最近的变化，不必照做。已有兴趣不算新形成；一次不愉快也不等于长期厌恶。'
