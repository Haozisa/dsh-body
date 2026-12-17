// Mounted only in the companion's own Agent preset. It cannot mask other agents.
export const inject=['tools'];
export function apply(ctx){
 // Older hosts expose schemas; newer registries expose tool definitions.
 // Preserve the host's receiver and propagate registry errors, never widen access.
 const tools=ctx.tools;
 const list=typeof tools.schemas==='function'?tools.schemas:tools.getAll;
 if(typeof list!=='function'||typeof tools.restrict!=='function'){
   throw Error('BODY_TOOL_REGISTRY_UNSUPPORTED: 该 DSH 未提供可用的工具列表或权限接口');
 }
 const names=list.call(tools).map(t=>t.name).filter(name=>name.startsWith('body_'));
 if(!names.length)throw Error('BODY_TOOLS_UNAVAILABLE: 当前工具列表中没有 Body 工具，请检查插件与会话预设');
 ctx.effect(()=>ctx.tools.restrict({allow:names}));
}
