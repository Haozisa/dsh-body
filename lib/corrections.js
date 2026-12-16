import fs from 'node:fs'
import path from 'node:path'
export function readCorrectionState(bodyFile){
 try{const s=JSON.parse(fs.readFileSync(bodyFile,'utf8'));return s.eventCorrections||{}}catch(e){if(e.code==='ENOENT')return {};throw Error('CORRECTIONS_UNAVAILABLE：更正状态无法读取，暂缓使用历史资料')}
}
export function invalidMemory(record,corrections){return Object.hasOwn(corrections,String(record.sourceId||record.eventId||record.id||''))}
export function filterRecallFiles(files,corrections,records=[]){
 const texts=new Set(records.filter(r=>invalidMemory(r,corrections)).map(r=>r.text).filter(t=>typeof t==='string'&&t.length>=6));const kept=[]
 for(const line of String(files.archive||'').split(/\r?\n/)){try{const r=JSON.parse(line);if(invalidMemory(r,corrections)){if(r.text?.length>=6)texts.add(r.text);continue}}catch{}kept.push(line)}
 const clean=text=>String(text||'').split(/\r?\n/).filter(line=>![...texts].some(t=>line.includes(t))).join('\n')
 return {...files,card:clean(files.card),dsh:clean(files.dsh),archive:kept.join('\n')}
}
export function correctionSummary(corrections){return Object.values(corrections).map(c=>`事件 ${c.eventId} 已撤销（更正 ${c.correctionId}）；不得继续作为已发生事实。`).join('\n')}
export function correctionBodyFile(memoryJson){return path.join(path.dirname(memoryJson),'..','body','state.json')}
