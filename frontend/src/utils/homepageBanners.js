export const HERO_SPEC_ICONS=[
  ["speed","Speed"],["wifi","Wi-Fi"],["duplex","Duplex printing"],["paper","Paper capacity"],
  ["printer","Print / scan / copy"],["quality","Quality"],["power","Efficiency"],["connectivity","Connectivity"],["truck","Delivery"],["support","Support"],["badge","Verified"],["droplets","Ink"],["cable","Cable"],["wrench","Accessories"],["package","Package"]
];
export function safeHeroLink(raw){
  if(typeof raw!=="string"||raw.length>1000||/[\s\\\x00-\x1f\x7f]/.test(raw))return "";
  try{
    if(raw.startsWith("/")&&!raw.startsWith("//"))return new URL(raw,"https://example.invalid").origin==="https://example.invalid"?raw:"";
    if(!/^https:\/\//i.test(raw))return "";
    const url=new URL(raw);
    return url.protocol==="https:"&&!url.username&&!url.password?url.href:"";
  }catch{return "";}
}
export const HERO_ART_TYPES=[["image","Uploaded product image"],["printer","Printer illustration"],["toner","Toner illustration"],["paper","Paper illustration"]];
export function validSlide(b,now=Date.now()){
  return !!b&&[1,2,3].includes(b.id)&&typeof b.revision==="string"&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i.test(b.revision)&&
    typeof b.headline==="string"&&!!b.headline.trim()&&HERO_ART_TYPES.some(([type])=>type===(b.art??"image"))&&
    !!safeHeroLink(b.target_url)&&Number.isInteger(b.duration_seconds)&&b.duration_seconds>=3&&b.duration_seconds<=30&&
    ((b.art&&b.art!=="image")||(typeof b.alt_text==="string"&&!!b.alt_text.trim()&&b.image_url===`/api/homepage-banners/${b.id}/image/${b.revision}`))&&
    (b.starts_at===null||Number.isFinite(Date.parse(b.starts_at))&&Date.parse(b.starts_at)<=now)&&
    (b.ends_at===null||Number.isFinite(Date.parse(b.ends_at))&&Date.parse(b.ends_at)>now);
}
export function visibleSlides(banners,failed=new Set(),now=Date.now()){
  const seen=new Set();
  return (Array.isArray(banners)?banners:[]).filter(b=>{
    if(!validSlide(b,now)||failed.has(b.id+":"+b.revision)||seen.has(b.id))return false;
    seen.add(b.id);return true;
  }).sort((a,b)=>a.id-b.id);
}
export function nextSlideId(slides,id,step=1){
  if(!slides.length)return null;
  const index=slides.findIndex(b=>b.id===id);
  if(index<0)return slides[0].id;
  return slides[(index+step+slides.length)%slides.length].id;
}
export function toIstInput(value){
  const n=Date.parse(value);return Number.isFinite(n)?new Date(n+330*60000).toISOString().slice(0,16):"";
}
