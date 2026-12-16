/** Retire the obsolete numerical axis without removing written memories or experience history. */
export function retirePossessiveness(state){
 function clean(value){if(!value||typeof value!=='object')return;for(const key of Object.keys(value)){if(key==='possessiveness')delete value[key];else clean(value[key])}}
 if(state?.personality)clean(state.personality)
 return state
}
