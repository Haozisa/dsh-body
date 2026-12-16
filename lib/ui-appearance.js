/** Visual projection only. Never changes personality, sources, clocks, or model prompts. */
export const UI_THEME_IDS=Object.freeze(['default','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'])
export function assertUiTheme(value,{override=false}={}){
 if(typeof value!=='string'||!(override?['auto',...UI_THEME_IDS]:UI_THEME_IDS).includes(value))throw Error('GROWTH_UI_THEME_INVALID：未知的界面主题')
 return value
}
export function projectUiAppearance({growth,formation,coreActive=false,privateScope=false}={}){
 if(!privateScope)return {active:'default',requested:'default',override:'auto',source:'base',reason:'public-scope',lockedNight:false}
 const g=growth||{},cp=g.corePersona?.active,override=['auto',...UI_THEME_IDS].includes(g.uiThemeOverride)?g.uiThemeOverride:'auto',requested=UI_THEME_IDS.includes(formation?.automaticTheme)?formation.automaticTheme:'default'
 const result={active:'default',requested,override,source:'base',reason:'base',lockedNight:false}
 if(override==='default')return {...result,source:'owner-override',reason:'owner-recovery'}
 if(g.paused)return {...result,reason:'growth-paused'}
 if(!cp)return result
 if(cp.suspended)return {...result,reason:'core-suspended'}
 if(!coreActive)return {...result,reason:'core-unavailable'}
 const active=override!=='auto'?override:requested
 return {...result,active,source:override!=='auto'?'owner-preview':'core',reason:null,lockedNight:['yandere','intimate_siren','scheming','melancholy','maternal_mother','mesugaki'].includes(active),lockedDay:['tsundere','soft_sister'].includes(active)}
}
