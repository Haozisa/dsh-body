import {createWorldAdapter} from './adapter.js';
export const inject=['bodyCompanion','agents'];
export function apply(ctx){
 const adapter=createWorldAdapter({body:ctx.bodyCompanion,service:name=>{try{return ctx.get(name)}catch{return null}}});
 const mounted=new Map(),attach=agent=>{if(adapter.candidate(agent)&&!mounted.has(agent.id))mounted.set(agent.id,adapter.attach(agent))};
 adapter.refresh=()=>{for(const agent of ctx.agents.list())attach(agent)};ctx.provide('bodyWorldAdapter',adapter);adapter.refresh();
 const created=ctx.on('agent/created',({agent})=>attach(agent)),events=ctx.on('session/event',(session,event)=>{try{adapter.capture(session,event)}catch(error){adapter.report(error)}});
 ctx.effect(()=>()=>{created?.();events?.();adapter.close();for(const dispose of mounted.values())dispose();mounted.clear()});
}
