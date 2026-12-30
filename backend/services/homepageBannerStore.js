const crypto=require("node:crypto");
const {REVISION,safeLink,slideContent,validSlot}=require("./homepageBannerValidation");
const IMAGE_TYPES=new Set(["image/png","image/jpeg","image/webp"]);
const META="id,enabled,brand,headline,highlight,subtitle,specs_json,button_label,target_url,duration_seconds,alt_text,revision,updated_at,DATE_FORMAT(starts_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS starts_at,DATE_FORMAT(ends_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS ends_at,(image_type IS NOT NULL AND OCTET_LENGTH(image_data)>0) AS has_image,CASE WHEN enabled=0 THEN 'disabled' WHEN ends_at_utc IS NOT NULL AND ends_at_utc<=UTC_TIMESTAMP() THEN 'ended' WHEN starts_at_utc IS NOT NULL AND starts_at_utc>UTC_TIMESTAMP() THEN 'scheduled' ELSE 'live' END AS status";
const ACTIVE="enabled=1 AND (starts_at_utc IS NULL OR starts_at_utc<=UTC_TIMESTAMP()) AND (ends_at_utc IS NULL OR ends_at_utc>UTC_TIMESTAMP())";
const problem=(status,message)=>Object.assign(new Error(message),{status});
function serialize(row,admin=false){
  if(!row||!validSlot(row.id)||!REVISION.test(row.revision||""))return null;
  const hasImage=Number(row.has_image)===1;
  const target=safeLink(row.target_url),content=slideContent(row.specs_json);
  if(!admin&&(row.status!=="live"||!target||!row.headline||!content||(content.art==="image"&&(!hasImage||!row.alt_text))))return null;
  const id=Number(row.id);
  const result={id,revision:row.revision,brand:row.brand,headline:row.headline,highlight:row.highlight,subtitle:row.subtitle,...(content||slideContent([])),button_label:row.button_label,target_url:target??"",duration_seconds:Number(row.duration_seconds),alt_text:row.alt_text,starts_at:row.starts_at||null,ends_at:row.ends_at||null,
    image_url:hasImage?`/api/${admin?"admin/":""}homepage-banners/${id}/image/${row.revision}`:null};
  return admin?{...result,enabled:Number(row.enabled)===1,has_image:hasImage,status:row.status,updated_at:row.updated_at}:result;
}
async function listBanners(db,admin=false){
  const [rows]=await db.query(`SELECT ${META} FROM homepage_banners WHERE id IN (1,2,3)${admin?"":` AND ${ACTIVE}`} ORDER BY id`);
  return rows.map(row=>serialize(row,admin)).filter(Boolean);
}
async function getImage(db,id,revision,admin=false){
  if(!validSlot(id)||!REVISION.test(revision))return null;
  const [rows]=await db.query(`SELECT image_data,image_type FROM homepage_banners WHERE id=? AND revision=?${admin?"":` AND ${ACTIVE}`} LIMIT 1`,[id,revision]);
  const row=rows[0];return row&&IMAGE_TYPES.has(row.image_type)&&Buffer.isBuffer(row.image_data)&&row.image_data.length?row:null;
}
async function saveBanner(db,id,settings,upload,actor){
  const c=await db.getConnection();
  try{
    await c.beginTransaction();
    const [rows]=await c.query(`SELECT ${META} FROM homepage_banners WHERE id=? FOR UPDATE`,[id]);
    const old=rows[0];
    if(!old)throw problem(503,"Homepage banners not initialized. Run migration 010.");
    if(old.revision!==settings.revision)throw problem(409,"This slide changed. Reload before saving.");
    if(settings.enabled&&settings.art==="image"&&!upload&&Number(old.has_image)!==1)throw problem(400,"Upload a product image before enabling the slide.");
    const revision=crypto.randomUUID();
    const values=[settings.enabled?1:0,settings.brand,settings.headline,settings.highlight,settings.subtitle,JSON.stringify({version:1,specs:settings.specs,art:settings.art,points:settings.points,tags:settings.tags,secondary_label:settings.secondary_label,secondary_url:settings.secondary_url}),settings.button_label,settings.target_url,settings.duration_seconds,settings.starts_at_utc,settings.ends_at_utc,settings.alt_text,revision];
    const imageSet=upload?",image_data=?,image_type=?":"";
    if(upload)values.push(upload.buffer,upload.type);
    await c.query(`UPDATE homepage_banners SET enabled=?,brand=?,headline=?,highlight=?,subtitle=?,specs_json=?,button_label=?,target_url=?,duration_seconds=?,starts_at_utc=?,ends_at_utc=?,alt_text=?,revision=?${imageSet} WHERE id=?`,[...values,id]);
    const [saved]=await c.query(`SELECT ${META} FROM homepage_banners WHERE id=?`,[id]);
    const action=Number(old.enabled)!==Number(settings.enabled)?(settings.enabled?"enabled":"disabled"):"updated";
    await c.query(`INSERT INTO audit_logs (module,entity_type,entity_id,action,actor_type,actor_id,actor_name,description,old_values,new_values,metadata,ip_address,request_id)
      VALUES ('homepage_banners','homepage_banner',?,?,'admin',?,?,?,?,?,?,?,?)`,
      [String(id),action,String(actor.id),actor.username,`Homepage slide ${id} ${action}`,JSON.stringify({is_active:Number(old.enabled)===1}),JSON.stringify({is_active:settings.enabled}),JSON.stringify({source:"homepage_banners",method:"PUT",outcome:"success"}),actor.ip||null,actor.requestId||null]);
    await c.commit();
    return serialize(saved[0],true);
  }catch(e){try{await c.rollback();}catch{}throw e;}finally{c.release();}
}
module.exports={listBanners,getImage,saveBanner,serialize};
