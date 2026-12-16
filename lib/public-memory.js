import fs from 'node:fs';
import path from 'node:path';
import {appendBodyMemory} from './qq.js';

// Body owns settlement. The connected core imports the durable source record;
// an inbox write alone is never treated as a completed memory delivery.
export async function deliverPublicBodyMemory({core,character,payload}){
 if(core?.mode!=='full'||core.roleId!==character||!core.client)throw Error('BODY_MEMORY_ROLE_MISMATCH');
 const source=core.client.options?.source;
 if(typeof source!=='string'||!path.isAbsolute(source)||!fs.existsSync(source))throw Error('BODY_MEMORY_SOURCE_UNCONFIGURED');
 const inboxHome=fs.existsSync(path.join(source,'home','surfcore'))?path.join(source,'home'):source;
 const eventId=String(payload.eventId||'');if(!eventId)throw Error('BODY_MEMORY_EVENT_ID_REQUIRED');
 await appendBodyMemory({...payload,character,inboxHome,detail:String(payload.detail||'')+'\nBody事件编号：'+eventId});
 await core.client.call('import',{},60000);
 const result=await core.client.call('find',{principal:{roleId:character,scopes:['owner']},query:{query:eventId,limit:50}},10000);
 const record=result.results?.find(row=>String(row.originalId)===eventId&&row.sourceKey?.includes('/memory/memory-inbox.jsonl'));
 if(!record?.ref)throw Error('BODY_MEMORY_DELIVERY_UNCONFIRMED');
 return {ref:record.ref,eventId,at:new Date().toISOString()};
}
