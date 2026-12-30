// Reuse the raster-image and HTTPS link validators from the Promotions module.
const {inspectImage,safeLink,MAX_IMAGE_BYTES,REVISION}=require("./promotionValidation");
const ICONS=new Set(["speed","wifi","duplex","paper","printer","quality","power","connectivity","truck","support","badge","droplets","cable","wrench","package"]);
function text(input,max){
  if(typeof input!=="string")return null;
  const value=input.trim();
  return value.length<=max&&!/[\x00-\x1f\x7f]/.test(value)?value:null;
}
function specsList(raw){
  let list=raw;
  if(typeof raw==="string"){try{list=JSON.parse(raw);}catch{return null;}}
  if(!Array.isArray(list)||list.length>3)return null;
  const result=[];
  for(const s of list){
    if(!s||typeof s!=="object"||Array.isArray(s)||Object.keys(s).some(k=>!["icon","value","label"].includes(k))||!ICONS.has(s.icon))return null;
    const value=text(s.value,26),label=text(s.label,34);
    if(value===null||label===null||(!value&&!label))return null;
    result.push({icon:s.icon,value,label});
  }
  return result;
}
// Legacy rows store a specification array. New rows use a versioned content object.
const ART_TYPES=new Set(["image","printer","toner","paper"]);
function slideContent(raw){
  let data=raw;
  if(typeof raw==="string"){try{data=JSON.parse(raw);}catch{return null;}}
  if(Array.isArray(data))data={specs:data};
  if(!data||typeof data!=="object"||Object.keys(data).some(k=>!["version","specs","art","points","tags","secondary_label","secondary_url"].includes(k))||(data.version!==undefined&&data.version!==1))return null;
  const specs=specsList(data.specs);
  const art=data.art??"image";
  const points=data.points??[],tags=data.tags??[];
  const secondary_label=text(data.secondary_label??"",32);
  const secondary_url=safeLink(data.secondary_url??"");
  if(!specs||!ART_TYPES.has(art)||!Array.isArray(points)||points.length>2||!Array.isArray(tags)||tags.length>2||secondary_label===null||secondary_url===null||!!secondary_label!==!!secondary_url)return null;
  const cleanPoints=[];
  for(const point of points){
    if(!point||typeof point!=="object"||Array.isArray(point)||Object.keys(point).some(k=>!["icon","text"].includes(k))||!ICONS.has(point.icon))return null;
    const label=text(point.text,48);if(!label)return null;
    cleanPoints.push({icon:point.icon,text:label});
  }
  const cleanTags=tags.map(tag=>text(tag,48));if(cleanTags.some(tag=>tag===null))return null;
  return {version:1,specs,art,points:cleanPoints,tags:cleanTags,secondary_label,secondary_url};
}
function istToUtc(raw){
  if(raw==="")return null;
  if(typeof raw!=="string"||!/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(raw)||Number(raw.slice(0,4))<2000||Number(raw.slice(0,4))>2099)return undefined;
  const d=new Date(raw+":00+05:30");
  if(!Number.isFinite(d.getTime())||new Date(d.getTime()+330*60000).toISOString().slice(0,16)!==raw)return undefined;
  return d.toISOString().slice(0,19).replace("T"," ");
}
function validateBanner(body){
  if(!body||Object.keys(body).some(k=>!["enabled","brand","headline","highlight","subtitle","specs","button_label","target_url","duration_seconds","starts_at","ends_at","alt_text","revision"].includes(k)))return null;
  if(!["0","1"].includes(body.enabled)||typeof body.revision!=="string"||!REVISION.test(body.revision)||
     typeof body.duration_seconds!=="string"||!/^\d{1,2}$/.test(body.duration_seconds))return null;
  const duration=Number(body.duration_seconds);
  if(duration<3||duration>30)return null;
  const fields={brand:32,headline:42,highlight:32,subtitle:160,button_label:32,alt_text:180};
  const out={};
  for(const [key,max] of Object.entries(fields)){
    out[key]=text(body[key],max);if(out[key]===null)return null;
  }
  const content=slideContent(body.specs),target=safeLink(body.target_url);
  const start=istToUtc(body.starts_at),end=istToUtc(body.ends_at);
  if(!content||target===null||start===undefined||end===undefined||(start&&end&&start>=end))return null;
  const enabled=body.enabled==="1";
  if(enabled&&(!out.headline||(content.art==="image"&&!out.alt_text)||!out.button_label||!target))return null;
  return {...out,enabled,...content,target_url:target,duration_seconds:duration,starts_at_utc:start,ends_at_utc:end,revision:body.revision.toLowerCase()};
}
const validSlot=id=>/^[123]$/.test(String(id));
module.exports={validateBanner,specsList,slideContent,istToUtc,validSlot,inspectImage,safeLink,MAX_IMAGE_BYTES,REVISION};
