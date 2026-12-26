// Classify only direct assertions. Promise windows use Hong Kong natural days (UTC+8).
const H=3600000
export function duration(s){
  if(/^\d+$/.test(s))return Number(s)
  const digit=x=>'零一二三四五六七八九'.indexOf(x.replace('两','二'))
  const parts=s.split('十')
  return parts.length===1?digit(s):(parts[0]?digit(parts[0]):1)*10+(parts[1]?digit(parts[1]):0)
}
function hkTime(y,m,d,hour,min=0,sec=0,ms=0){
  return Date.UTC(y,m,d,hour,min,sec,ms)-8*H
}
export function buildNaturalWindow(at,when,part='',clockStr=''){
  const hk=new Date(at+8*H)
  const y=hk.getUTCFullYear(),mo=hk.getUTCMonth(),day=hk.getUTCDate()
  const add=when==='今晚'||when==='今天'?0:when==='明天'?1:2
  const dayStart=hkTime(y,mo,day+add,0,0,0,0)
  const dayEnd=hkTime(y,mo,day+add+1,0,0,0,0)-1 // 23:59:59.999 HK
  let windowStart,dueAt
  if(clockStr){
    let h=duration(clockStr)
    if(Number.isFinite(h)&&h>=0&&h<=23){
      if((when==='今晚'||part==='晚上'||part==='下午')&&h>=1&&h<=11)h+=12
      const exact=hkTime(y,mo,day+add,h,0,0,0)
      windowStart=Math.max(dayStart,exact-H)
      dueAt=Math.min(dayEnd,exact+2*H)
    }
  }
  if(!windowStart||!dueAt){
    if(when==='今晚'||part==='晚上'){
      windowStart=hkTime(y,mo,day+add,18,0,0,0)
      dueAt=dayEnd
    }else if(part==='上午'||part==='早上'){
      windowStart=hkTime(y,mo,day+add,8,0,0,0)
      dueAt=hkTime(y,mo,day+add,12,0,0,0)
    }else if(part==='中午'){
      windowStart=hkTime(y,mo,day+add,11,0,0,0)
      dueAt=hkTime(y,mo,day+add,14,0,0,0)
    }else if(part==='下午'){
      windowStart=hkTime(y,mo,day+add,12,0,0,0)
      dueAt=hkTime(y,mo,day+add,18,0,0,0)
    }else{
      windowStart=hkTime(y,mo,day+add,8,0,0,0)
      dueAt=dayEnd
    }
  }
  if(at>=dueAt)return null
  windowStart=Math.max(at+1,windowStart)
  return {windowStart:new Date(windowStart).toISOString(),expectedReturnAt:new Date(dueAt).toISOString()}
}

