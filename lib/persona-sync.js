import fs from 'node:fs'
import path from 'node:path'
import {randomUUID} from 'node:crypto'
const removeBlock=(text,name)=>text.replace(new RegExp('\\n?<!-- '+name+'_START -->[\\s\\S]*?<!-- '+name+'_END -->\\n?','g'),'').trimEnd()
const clean=text=>String(text||'').replace(/<!--[\s\S]*?-->/g,'').replace(/[\r\n\x00-\x1f]/g,' ').trim().slice(0,500)
export function syncEvolutionCard({home,charDir,character,state,now,archetypes,growthOnly=false}){
 const root=path.join(home,'surfcore','characters',character),files=['persona.md','persona.full.md'].map(n=>path.join(root,n))
 if(!fs.existsSync(files[0]))return {synced:false,reason:'persona_missing'}
 const before=[],written=[]
 try{
  const pers=state.personality||{},arch=pers.archetype||'natural_sweet'
  const text=String(pers.customOverlay||archetypes[arch]?.prompt||'').replace(/<!-- XI_(?:EVOLUTION|GROWTH)_(?:START|END) -->/g,'').slice(0,3000)
  const reset=arch==='natural_sweet'&&(!pers.customOverlay||pers.customOverlay===archetypes.natural_sweet.prompt)
  const evolution=reset?'':`\n<!-- XI_EVOLUTION_START -->\n### 当前性格演化：${clean(pers.archetypeLabel||arch)}\n以下替代初始卡中与当前性格冲突的描述，初始描述仅作为成长起点；身份、主人识别、保密与工具权限不随性格演化改变。\n${text}\n<!-- XI_EVOLUTION_END -->\n`
  const sediments=(state.personaSediments||[]).filter(x=>x.evidenceStatus!=='source-retracted'&&x.id&&x.text&&Number(x.stabilityCount)>=4&&Number.isFinite(Date.parse(x.formedAt))).slice(0,12)
  const growth=sediments.length?`\n<!-- XI_GROWTH_START -->\n### 长期互动沉淀\n以下是有记录支持的稳定相处倾向，可以与其他性格共存；不改变身份、权限，也不代表当前正在发生的事件。\n${sediments.map(x=>'- '+clean(x.text)).join('\n')}\n<!-- XI_GROWTH_END -->\n`:''
  for(const file of files){
   if(!fs.existsSync(file))continue
   const content=fs.readFileSync(file,'utf8')
   if(growthOnly&&!growth&&!content.includes('<!-- XI_GROWTH_START -->'))continue
   let next=removeBlock(content,'XI_GROWTH')
   if(!growthOnly)next=removeBlock(next,'XI_EVOLUTION')+'\n'+evolution
   next=next.trimEnd()+'\n'+growth
   if(next!==content)before.push({file,content,next})
  }
  if(!before.length)return {synced:true,unchanged:true}
  const snapshots=path.join(charDir,'persona-snapshots'),id=now+'-'+randomUUID()
  fs.mkdirSync(snapshots,{recursive:true})
  for(const {file,content} of before){
   fs.writeFileSync(path.join(snapshots,'before-'+id+'-'+path.basename(file)),content)
   const initial=path.join(snapshots,'initial-'+path.basename(file));if(!fs.existsSync(initial))fs.writeFileSync(initial,content)
  }
  for(const {file,next} of before){
   const tmp=file+'.tmp-'+id
   try{fs.writeFileSync(tmp,next);fs.renameSync(tmp,file);written.push(file)}finally{if(fs.existsSync(tmp))fs.unlinkSync(tmp)}
  }
  return {synced:true,rollback(){for(const b of before)fs.writeFileSync(b.file,b.content)}}
 }catch(error){
  for(const b of before)if(written.includes(b.file))fs.writeFileSync(b.file,b.content)
  return {synced:false,reason:String(error.message||error)}
 }
}
