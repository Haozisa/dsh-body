import test from 'node:test';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';import {defaultState} from '../lib/store.js';import {advance} from '../lib/engine.js';import {bodyRules,bodyRuntimeContext,BODY_POLICY} from '../lib/body-context.js';
const now=Date.parse('2026-11-23T14:00:00+08:00');const context=preset=>({agent:{id:'fixture',session:{header:{agentPreset:preset}}}});const hash=x=>createHash('sha256').update(x).digest('hex');
test('身体数值变化不改变system规则，动态数据仅进入尾部上下文',()=>{let s=defaultState(now);const c=context('qq-chat-v2-owner');const rules=bodyRules(c),hashes=[];const dynamic=[];for(const minute of [0,1,5,30]){const t=now+minute*60000;s=advance(s,Date.parse(s.updatedAt),t);hashes.push(hash(bodyRules(c)));dynamic.push(hash(bodyRuntimeContext(c,{readState:()=>s,now:t})))}assert.equal(new Set(hashes).size,1);assert.equal(rules,BODY_POLICY);assert.ok(new Set(dynamic).size>1);assert.equal(rules.includes('22/100'),false)});
test('普通工作/群聊/B站及诊断上下文不读取私密身体数据',()=>{let reads=0;const readState=()=>{reads++;throw Error('must not read')};for(const c of [undefined,{},context('standard'),context('qq-chat-v2'),context('bili-xi'),{agent:{id:'xi-room',session:{header:{agentPreset:'standard'}}}}]){assert.equal(bodyRules(c),'');assert.equal(bodyRuntimeContext(c,{readState,now}),'')}assert.equal(reads,0)});
test('主人私聊和房间读取当前状态，休眠变化不影响系统文本',()=>{for(const preset of ['qq-chat-v2-owner','xi-room']){const c=context(preset),s=defaultState(now);const rules=bodyRules(c);assert.ok(bodyRuntimeContext(c,{readState:()=>s,now}).includes('当前运行时快照'));s.rest.sleeping=true;assert.match(bodyRuntimeContext(c,{readState:()=>s,now}),/当前休眠/);assert.equal(bodyRules(c),rules)}});
test('构造提示只读状态，不重复搬入活动叙事',()=>{const s=defaultState(now);s.recentActivityChanges=[{at:new Date(now).toISOString(),summary:'UNIQUE_OLD_ACTIVITY'}];const before=JSON.stringify(s);const text=bodyRuntimeContext(context('qq-chat-v2-owner'),{readState:()=>s,now});assert.equal(text.includes('UNIQUE_OLD_ACTIVITY'),false);assert.equal(JSON.stringify(s),before)});

test('只信任实际Session.header，不从meta、标题或scope推断主人身份',()=>{
 let reads=0;const readState=()=>{reads++;throw Error('must not read')};
 for(const context of [
  {agent:{session:{meta:{agentPreset:'qq-chat-v2-owner'}}}},
  {agent:{session:{header:{agentPreset:'standard'},meta:{agentPreset:'qq-chat-v2-owner'}}}},
  {scope:{agentPreset:'qq-chat-v2-owner'}},
  {agent:{session:{header:{agentPreset:42}}}}
 ]){assert.equal(bodyRules(context),'');assert.equal(bodyRuntimeContext(context,{readState,now}),'')}
 assert.equal(reads,0);
});
