import fs from 'node:fs'
import path from 'node:path'
import {createHash, randomUUID} from 'node:crypto'

export const DOOR_LABELS = Object.freeze({knock:'主人轻轻敲了敲房门探头看了一眼',drink:'主人在桌上放了一杯温热的可可/花茶',note:'主人在桌角留了一张手写小纸条',blanket:'主人悄悄替她掖好了被角'})
export function readJobs(dir) {
  if (!fs.existsSync(dir)) return []
  return fs.readdirSync(dir).filter(n=>n.endsWith('.json')).sort().map(name=>{
    const file=path.join(dir,name)
    try { return {file,job:JSON.parse(fs.readFileSync(file,'utf8'))} }
    catch(error) { return {file,error:String(error.message)} }
  })
}
export function publishJob(dir, payload) {
  fs.mkdirSync(dir,{recursive:true})
  const id=String(payload.id||randomUUID()),job={...payload,id}
  const file=path.join(dir,createHash('sha256').update(id).digest('hex')+'.json')
  if(fs.existsSync(file)) {
    const old=JSON.parse(fs.readFileSync(file,'utf8'))
    for(const key of ['action','text','activity','evidence']) if((old[key]||'')!==(job[key]||'')) throw Error('ROOM_ID_CONFLICT：相同事件ID的内容不同')
    return {job:old,file,duplicate:true}
  }
  const tmp=file+'.tmp-'+randomUUID()
  try { fs.writeFileSync(tmp,JSON.stringify(job)+'\n','utf8');fs.renameSync(tmp,file) }
  finally { try{fs.unlinkSync(tmp)}catch{} }
  return {job,file,duplicate:false}
}
export function roomDoorJobs(roomDir) { return readJobs(path.join(roomDir,'owner-inbox')) }
export function roomActivityJobs(charDir) {
  // Claim a legacy batch before reading it. Old writers can append to a NEW queue safely.
  const legacy=path.join(charDir,'room-bridge-queue.jsonl'),claimed=legacy+'.processing'
  if(!fs.existsSync(claimed)&&fs.existsSync(legacy))fs.renameSync(legacy,claimed)
  const jobs=readJobs(path.join(charDir,'room-activity-inbox'))
  if(fs.existsSync(claimed)) {
    const lines=fs.readFileSync(claimed,'utf8').split(/\r?\n/).filter(Boolean)
    for(const line of lines) {
      try{const item=JSON.parse(line);jobs.push({file:claimed,job:{...item,id:'legacy-'+createHash('sha256').update(line).digest('hex')}})}
      catch(error){jobs.push({file:claimed,error:String(error.message)})}
    }
    if(!lines.length)fs.unlinkSync(claimed)
  }
  return jobs
}
export function acknowledgeJobs(jobs) {
  for(const file of new Set(jobs.map(x=>x.file)))try{fs.unlinkSync(file)}catch{}
}
export function readBodyLedger(charDir) {
  try{return fs.readFileSync(path.join(charDir,'sessions.jsonl'),'utf8').split(/\r?\n/).filter(Boolean).slice(-2000).flatMap(l=>{try{return[JSON.parse(l)]}catch{return[]}})}catch{return[]}
}