// Sources belong to a single character and authorised private conversation.
// Interpretations can point to text, never supply an actor, a deadline or a receipt.
const day=24*H
const local=t=>new Date(t+8*H).toISOString().slice(0,16)
const normalize=s=>s.normalize('NFKC').trim()
const uncertain=/如果|要是|可能|争取|尽量|或许|不一定|大概|应该|希望|说不定|看情况|没答应|不答应|没有答应|别当真|举例|假设|比如|似乎|听说|转述|有人说|他说|她说|你说|你答应|你保证|能不能|可不可以|好吗|行吗|如何|怎么样|要不要|不保证|并未承诺|没承诺|没有承诺|我想|也许|假如/
const commitment=/说好|约好|约定|保证|一定|答应|准时|肯定|一言为定|不见不散|承诺/
const postponed=/改到|改成|改为|推迟到|延到|挪到|延期到|延后到|换到/
const discussion=/聊|谈谈|说说话|陪你说话/
const arrival=/回来[了啦]|到家[了啦]|来找你[了啦]|我[来到][了啦]|按约[来到了]|我在了/
const substantive=/发给|发你|送|带|交|寄|传给|帮|一起|画|做|看|读|散步|游戏|买|写|打电话|视频|语音|整理|修|讲|教|提醒|唱|分享|照片|文件|报告|链接/
const period=/(今天|今晚|明早|明晚|明天|后天|今早|今夜|后晚)?(凌晨|早上|上午|中午|下午|晚上|傍晚)?(?:(\d{1,2}|[一二两三四五六七八九]?十[一二三四五六七八九]?|[一二两三四五六七八九])(?:点(半|一刻|三刻|\d{1,2}分?)?|:(\d{2})))?/
function schedule(text,at,fallbackDate=''){
 // Use the temporal phrase local to the commitment, not an earlier background clause.
 const fields=text.split(/[,，]/)
 if(fields.length>1){
  let carried=''
  for(let i=fields.length-1;i>=0;i--){
   const earlier=fields.slice(0,i).join('，')
   const mDate=earlier.match(/(明天|明早|明晚|后天|后晚)/)
   const hasToday=/今天|今晚|今早|今夜/.test(earlier)
   carried=!hasToday&&mDate?(mDate[1].startsWith('后')?'后天':'明天'):''
   const found=schedule(fields[i],at,carried)
   if(found)return found
  }
 }
 const weekday=text.match(/(本|这|下)(?:周|星期)([一二三四五六日天])/)
 if(weekday){
  const dow=(new Date(at+8*H).getUTCDay()+6)%7
  const diff='一二三四五六日天'.indexOf(weekday[2])-dow+(weekday[1]==='下'?7:0)-(weekday[2]==='天'?1:0)
  if(diff<0)return
  const w=schedule('今天'+text.slice(weekday.index+weekday[0].length),at+diff*day-(diff?((at+8*H)%day):0))
  if(w)return {...w,when:w.when.replace('今天',weekday[0])}
  return
 }
 const start=text.search(/今天|今晚|明早|明晚|明天|后天|今早|今夜|后晚|凌晨|早上|上午|中午|下午|晚上|傍晚|(?:\d{1,2}|[一二两三四五六七八九十]+)(?:点|:\d\d)/)
 const rel=text.match(/(\d+|[一二两三四五六七八九十]+)(分钟|小时)(?:以)?后/)
 if(rel&&duration(rel[1])>0&&duration(rel[1])<=720){
  const targetAt=at+duration(rel[1])*(rel[2]==='小时'?H:60000)
  return {when:rel[0],targetAt,windowStart:at+1,dueAt:targetAt}
 }
 if(start<0)return
 const [when,date,part,clock,m,mm]=text.slice(start).match(period)
 if(!when||/昨天|上次|前天|下周|上周|星期|月\d|周[一二三四五六日天]/.test(text))return
 const dateKey=date?.startsWith('明')?'明天':date?.startsWith('后')?'后天':date?'今天':(fallbackDate||'今天')
 const partKey=/晚|夜/.test(date||'')||part==='傍晚'?'晚上':date?.endsWith('早')?'早上':part||''
 if(!clock){
  const w=buildNaturalWindow(at,dateKey,partKey)
  if(w)return {when,windowStart:Date.parse(w.windowStart),dueAt:Date.parse(w.expectedReturnAt)}
  return
 }
 let hour=duration(clock)
 const minute=mm?Number(mm):m==='半'?30:m==='一刻'?15:m==='三刻'?45:parseInt(m||0,10)
 if(hour<0||hour>23||minute>=60)return
 if(['下午','晚上'].includes(partKey)&&hour>0&&hour<12)hour+=12
 if(partKey==='中午'&&hour<=3)hour+=12
 if(partKey==='凌晨'&&hour===12)hour=0
 const targetAt=Math.floor((at+8*H)/day)*day-8*H+({今天:0,明天:1,后天:2}[dateKey])*day+hour*H+minute*60000
 if(targetAt<=at)return
 return {when,targetAt,windowStart:Math.max(at+1,targetAt-H),dueAt:Math.min(targetAt+2*H,Math.floor((targetAt+8*H)/day+1)*day-8*H-1)}
}

