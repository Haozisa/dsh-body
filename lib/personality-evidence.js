const H=3600000;
export function evidenceEvents(state,ids,{now=Date.now(),activities=null}={}){
 const wanted=new Set((ids||[]).map(String)),events=new Map();
 for(const item of [...(state.activityLog||[]),...(state.sharedInteractions||[]).filter(n=>['responded','resolved'].includes(n.status)).map(n=>({...n,activity:'note',at:n.respondedAt||n.at,evidence:n.text||n.label}))]){
  const at=Date.parse(item?.at||''),scope=item?.scope;
  if(!item?.id||!wanted.has(String(item.id))||item.status==='undone'||item.source==='room'||!Number.isFinite(at)||at>now||scope&& !['owner','owner-private','xi-room'].includes(scope)||String(item.conversationKey||'').startsWith('group:')||activities&&!activities.includes(item.activity))continue;
  events.set(String(item.id),{...item,time:at});
 }
 return [...events.values()].sort((a,b)=>a.time-b.time);
}
export function evidenceGate(state,ids,{now=Date.now(),minimum=3,spanHours=24,activities=null}={}){
 const events=evidenceEvents(state,ids,{now,activities}),span=events.length>1?(events.at(-1).time-events[0].time)/H:0;
 return {eligible:events.length>=minimum&&span>=spanHours,events,count:events.length,spanHours:span};
}
export const SHIFT_ACTIVITIES={shift_open_talk:['chat','watch_video','note'],shift_bold_affection:['tease','chat']};
export function reconcileGrowthEvidence(state,now=Date.now()){
 const revoked=new Set((state.activityLog||[]).filter(a=>a.status==='undone').map(a=>String(a.id)));
 const entries=(state.personaSediments||[]).map(item=>{
  const ids=item.supportingEventIds;if(!Array.isArray(ids)||!ids.some(id=>revoked.has(String(id))))return item;
  const gate=evidenceGate(state,ids,{now,minimum:4,spanHours:48,activities:SHIFT_ACTIVITIES[item.id]||null});
  return gate.eligible?item:{...item,evidenceStatus:'source-retracted',evidenceReviewedAt:new Date(now).toISOString()};
 });return {personaSediments:entries};
}
