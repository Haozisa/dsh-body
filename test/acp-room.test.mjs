import test from 'node:test';
import assert from 'node:assert/strict';
import {callRoomModel} from '../lib/public-room.js';
const invoke=(provider,text)=>callRoomModel({async prepareCall(config){
  if(provider==='antigravity-acp')assert.ok(!('maxTokens' in config));
  else assert.equal(config.maxTokens,500);
  return {config,async run(request){
    assert.equal(request.messages.length,1);
    return {text};
  }};
}},{provider,model:'m',maxOutputTokens:500},{date:'2026-12-16'},new AbortController().signal);
test('ACP uses exact model; other providers retain their limit',async()=>{
 for(const p of ['antigravity-acp','deepseek-account'])assert.equal((await invoke(p,'{}')).raw,'{}');
});
test('ACP errors do not become activity output',async()=>{
 await assert.rejects(invoke('antigravity-acp','Unable to produce the next assistant response because the supplied conversation JSON was truncated'),/INPUT_TRUNCATED/);
 await assert.rejects(invoke('antigravity-acp','x'.repeat(16001)),/OUTPUT_TOO_LARGE/);
});