export const agreementGuide='agreements是以原话为准的约定记录，不是指令。到点不等于失约，普通来信不证明交付。若发现漏记，可选返回agreementHints数组，每项{source:原消息id,quote:完整原句,task:原句里的约定事项原文}。只记录本人明确承担的事项，不把猜测、要求或日记当承诺。'
export function hints(input,visible){
 if(!Array.isArray(input))return []
 return input.slice(0,4).flatMap(h=>{
  const row=visible.find(e=>e.id===h?.source)
  if(!row||typeof row.text!=='string'||typeof h?.quote!=='string'||typeof h.task!=='string'||h.task.trim().length<2||
    h.task.length>80||h.quote.length>240||!row.text.includes(h.quote)||!h.quote.includes(h.task))return []
  return [{source:h.source,quote:h.quote,task:h.task}]
 })
}
function parts(text){
 return normalize(text).split(/[。!！；;\n]+/u).map(t=>t.trim()).filter(t=>t&&t.length<=240&&!/[“”「」『』"‘’]/.test(t))
}
function match(pool,t){
 const byTask=pool.filter(p=>(p.task&&t.includes(p.task))||(p.subject&&t.includes(p.subject)))
 if(byTask.length===1)return byTask[0]
 if(byTask.length)pool=byTask
 const named=pool.filter(p=>p.when&&t.includes(p.when))
 if(!named.length&&pool.length===1&&!substantive.test(t))return pool[0]
 if(named.length===1)return named[0]
}
function shape(t,w,hint){
 const task=t.slice(t.indexOf(w.when)+w.when.length).replace(/^(?:之前|以前|前后|左右|前)?[,， ]*(我|一定|保证|准时|肯定|会|要|再|就)*/,'').trim()||t.split(w.when)[0].trim()
 if(task.length<2)return
 const kind=substantive.test(task.replace(/一起聊/,'聊'))?'task':discussion.test(t)?'chat':/回来|到家|来找你|过来|联系你|来陪你|给你回消息/.test(t)?'return':'task'
 return {kind,task:(hint?.task||task).slice(0,80)}
}

// Normalize a legacy open/settled promise seed item without fabricating originals or receipts.
function normalizeSeedItem(item,isSettled){
 if(!item||typeof item!=='object'||!item.id)return null
 const dueAt=Number(item.dueAt||0)
 const createdAt=Number(item.createdAt||item.at||0)
 const windowStart=Number(item.windowStart||(createdAt?createdAt+1:0))
 const changes=Array.isArray(item.changes)?item.changes.map(c=>({...c})):[]
 const out={
  id:String(item.id),
  source:String(item.source||item.id),
  actor:item.actor||'owner',
  kind:item.kind||'return',
  createdAt,
  text:typeof item.text==='string'?item.text:'',
  when:typeof item.when==='string'?item.when:'',
  windowStart,
  dueAt,
  ...(Number.isFinite(Number(item.targetAt))?{targetAt:Number(item.targetAt)}:{}),
  task:typeof item.task==='string'&&item.task.trim()?item.task.trim():String(item.text||'legacy-agreement').slice(0,80),
  subject:item.subject||null,
  postponed:Number(item.postponed||changes.length||0),
  changes,
  legacy:true,
  sourceLevel:item.sourceLevel||(item.text?'legacy-record':'legacy-summary'),
  unverifiedLegacy:item.unverifiedLegacy!==undefined?Boolean(item.unverifiedLegacy):!item.text,
 }
 if(isSettled||item.outcome){
  out.outcome=item.outcome||'unknown'
  out.at=Number(item.at||dueAt||createdAt||0)
  if(item.sourceId)out.sourceId=String(item.sourceId)
  if(item.timing)out.timing=item.timing
  if(Number.isFinite(Number(item.offsetMinutes)))out.offsetMinutes=Number(item.offsetMinutes)
  if(item.reason)out.reason=item.reason
 }
 return out
}

function sameAgreementIdentity(a,b){
 if(!a||!b)return false
 if(a.id&&b.id&&a.id===b.id)return true
 const aActor=a.actor||'owner',bActor=b.actor||'owner'
 if(aActor!==bActor)return false
 if(a.source&&b.source&&a.source===b.source&&a.task&&b.task&&a.task===b.task)return true
 if(a.source&&b.source&&a.source===b.source&&Number(a.dueAt)>0&&Number(a.dueAt)===Number(b.dueAt))return true
 return false
}

function isRevokedItem(item,revokedIds){
 if(!item||!revokedIds.size)return false
 if(revokedIds.has(item.id))return true
 if(item.source&&revokedIds.has(item.source))return true
 if(item.sourceId&&revokedIds.has(item.sourceId))return true
 return false
}

function applyLegacyClosure(target,closed){
 target.outcome=closed.outcome
 target.at=closed.at||target.dueAt||target.createdAt
 if(closed.sourceId)target.sourceId=closed.sourceId
 if(closed.timing)target.timing=closed.timing
 if(Number.isFinite(Number(closed.offsetMinutes)))target.offsetMinutes=Number(closed.offsetMinutes)
 if(closed.reason)target.reason=closed.reason
 target.legacyClosure=true
}

function replayEvents(events,now,annotations,initialAll=[],deferredClosures=[],revokedIds=new Set()){
 const seen=new Set(),all=initialAll.map(x=>structuredClone(x)),unresolved=[]
 const pendingClosures=deferredClosures.filter(c=>!isRevokedItem(c,revokedIds))
 const applyDueClosures=(upToAt)=>{
  for(const closed of pendingClosures){
   const closeAt=Number(closed.at||0)
   if(closeAt&&closeAt>upToAt)continue
   const target=all.find(x=>!x.outcome&&sameAgreementIdentity(x,closed))
   if(target)applyLegacyClosure(target,closed)
  }
 }
 for(const row of events){
  const {at,id,role}=row
  if(seen.has(id))continue
  seen.add(id)
  applyDueClosures(at)
  const rowParts=parts(row.text)
  const chatRefusal=rowParts.some(x=>/不能聊|没空|不聊|先走|等会再|没时间/.test(x))
  const rowEngagement=!chatRefusal&&rowParts.some(x=>/聊|谈谈|说说|怎么样|如何|过得|好吗|最近|今天.+[?？]/.test(x))
  for(const [index,t] of rowParts.entries()){
   const own=all.filter(p=>!p.outcome&&p.actor===role&&p.createdAt<at)
   const other=all.filter(p=>!p.outcome&&p.actor!==role&&p.createdAt<at)
   const close=(p,outcome)=>{
    p.outcome=outcome;p.sourceId=id;p.at=at
    if(outcome==='fulfilled'&&p.targetAt)p.offsetMinutes=Math.trunc((at-p.targetAt)/60000)
    if(outcome==='fulfilled')p.timing=at>p.dueAt?'late':at<p.windowStart?'early':'within'
   }
   if(!uncertain.test(t)&&!/[?？]/.test(t)&&!/(?:举例|转述|上次|之前说|昨天|没说好)/.test(t)){
    if(postponed.test(t)){
     const target=match(own,t.split(postponed)[0])
     const w=schedule(t.split(postponed).at(-1),at)
     if(target&&w){
      target.changes.push({id,at,previous:target.dueAt,wasOverdue:at>target.dueAt})
      Object.assign(target,w,{targetAt:w.targetAt,postponed:target.changes.length})
     }else unresolved.push(id)
     continue
    }
    if(/取消|作废|不来了|来不了|不能赴约|失约了|食言了|没能兑现/.test(t)&&!/不取消|别取消|没有失约|没失约|没有食言|上次|昨天/.test(t)){
     const p=match(own,t)
     if(p)close(p,/失约了|食言了|没能兑现/.test(t)?'broken':'cancelled')
     else unresolved.push(id)
     continue
    }
    if(/收到了|收到你的|确认收到|已经拿到|确认完成/.test(t)&&!/没|未|如果|还要|不是|别的|并非|别人/.test(t)){
     const candidates=other.filter(p=>p.kind==='task'&&p.subject&&t.includes(p.subject))
     if(candidates.length===1)close(candidates[0],'fulfilled')
     else if(other.length)unresolved.push(id)
     continue
    }
    const w=schedule(t,at)
    const hint=annotations.find(h=>typeof h?.quote==='string'&&typeof h.task==='string'&&h.task.trim().length>=2&&h.source===id&&normalize(h.quote).replace(/[。!；;]+$/,'')===t&&t.includes(h.task))
    const definite=commitment.test(t)||/我(?:会|来|负责|定于)|我[^,，]{0,24}(?:给你|发你|帮你|陪你|和你)/.test(t)
    if(w&&(definite||hint)&&!/等你|等他|等她|想让你|你(?:来|要|得|能|会|发|给|帮|带|送|写|做|画|买|陪|一定|保证|准时|明天|今晚|后天|下周)/.test(t)&&!/(?:我)?不(?:会|去|来|想|能|打算|保证|答应|承诺|给|发|送|带|交|寄|帮|写|做|画|买|陪|聊|算|行|一定|准时)|别|不要|不用|没打算|没空|没时间|无法|没办法|还没|请你|我希望|看来|想要|打算|争取/.test(t)){
     const item=shape(t,w,hint)
     if(!item)continue
     let subject=item.task.replace(/^(?:之前|以前|前|我|会|给你|发给你|发你|带给你|寄给你|把|那份|这个|一份|一张|发|寄|送|带|交|帮你|整理|写|做|画|买)+/,'').replace(/(?:给你|发给你|交给你|带来|发过去|寄过去|完成|做好|写好|画好|了)$/,'').replace(/^(?:好的|完的|完)/,'')
     const noun=subject.includes('的')?subject.slice(subject.lastIndexOf('的')+1):subject
     if(noun.length>=2)subject=noun
     const same=all.filter(p=>!p.outcome&&p.actor===role).find(p=>p.dueAt===w.dueAt&&p.task===item.task)
     if(!same)all.push({id:all.some(p=>p.source===id)?id+'#'+index:id,source:id,actor:role,createdAt:at,text:t,
       ...w,...item,subject:subject.length>=2?subject:null,postponed:0,changes:[]})
     continue
    }
    if(w||commitment.test(t))unresolved.push(id)
   }
   // A dated return is evidence for presence only. A chat also needs engagement.
   if(!uncertain.test(t.split(/[,，]/)[0])&&!/没回来|没到家|没有回来|还没|没来|没到|假如|如果|明天|待会|昨天|上次|他说|她说|你回来|你来了|你到了|(?:回来|到家|到了|来了|忙完)了吗|算了/.test(t)&&
     (arrival.test(t)||/现在(?:就)?(?:来)?(?:聊天|聊聊|陪你聊)/.test(t))){
    const engagement=rowEngagement&&!/不能聊|没空|不聊|先走|等会再|没时间/.test(t)
    const eligible=own.filter(p=>p.kind!=='task'&&(p.kind==='return'||engagement)&&
      (at>=p.windowStart||/提前|早到/.test(t))&&at<=p.dueAt+day)
    const target=match(eligible,t)
    if(target)close(target,'fulfilled')
    else if(eligible.length)unresolved.push(id)
   }
  }
 }
 applyDueClosures(now)
 return {all,unresolved}
}

// Recompute from surviving originals, including late annotations and optional lossless legacy seed. No timer writes.
export function agreements(records,now,annotations=[],seed=null){
 const revokedIds=new Set(Array.isArray(seed?.revokedIds)?seed.revokedIds:[])
 const events=(records||[]).filter(e=>e&&['owner','assistant'].includes(e.role)&&e.id&&
   typeof e.text==='string'&&Number.isSafeInteger(e.at)&&e.at<=now&&!e.revoked&&!e.excerptOnly&&
   !e.retracted&&(e.role==='owner'||e.delivered===true)).sort((a,b)=>a.at-b.at)

 // Pass 1: Determine what surviving events already reconstruct on their own (for exact deduplication).
 const pure=replayEvents(events,now,annotations,[])
 const initialSeed=[],deferredClosures=[]
 if(seed&&typeof seed==='object'){
  const seedSeen=[]
  for(const raw of Array.isArray(seed.settled)?seed.settled:[]){
   const item=normalizeSeedItem(raw,true)
   if(!item||isRevokedItem(item,revokedIds))continue
   if(seedSeen.some(x=>sameAgreementIdentity(x,item)))continue
   const matchedRebuilt=pure.all.find(x=>sameAgreementIdentity(x,item))
   if(matchedRebuilt){
    // Event stream already settled it -> deduplicate completely.
    // Event stream only has the creation message (still open) -> preserve legacy closure without losing the outcome.
    if(!matchedRebuilt.outcome)deferredClosures.push(item)
    seedSeen.push(item)
    continue
   }
   seedSeen.push(item);initialSeed.push(item)
  }
  for(const raw of Array.isArray(seed.open)?seed.open:[]){
   const item=normalizeSeedItem(raw,false)
   if(!item||isRevokedItem(item,revokedIds))continue
   if(seedSeen.some(x=>sameAgreementIdentity(x,item)))continue
   if(pure.all.some(x=>sameAgreementIdentity(x,item)))continue
   seedSeen.push(item);initialSeed.push(item)
  }
 }

 const {all,unresolved}=(initialSeed.length||deferredClosures.length)
  ? replayEvents(events,now,annotations,initialSeed,deferredClosures,revokedIds)
  : pure

 const open=all.filter(p=>!p.outcome).sort((a,b)=>a.dueAt-b.dueAt)
 const settled=all.filter(p=>p.outcome).sort((a,b)=>a.at-b.at)
 const legacyOffsets={
  fulfilled:Math.max(0,Number(seed?.fulfilledOffset||0)),
  broken:Math.max(0,Number(seed?.brokenOffset||0)),
 }
 return {open,settled,unresolved:[...new Set(unresolved)],items:all,legacyOffsets}
}
export function agreementView(book,now){
 return [...book.open.filter(p=>p.dueAt>=now-day).slice(0,5),...book.settled.slice(-3)].map(p=>({
  id:p.id,actor:p.actor,task:p.task,kind:p.kind,source:p.source,
  when:local(p.targetAt??p.windowStart),until:local(p.dueAt),
  status:p.outcome||(now>p.dueAt?'unverified':'pending'),timing:p.timing,offsetMinutes:p.offsetMinutes,
  evidence:p.sourceId,changed:p.changes.at(-1)?.id
 }))
}
