const CUSTOM_THEMES=['auto','default','yandere','intimate_siren','tsundere','scheming','soft_sister','melancholy','maternal_mother','mesugaki'];
export const UI_DEFAULTS=Object.freeze({theme:'light',motion:'on',sfx:'on',emergency:false,customTheme:'auto'});
export function validateUi(input={}){
 if(!input||typeof input!=='object'||Array.isArray(input)||Object.keys(input).some(k=>!Object.hasOwn(UI_DEFAULTS,k)))throw Error('BODY_UI_INVALID');
 const value={...UI_DEFAULTS,...input};
 if(!['light','dark','auto'].includes(value.theme)||!['on','auto','off'].includes(value.motion)||!['on','muted'].includes(value.sfx)||typeof value.emergency!=='boolean'||!CUSTOM_THEMES.includes(value.customTheme))throw Error('BODY_UI_INVALID');return value;
}
