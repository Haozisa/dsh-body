import {revokedBodyEvidenceIds} from './body-evidence.js';
export function memorySnapshot({body,brain,room={},sessions=[],now=Date.now()}){
 const checks=brain.sourceChecks(),validity=ids=>{const invalid=(ids||[]).map(id=>checks.check(id)).find(c=>!c.valid);return invalid||{valid:true,reason:null}},derive=(r,category,ids=r.sourceIds||[])=>{const check=validity(ids);return {...r,category,sourceIds:ids,revoked:Boolean(r.revoked)||!check.valid,sourceStatus:check.reason||'valid'}};
 const rows=[...checks.rows.values()].filter(r=>!r.historical&&!['host-message','local-experience','external-memory','dsh-world-diary'].includes(r.kind)).map(r=>derive(r,r.kind==='body-room'||r.kind==='body-life'?'room':'body'));
 for(const id of revokedBodyEvidenceIds(body,{sessions}))rows.push({id,category:'body',at:new Date(now).toISOString(),text:'原身体事件已撤销，不得继续作为事实。',revoked:true,sourceIds:[]});
 for(const r of room.interactions||[])rows.push(derive({id:'room-interaction:'+r.id,at:r.at,text:r.text,subjective:r.action==='note'},'room',[r.ownerSourceId].filter(Boolean)));
 const status=brain.status(),adopted=new Set(status.adoptedEntries);
 for(const entry of body.selfGrowth?.entries||[]){const refs=[...new Set([...(entry.sourceIds||[]),...(entry.trials||[]).flatMap(t=>[...(t.attemptIds||[]),...(t.responseIds||[])])])],check=validity(refs),revoked=entry.stage==='withdrawn'||!check.valid;rows.push(derive({id:'growth:'+entry.id,at:entry.updatedAt||entry.createdAt,text:JSON.stringify({entry,adopted:!revoked&&adopted.has(entry.id),sourceStatus:check.reason||'valid'}),subjective:true,revoked},'growth',refs))}
 const core=body.selfGrowth?.corePersona?.active;
 rows.push(derive({id:'growth:core',at:core?.at||new Date(now).toISOString(),text:core?JSON.stringify({core,adopted:status.coreApplied}):'当前没有采用新的核心人设',subjective:true,revoked:!core},'growth',core?.sourceIds||[]));
 return rows;
}
