import fs from 'node:fs';
import path from 'node:path';
import {createHash,randomUUID} from 'node:crypto';

const hash=x=>createHash('sha256').update(x).digest('hex').slice(0,20);
const iso=t=>new Date(t).toISOString();
const day=t=>new Date(t+8*3600000).toISOString().slice(0,10);
const clean=(value,max)=>{if(typeof value!=='string'||!value.trim()||value.length>max)throw Error('文字不能为空或超过长度限制');return value.trim()};
export const LOCAL_ACTIVITIES=Object.freeze({draw:'画画',game:'玩会儿游戏',eat:'吃点东西',rest:'休息',watch_video:'看看视频'});

// This is a local source ledger, not a second Body settlement ledger.
// User messages remain self reports; model prose never becomes owner feedback.
export function createLocalExperiences(home,character,settings){
 const file=path.join(home,'body-public',character,'experiences.json');
 const empty=()=>({version:1,character,records:[],requests:{}});
 function validate(value){
  if(!value||value.version!==1||value.character!==character||!Array.isArray(value.records)||value.records.length>5000||!value.requests||typeof value.requests!=='object'||Array.isArray(value.requests))throw Error('BODY_LOCAL_EXPERIENCES_INVALID');
  const ids=new Set();
  for(const r of value.records){if(!r||typeof r.id!=='string'||!/^host-(owner|assistant):[a-f0-9]{20}$|^local:[a-f0-9-]{36}$/.test(r.id)||ids.has(r.id)||!['owner','assistant'].includes(r.role)||typeof r.text!=='string'||r.text.length>12000||!Number.isFinite(Date.parse(r.at))||!['native-private','bridge-private','owner-note'].includes(r.source)||!Array.isArray(r.history))throw Error('BODY_LOCAL_EXPERIENCES_INVALID');ids.add(r.id)}
  return structuredClone(value);
 }
 function read(){return fs.existsSync(file)?validate(JSON.parse(fs.readFileSync(file,'utf8'))):empty()}
 function write(value){validate(value);if(Buffer.byteLength(JSON.stringify(value))>24*1024*1024)throw Error('轻量经历已达到8MB容量限制，请导出存档；原记录保留');fs.mkdirSync(path.dirname(file),{recursive:true});const tmp=file+'.tmp-'+randomUUID();try{fs.writeFileSync(tmp,JSON.stringify(value,null,2));fs.renameSync(tmp,file)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}}
 function enabled(){return settings.read().local.experiences}
 function roomFor(s){return s.records.length<settings.read().local.maxRecords}
 function capture(session,event,now=Date.now(),presets=['standard'],metadata={}){
  if(!enabled()||!presets.includes(session?.header?.agentPreset)||!session.id)return false;
  const message=event?.type==='user/message'?event.data:event?.type==='assistant/message'?event.data?.message:null;
  const role=event?.type==='user/message'&&message?.source?.kind==='user'?'owner':event?.type==='assistant/message'&&message?.source?.kind==='model'?'assistant':null;
  const at=typeof event?.time==='number'?event.time:Date.parse(event?.time);if(!role||typeof message?.id!=='string'||!Number.isFinite(at)||at>now)return false;
  const text=(Array.isArray(message.content)?message.content:[]).filter(b=>b.type==='text'&&typeof b.text==='string').map(b=>b.text).join('\n').trim();if(!text)return false;
  const s=read(),id='host-'+role+':'+hash(session.id+':'+message.id);if(s.records.some(r=>r.id===id)||!roomFor(s))return false;
  s.records.push({id,at:iso(at),role,text:text.slice(0,12000),excerptOnly:text.length>12000,source:metadata.bridge===true?'bridge-private':'native-private',sourceSessionId:session.id,originalMessageId:message.id,preset:session.header.agentPreset,scope:'owner',epistemic:role==='owner'?'owner-self-report':'model-expression',revoked:false,history:[]});if(Buffer.byteLength(JSON.stringify(s))>8*1024*1024)return false;write(s);return true;
 }
 function note({text,requestId},now=Date.now()){
  if(!enabled())throw Error('轻量经历已关闭');text=clean(text,4000);requestId=clean(requestId,120);const s=read();
  if(s.requests[requestId]){if(s.requests[requestId].text!==text)throw Error('请求编号已用于其他内容');return {id:s.requests[requestId].id,duplicate:true}}
  if(!roomFor(s))throw Error('轻量经历已达容量上限，请导出存档后调整容量；原记录没有被覆盖');
  const id='local:'+randomUUID();s.records.push({id,at:iso(now),role:'owner',text,source:'owner-note',scope:'owner',epistemic:'owner-self-report',revoked:false,history:[]});s.requests[requestId]={id,text};if(Buffer.byteLength(JSON.stringify(s))>8*1024*1024)throw Error('轻量经历已满，请先导出存档；旧记录保留');write(s);return {id,duplicate:false};
 }
 function retract({id,reason},now=Date.now()){
  reason=clean(reason,600);const s=read(),r=s.records.find(r=>r.id===id);if(!r)throw Error('找不到这条经历');if(r.revoked)return {id,duplicate:true};
  r.revoked=true;r.history.push({action:'retract',at:iso(now),reason});write(s);return {id,duplicate:false};
 }
 function list({query='',limit=40,includeRevoked=false}={}){const s=read(),q=String(query).trim().toLocaleLowerCase();return s.records.filter(r=>(includeRevoked||!r.revoked)&&(!q||[r.text,r.sourceSessionId,r.at].join(' ').toLocaleLowerCase().includes(q))).slice(-Math.max(1,Math.min(100,Number(limit)||40))).reverse()}
 function evidence(now=Date.now(),sourceIds=[]){if(!enabled())return[];const active=read().records.filter(r=>!r.revoked&&Date.parse(r.at)<=now),selected=new Set(sourceIds.slice(0,24));return active.filter((r,index)=>index>=active.length-100||selected.has(r.id)).map(r=>({...r,kind:r.source==='native-private'?'host-message':'local-experience',text:r.text.slice(0,1200)}))}
 function reconcile(state){const records=new Map(read().records.map(r=>[r.id,r]));if(state.growthReflection?.nativeMessages)state.growthReflection.nativeMessages=enabled()?state.growthReflection.nativeMessages.filter(e=>!records.get(e.id)?.revoked):[];if(!state.selfGrowth?.evidence)return state;for(const e of Object.values(state.selfGrowth.evidence)){if(records.has(e.id)||e.kind==='local-experience'||e.source==='native-private'){const r=records.get(e.id);if(!r||r.revoked)e.revoked=true}}return state}
 function status(){const s=read();return {enabled:enabled(),count:s.records.length,active:s.records.filter(r=>!r.revoked).length,capacity:settings.read().local.maxRecords,full:!roomFor(s)||Buffer.byteLength(JSON.stringify(s))>=8*1024*1024-16000}}
 return {file,read,write,validate,capture,note,retract,list,evidence,reconcile,status,source:id=>read().records.find(r=>r.id===id),filterEvidence:entries=>{const revoked=new Set(read().records.filter(r=>r.revoked).map(r=>r.id));return entries.filter(e=>!revoked.has(e.id)&&(enabled()||!['host-message','local-experience'].includes(e.kind)&&!['native-private','bridge-private','owner-note'].includes(e.source)))}};
}

