// Conservative text evidence. A mere new message never proves a cause or repair.
export function classifyOwnerResponse(text=''){
 const raw=String(text).trim(),t=raw.replace(/[“「『][\s\S]*?[”」』]/g,'').replace(/https?:\/\/\S+/g,'')
 if(!t||/[?？]/.test(t))return {kind:'neutral'}
 if(/不想哄|不哄|别烦|烦死|滚开|闭嘴|别来烦|不想抱|别抱|不爱你|讨厌你/.test(t))return {kind:'negative'}
 const explanation=/(?:我|刚才|刚刚|之前|一直|刚).{0,12}(?:在|去|忙|开会|上班|睡|没看到|没看见|没空|断网|加班|手机没电|打游戏)/.test(t)
 const comfort=/抱抱你|抱抱角色|抱抱|别难过|别委屈|别生气|不生气|对不起|抱歉|让你久等|一直在乎你|我在乎你|我很在乎|想你了|我爱你|认真安慰|认真哄|道歉并解释/.test(t)
 if(explanation)return {kind:'explanation',text:raw.slice(0,180)}
 if(comfort)return {kind:'comfort'}
 return {kind:'neutral'}
}
