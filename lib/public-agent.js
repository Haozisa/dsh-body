// Mounted only in the companion's own Agent preset. It cannot mask other agents.
export const inject=['tools'];
export function apply(ctx){
 const names=ctx.tools.schemas().map(t=>t.name).filter(name=>name.startsWith('body_'));
 ctx.effect(()=>ctx.tools.restrict({allow:names}));
}
