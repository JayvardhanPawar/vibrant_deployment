const KEY="vib_page_promotions_seen",memory=new Set();
function cookieValue(name){
  try{return document.cookie.split(";").map(v=>v.trim()).find(v=>v.startsWith(name+"="))?.slice(name.length+1)||"";}catch{return "";}
}
function validId(value){return /^[1-9]\d{0,9}$/.test(String(value));}
function read(){
  const ids=new Set(memory);
  for(const id of cookieValue(KEY).split(","))if(validId(id))ids.add(id);
  try{for(const id of (sessionStorage.getItem(KEY)||"").split(","))if(validId(id))ids.add(id);}catch{}
  return ids;
}
export function hasSeenPromotion(id){
  id=String(id);
  if(id==="1"){
    if(cookieValue("vib_home_promo_seen")==="1")return true;
    try{if(sessionStorage.getItem("vib_home_promo_seen")==="1")return true;}catch{}
  }
  return read().has(id);
}
export function markPromotionSeen(id){
  id=String(id);if(!validId(id))return;
  memory.add(id);const ids=[...read()];const value=ids.slice(-180).join(",");
  try{document.cookie=KEY+"="+value+"; Path=/; SameSite=Lax"+(location.protocol==="https:"?"; Secure":"");}catch{}
  try{sessionStorage.setItem(KEY,value);}catch{}
}
export function safePromotionLink(raw){
  if(typeof raw!=="string"||/[\s\\\x00-\x1f\x7f]/.test(raw)||raw.length>1000)return "";
  try{
    if(raw.startsWith("/")&&!raw.startsWith("//"))return new URL(raw,"https://example.invalid").origin==="https://example.invalid"?raw:"";
    if(!/^https:\/\//i.test(raw))return "";
    const u=new URL(raw);return u.protocol==="https:"&&!u.username&&!u.password?u.href:"";
  }catch{return "";}
}
export function isPublicPromotionPage(path){
  const normalized=path.replace(/\/+$/,"")||"/";
  return ["/","/about","/about-us","/aboutus","/products","/contact"].includes(normalized.toLowerCase())||/^\/products\/[a-zA-Z0-9_-]{1,100}$/.test(normalized);
}
export function validPromotion(item){
  return !!item&&validId(item.id)&&typeof item.alt_text==="string"&&!!item.alt_text.trim()&&Number.isInteger(item.delay_seconds)&&item.delay_seconds>=0&&item.delay_seconds<=300&&
    typeof item.revision==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(item.revision)&&
    item.image_url==="/api/promotions/banners/"+item.id+"/image/"+item.revision&&
    [item.starts_at,item.ends_at].every(x=>x===null||typeof x==="string"&&Number.isFinite(Date.parse(x)));
}
export function pickPromotion(items,entered,now,seen,failed){
  return items.filter(p=>validPromotion(p)&&!seen(p.id)&&!failed.has(p.id)&&now>=entered+p.delay_seconds*1000&&
    (!p.starts_at||Date.parse(p.starts_at)<=now)&&(!p.ends_at||Date.parse(p.ends_at)>now))
    .sort((a,b)=>a.delay_seconds-b.delay_seconds||Number(a.id)-Number(b.id))[0]||null;
}
export function toIstInput(value){
  const n=Date.parse(value);return Number.isFinite(n)?new Date(n+330*60000).toISOString().slice(0,16):"";
}