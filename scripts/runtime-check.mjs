export function runtimeSupported(version){
 const match=/^(\d+)\.(\d+)\.(\d+)$/.exec(String(version));
 if(!match)return false;
 const [major,minor]=match.slice(1).map(Number);
 return major>22||major===22&&minor>=18;
}
