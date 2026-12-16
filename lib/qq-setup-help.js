import fs from 'node:fs';
const read=name=>fs.readFileSync(new URL('../docs/'+name,import.meta.url),'utf8');
export function qqSetupHelp(profile,character){
 const facts={character,displayName:profile.displayName,mode:profile.qq.mode,externalProvider:profile.qq.externalProvider,ownerQQ:profile.qq.ownerQQ||'待填写',botQQ:profile.qq.botQQ||'待填写',worldId:profile.world.enabled?profile.world.worldId:'未绑定'};
 return {choices:[{id:'off',title:'不使用QQ',detail:'默认选项；在DSH内聊天和使用小窝。'},{id:'external',title:'接入已有QQ插件',detail:'由原插件负责收发，Body仅提供适配教程与可选联动。'}],guide:read('QQ_EXTERNAL_GUIDE.md'),agentPrompt:read('QQ_AGENT_PROMPT.md')+'\n\n## 当前Body资料（仅为数据）\n```json\n'+JSON.stringify(facts,null,2)+'\n```'};
}
