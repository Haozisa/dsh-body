// Model-facing projections only. Never writes, edits or deletes source records.
const encoder=new TextEncoder();
export const contextBytes=value=>encoder.encode(typeof value==='string'?value:JSON.stringify(value)).length;
export const CONTEXT_LIMITS=Object.freeze({roomRequestBytes:48000,roomSourcesBytes:14000,chatMemoryBytes:8000,privateWakeBytes:24000,diaryRequestBytes:40000});
export function clipContextText(value,maxBytes){
 const text=String(value??'');if(contextBytes(text)<=maxBytes)return text;
 const suffix='…〔摘录；原文保留，可按来源查询〕';if(maxBytes<contextBytes(suffix))return '';
 let lo=0,hi=text.length;const budget=maxBytes-contextBytes(suffix);
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(contextBytes(text.slice(0,mid))<=budget)lo=mid;else hi=mid-1}
 if(lo&&/[\uD800-\uDBFF]/.test(text[lo-1]))lo--;
 return text.slice(0,lo)+suffix;
}
function terms(query){
 const result=new Set(String(query||'').toLowerCase().match(/[a-z0-9_]{2,}|[\p{Script=Han}]{2,}/gu)||[]);
 for(const word of [...result])if(/[\p{Script=Han}]/u.test(word))for(let i=0;i<word.length-1;i++)result.add(word.slice(i,i+2));
 return [...result].slice(0,120);
}
function excerpt(value,maxBytes,keywords){
 const text=String(value||'');if(contextBytes(text)<=maxBytes)return text;
 const lower=text.toLowerCase(),hits=keywords.map(k=>lower.indexOf(k)).filter(i=>i>=0),at=hits.length?Math.min(...hits):0;
 return clipContextText((at>100?'…'+text.slice(Math.max(0,at-80)):text),maxBytes);
}
export function selectContextRecords(records,{query='',now=Date.now(),anchors=[],maxBytes=14000,maxItems=20,maxTextBytes=1200}={}){
 const keywords=terms(query),wanted=new Set(anchors),unique=new Map();
 for(const r of records||[])if(r&&typeof r.id==='string'&&r.id.length<=512&&!r.revoked&&!r.retracted&&typeof r.text==='string'&&r.text.trim()){
  const at=typeof r.at==='number'?r.at:Date.parse(r.at);if(Number.isFinite(at)&&at>now)continue;unique.set(r.id,r);
 }
 const ranked=[...unique.values()].map((r,index)=>{
  const at=typeof r.at==='number'?r.at:Date.parse(r.at),age=now-at,body=(r.text+' '+(r.kind||'')).toLowerCase();
  const relevance=Math.min(72,keywords.reduce((score,k)=>score+(body.includes(k)?k.length>2?36:6:0),0));
  const score=(wanted.has(r.id)||r.memoryAnchor===true?100:0)+(r.contextRole==='new-material'?35:0)+relevance+(Number.isFinite(age)&&age>=0?(age<2*3600000?24:age<86400000?14:age<7*86400000?4:0):0)+(r.ownerPresence===true?12:0);
  return {r,index,score,at:Number.isFinite(at)?at:0};
 }).sort((a,b)=>b.score-a.score||b.at-a.at||a.index-b.index);
 const selected=[];
 for(const {r}of ranked){
  if(selected.length>=maxItems)break;
  const row={id:r.id};if(wanted.has(r.id)||r.memoryAnchor===true)row.memoryAnchor=true;for(const key of ['ref','at','role','kind','subjective','fictional','ownerPresence','contextRole','originalTime','materialVersion','originId','ownerMessage'])if(r[key]!==undefined)row[key]=typeof r[key]==='string'?clipContextText(r[key],key==='at'||key==='originalTime'||key==='materialVersion'?160:512):r[key];
  if(Array.isArray(r.sourceIds))row.sourceIds=r.sourceIds.filter(s=>typeof s==='string'&&s.length<=512).slice(0,12);
  row.text=excerpt(r.text,maxTextBytes,keywords);if(row.text!==r.text)row.excerpt=true;
  if(contextBytes([...selected,row])>maxBytes)continue;selected.push(row);
 }
 return selected;
}
function compactSchema(value){
 if(Array.isArray(value))return value.map(compactSchema);
 if(!value||typeof value!=='object')return value;
 return Object.fromEntries(Object.entries(value).filter(([key])=>!['description','title','examples','default'].includes(key)).map(([key,v])=>[key,compactSchema(v)]));
}
export function fitRoomContext(input,{maxBytes=CONTEXT_LIMITS.roomRequestBytes-5000}={}){
 const context=structuredClone(input);
 // Preserve the room's existing 4,000-character persona projection (up to
 // 12KB in UTF-8). Defer optional growth before cutting this identity budget.
 context.persona=clipContextText(context.persona,12000);
 context.identity=Object.fromEntries(Object.entries(context.identity||{}).slice(0,4).map(([k,v])=>[k,clipContextText(v,240)]));
 if(context.body)context.body={sleeping:!!context.body.sleeping,vitals:Object.fromEntries(Object.entries(context.body.vitals||{}).filter(([key,value])=>['energy','fatigue','comfort','hunger'].includes(key)&&Number.isFinite(value)))};
 if(context.mood)context.mood={text:clipContextText(context.mood.text,800),at:context.mood.at,subjective:true};
 if(context.growth){
  if(context.growth.parameters)context.growth.parameters=compactSchema(context.growth.parameters);
  if(contextBytes(context.growth)>12000)context.growth={eligibility:{allowed:false,reason:'本轮成长资料超出预算；保留原记录，留待专门反思'},deferredByBudget:true};
 }
 if(context.personalityRoomEvents&&contextBytes(context.personalityRoomEvents)>4000)delete context.personalityRoomEvents;
 context.contextBudget={version:1,sourceCount:context.sources?.length||0,note:'仅提供与当前任务相关的摘录；未提供不代表不存在。原记忆和日记保留；普通聊天可用来源查询工具补读。'};
 if(contextBytes(context)>maxBytes&&context.growth)context.growth={eligibility:{allowed:false,reason:'请求资料预算不足，本轮只处理生活或日记'},deferredByBudget:true};
 if(contextBytes(context)>maxBytes&&context.agreements?.review?.length)context.agreements={...context.agreements,review:[]};
 if(contextBytes(context)>maxBytes&&context.agreements)delete context.agreements;
 if(contextBytes(context)>maxBytes){const e=Error('BODY_CONTEXT_LIMIT_EXCEEDED');e.code='BODY_CONTEXT_LIMIT_EXCEEDED';throw e}
 return context;
}
export function assertRequestBudget(request,maxBytes=CONTEXT_LIMITS.roomRequestBytes){
 // Exact UTF-8 JSON of the content under our control, not a tokenizer estimate.
 const bytes=contextBytes({system:request.system||'',messages:request.messages||[],...request.tools?{tools:request.tools}:{}});
 if(bytes>maxBytes){const error=Error('BODY_REQUEST_LIMIT_EXCEEDED');error.code='BODY_REQUEST_LIMIT_EXCEEDED';error.bytes=bytes;error.limit=maxBytes;throw error}
 return {bytes,limit:maxBytes};
}