export function lifeState(state){return structuredClone(state.publicLife||{version:1,plans:[],records:[],requests:{}})}
export function lifeView(state,now=Date.now()){
 const life=lifeState(state);return {...life,sleeping:Boolean(state.rest?.sleeping),today:day(now),todayCount:life.records.filter(r=>day(Date.parse(r.at))===day(now)&&r.kind==='activity').length,plans:life.plans.map(p=>({...p,status:p.status==='planned'&&Date.parse(p.dueAt)<now?'expired':p.status})),activities:LOCAL_ACTIVITIES};
}
// Plans never settle themselves, even when overdue or after a restart.
export function changeLife(state,input,{now=Date.now(),dailyLimit=12,actor='owner-panel',recordActivity,stopAllRemote}={}){
 const next=structuredClone(state),life=lifeState(next),requestId=clean(input.requestId,120),fingerprint=hash(JSON.stringify(input));next.publicLife=life;
 if(life.requests[requestId]){if(life.requests[requestId]!==fingerprint)throw Error('请求编号已用于其他操作');return {state:next,duplicate:true}}
 if(life.records.some(r=>Date.parse(r.at)>now))throw Error('系统时间早于已有生活记录，暂缓结算');
 const add=(kind,text,extra={})=>life.records.push({id:'life:'+randomUUID(),kind,at:iso(now),text,source:actor,...extra});
 if(input.action==='plan'){
  if(!Object.hasOwn(LOCAL_ACTIVITIES,input.activity))throw Error('未知生活活动');const at=Date.parse(input.dueAt);if(!Number.isFinite(at)||at<=now||at>now+7*86400000)throw Error('计划时间须在未来七天以内');
  if(life.plans.filter(p=>p.status==='planned'&&Date.parse(p.dueAt)>=now).length>=20)throw Error('最多保留20个待办计划');
  life.plans.push({id:'plan:'+randomUUID(),activity:input.activity,dueAt:iso(at),status:'planned',createdAt:iso(now)});
 }else if(input.action==='cancel'){
  const plan=life.plans.find(p=>p.id===input.id);if(!plan)throw Error('计划不存在');if(plan.status!=='planned')throw Error('计划已经处理');plan.status='cancelled';plan.finishedAt=iso(now);
 }else if(input.action==='activity'||input.action==='complete'){
  const plan=input.action==='complete'?life.plans.find(p=>p.id===input.id):null;
  if(input.action==='complete'&&(!plan||plan.status!=='planned'||Date.parse(plan.dueAt)<now))throw Error('计划已过期或已经处理，请重新安排');
  const activity=plan?.activity||input.activity;if(!Object.hasOwn(LOCAL_ACTIVITIES,activity))throw Error('未知生活活动');if(next.rest?.sleeping)throw Error('大肥鱼正在休息，请先唤醒');
  if(life.records.filter(r=>r.kind==='activity'&&day(Date.parse(r.at))===day(now)).length>=dailyLimit)throw Error('今日手动生活活动已达到设置上限');
  if(life.records.length>=2000)throw Error('生活记录已达容量上限，请先导出存档');
  const activityOrigin=actor==='room-model'?'角色在生活角落选择虚构活动：':actor==='model-choice'?'角色在当前私人对话中选择虚构活动：':'主人在简化生活面板确认虚构活动：';
  const evidence=activityOrigin+LOCAL_ACTIVITIES[activity]+'（'+requestId+'）';
  const result=recordActivity(next,{eventId:'local-life:'+requestId,activity,evidence,source:'simple-life',solo:true},now);
  if(result.duplicate)throw Error('该活动已结算，请刷新状态');
  Object.assign(next,result.state);next.publicLife=life;add('activity',LOCAL_ACTIVITIES[activity],{activity,bodyEventId:'local-life:'+requestId,fictional:true});if(plan){plan.status='completed';plan.finishedAt=iso(now)}
 }else if(input.action==='sleep'||input.action==='wake'){
  const sleeping=input.action==='sleep';if(next.rest?.sleeping!==sleeping){if(!sleeping&&next.rest?.since)next.sleepIntervals=[...(next.sleepIntervals||[]),{from:next.rest.since,until:iso(now)}].slice(-256);next.rest={sleeping,since:iso(now),reason:'simple-life'};if(sleeping)Object.assign(next,stopAllRemote(next,now,{reason:'sleep'}).state);next.publicLife=life;add('rest',sleeping?'主人让大肥鱼休息':'主人唤醒大肥鱼')}
 }else if(input.action==='review'){
  const date=day(now);if(!life.records.some(r=>r.kind==='review'&&r.date===date)){const done=life.records.filter(r=>r.kind==='activity'&&day(Date.parse(r.at))===date);add('review',done.length?'今天已记录的虚构生活活动：'+done.map(r=>r.text).join('、')+'。':'今天还没有已确认的生活活动。',{date,sourceIds:done.map(r=>r.id),generatedBy:'local-summary'})}
 }else throw Error('未知生活操作');
 if(life.records.length>2000||life.plans.length>2000||Object.keys(life.requests).length>=5000)throw Error('生活记录已达容量上限，请先导出存档');
 life.requests[requestId]=fingerprint;return {state:next,duplicate:false};
}
