// Conservative receipt classification. Candidate topic never proves what was sent.
export function classifyContact(texts=[]){
 const rows=(Array.isArray(texts)?texts:[texts]).map(String).filter(Boolean)
 for(const row of rows){
  if(/视频|剧情|教程|插件|转发|她说|他说/.test(row)&&!/我现在想|我想要|我想抱你|来抱抱我|我想和你/.test(row))continue
  for(const part of row.split(/[，。！？\n]/)){
   if(/不想|不需要|不要|不是要/.test(part))continue
   if(/抱抱我|亲亲我|想要你|想亲近你|想和你亲热|想跟你亲热|想抱你|想亲你|被你抱/.test(part)||/(能不能|可不可以|要不要|想不想|愿不愿意|陪我|让我).{0,10}(抱|亲热|亲近|贴贴)/.test(part)||/(抱住|贴近|扑进|推倒).{0,8}(主人|你|他)/.test(part))return {topic:'invitation',evidence:part.slice(0,180)}
  }
 }
 return {topic:rows.some(r=>/视频|插件|早安|午安|晚上好|吃饭|你好|分享|天气|工作/.test(r))?'sharing':'uncertain',evidence:rows.join(' ').slice(0,180)}
}
// 忙碌、稍后、未来计划、未回复只作为理解对话的依据，不再生成暂停模式或等待锁。
// 只有明确要求停止主动联系、明确拒绝本次邀请，才保留程序性限制。
export function ownerReplyPolicy(text,at){
 const t=String(text||'').trim()
 if(!t)return {mode:'unknown'}
 if(/别再.{0,6}(发|找|打扰)|不要再.{0,6}(发|找|打扰)|别打扰/.test(t))return {mode:'stop',reason:'主人明确要求暂停主动联系'}
 if(/不要了|不想(?:亲近|亲热|做|抱|要)|不愿意|先不|不用了|不做了|不可以|^(?:今天|现在|我)?不想[了，。！!？?\s]*$/.test(t))return {mode:'declined',reason:'主人明确拒绝本次邀请'}
 const busyHint=/(?:我|现在|正在|有点|还在|比较|很).{0,3}忙|^忙|(?:我|在|要|去).{0,3}(?:上班|开会)|稍后|晚点|等我|下班|再说|点.{0,4}找我|小时后|分钟后|明天|今晚/.test(t.replace(/不忙|没在上班|没开会/g,''))
 return {mode:'answered',busyHint,reason:'主人已回话，接续当前对话；忙碌、稍后、未来计划或未回复只作理解依据，不暂停主动联系'}
}
// 历史兼容：等待回应不再构成准入门。真实发送冷却由 coordination.reason 按 contacts 的实际发送时间计算。
export function waitingBlock(){return ''}
