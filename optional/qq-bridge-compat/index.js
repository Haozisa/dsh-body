import fs from 'node:fs';import path from 'node:path';import {createHash} from 'node:crypto';
import {createFullCompatibility,attachBodyTools} from './full.js';
export const inject=['bodyCompanion','tools','agents'];
// Optional read-only adapter. No QQ socket, sender, model loop, or credentials.
export function createQQHistoryAdapter({character,bridgeRoot,ownerQQ,startAt=Date.now()}){
 if(!path.isAbsolute(bridgeRoot||'')||!/^\d{5,12}$/.test(String(ownerQQ)))throw Error('QQ_COMPAT_EXPLICIT_ROOT_AND_OWNER_REQUIRED');
 const root=fs.realpathSync(bridgeRoot),owner=String(ownerQQ),id='qq-bridge:'+createHash('sha256').update(root+'|'+owner).digest('hex').slice(0,20);
 function read(){const config=JSON.parse(fs.readFileSync(path.join(root,'config.json'),'utf8')),configured=String(config.ownerQQ||config.qq?.ownerQQ||'').replace(/^private:/,'');if(configured!==owner)throw Error('QQ_COMPAT_OWNER_MISMATCH');const social=JSON.parse(fs.readFileSync(path.join(root,'state/social-v2.json'),'utf8'));return social.conversations?.['private:'+owner]?.recentMessages||[]}
 function snapshot(){return read().flatMap(m=>{const at=Number(m.time||m.at),messageId=m.messageId??m.id,text=String(m.plain||m.text||'').trim();return messageId!=null&&Number.isFinite(at)&&at>=startAt&&at<=Date.now()&&text?[{id:String(messageId),at,role:m.isSelf?'assistant':'owner',text:text.slice(0,12000),channel:'private'}]:[]}).slice(-100)}
 function status(){try{read();return {installed:true,available:true,provider:'qq-bridge-compatible-history',character,capabilities:['private-history'],reason:'主人私聊历史可读；回复、人设/工具接入与主动发送仍需单独适配核验'}}catch(error){return {installed:true,available:false,provider:'qq-bridge-compatible-history',character,capabilities:[],reason:String(error.message).slice(0,180)}}}
 return {version:1,id,character,capabilities:['private-history'],snapshot,status};
}
export function apply(ctx,config={}){
 const body=ctx.bodyCompanion,marker=path.join(body.bodyDir,'qq-compat-start.json');
 if(!fs.existsSync(marker)){fs.mkdirSync(body.bodyDir,{recursive:true});fs.writeFileSync(marker,JSON.stringify({version:1,character:body.character,at:Date.now()}))}
 const start=JSON.parse(fs.readFileSync(marker,'utf8'));if(start.character!==body.character)throw Error('QQ_COMPAT_ROLE_MISMATCH');
 const history=createQQHistoryAdapter({character:body.character,bridgeRoot:config.bridgeRoot,ownerQQ:config.ownerQQ,startAt:start.at});
 if(config.integration!==undefined&&!['history','full'].includes(config.integration))throw Error('QQ_COMPAT_INTEGRATION_INVALID');
 const adapter=config.integration==='full'?createFullCompatibility({history,bridgeRoot:config.bridgeRoot,ownerQQ:config.ownerQQ,body}):history;ctx.provide('bodyChatAdapter',adapter);
 if(config.integration==='full'){const mounted=new Map(),attach=agent=>{if(!mounted.has(agent.id)&&adapter.candidate(agent))mounted.set(agent.id,attachBodyTools({agent,body,adapter}))};const off=ctx.on('agent/created',({agent})=>{attach(agent)});for(const agent of ctx.agents.list())attach(agent);ctx.effect(()=>()=>{off?.();adapter.close();for(const dispose of mounted.values())dispose();mounted.clear()})}
}
