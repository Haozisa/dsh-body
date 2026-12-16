// Continuous-time personality integration. Values stay precise until display.
const H=3600000,clamp=(n,a,b)=>Math.min(b,Math.max(a,n)),num=(n,d=0)=>Number.isFinite(Number(n))?Number(n):d;
const finiteDate=x=>{const n=Date.parse(x||'');return Number.isFinite(n)?n:null;};
export function relaxTrait(current,target,hours){
 const cur=clamp(num(current),0,100),aim=clamp(num(target),0,100);
 if(hours<=0||cur===aim)return cur;
 const rising=aim>cur,k=rising?.28:.18,q=-Math.expm1(-k*hours);
 return clamp(cur+(aim-cur)*q-(rising?0:.35/k*q),rising?cur:aim,rising?aim:cur);
}
export function integratePersonality(state,pers,hours,now,targets,{impulse=false}={}){
 const h=Math.min(48,Math.max(0,num(hours))),from=now-h*H,initial={...pers.axes},weights={...pers.traitWeights};
 if(!h)return {axes:initial,traitWeights:weights,algorithmVersion:2};
 if(impulse){for(const [id,target]of Object.entries(targets({...state,personality:pers})))weights[id]=relaxTrait(weights[id],target,h);return {axes:initial,traitWeights:weights,algorithmVersion:2,lastImpulseAt:new Date(now).toISOString()};}
 const conflicts=(state.activityLog||[]).filter(a=>a?.activity==='conflict'&&a.status!=='undone').map(a=>finiteDate(a.at)).filter(t=>t!==null&&t<=now);
 const conflictStart=conflicts.length?Math.max(from,Math.max(...conflicts)+48*H):from;
 const rules=[['resentment',.08,0,conflictStart,[0,15,20,25,35,55]],['tsundere',.04,15,conflictStart,[15,20,22,24,26,28,30,32,45]]];
 const axesAt=t=>{const axes={...initial};for(const [key,rate,base,start]of rules)if(num(initial[key],base)>base)axes[key]=Math.max(base,num(initial[key],base)-rate*Math.max(0,t-start)/H);return axes;};
 const cuts=[now];for(const [key,rate,base,start,thresholds]of rules){if(start>from&&start<now)cuts.push(start);for(const value of thresholds){const at=start+(num(initial[key],base)-value)/rate*H;if(value>=base&&at>from&&at<now)cuts.push(at);}}
 cuts.sort((a,b)=>a-b);let cursor=from,index=0;
 while(cursor<now-.0001){while(cuts[index]<=cursor+.0001)index++;const end=Math.min(now,(Math.floor(cursor/60000)+1)*60000,cuts[index]??now);if(end<=cursor)break;const axes=axesAt((cursor+end)/2),aims=targets({...state,personality:{...pers,axes}});for(const [id,target]of Object.entries(aims))weights[id]=relaxTrait(weights[id],target,(end-cursor)/H);cursor=end;}
 return {axes:axesAt(now),traitWeights:weights,algorithmVersion:2,lastIntegratedAt:new Date(now).toISOString(),skippedOfflineHours:Math.max(0,num(hours)-h)};
}
