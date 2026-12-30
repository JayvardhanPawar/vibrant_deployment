const crypto=require("node:crypto");
const {TYPES,REVISION,safeLink}=require("./promotionValidation");
const META="id,name,page_target,target_path,delay_seconds,enabled,alt_text,target_url,revision,updated_at, DATE_FORMAT(starts_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS starts_at, DATE_FORMAT(ends_at_utc,'%Y-%m-%dT%H:%i:%sZ') AS ends_at, (image_type IS NOT NULL AND OCTET_LENGTH(image_data)>0) AS has_image, CASE WHEN enabled=0 THEN 'disabled' WHEN ends_at_utc IS NOT NULL AND ends_at_utc<=UTC_TIMESTAMP() THEN 'ended' WHEN starts_at_utc IS NOT NULL AND starts_at_utc>UTC_TIMESTAMP() THEN 'scheduled' ELSE 'live' END AS status";
const ACTIVE="archived=0 AND enabled=1 AND image_type IS NOT NULL AND OCTET_LENGTH(image_data)>0 AND (starts_at_utc IS NULL OR starts_at_utc<=UTC_TIMESTAMP()) AND (ends_at_utc IS NULL OR ends_at_utc>UTC_TIMESTAMP())";
const problem=(status,message)=>Object.assign(new Error(message),{status});
function serialize(row,admin=false){
  if(!row || !REVISION.test(row.revision||"")) return null;
  const hasImage=Number(row.has_image)===1,link=safeLink(row.target_url);
  if(!admin && (row.status!=="live"||!hasImage||link===null))return null;
  const id=String(row.id);
  const result={id,revision:row.revision,alt_text:row.alt_text,target_url:link??"",delay_seconds:Number(row.delay_seconds),
    starts_at:row.starts_at||null,ends_at:row.ends_at||null,
    image_url:hasImage?`/api/${admin?"admin/":""}promotions/banners/${id}/image/${row.revision}`:null};
  return admin?{...result,name:row.name,page_target:row.page_target,target_path:row.target_path,enabled:Number(row.enabled)===1,has_image:hasImage,status:row.status,updated_at:row.updated_at}:result;
}
async function listPublic(db,page){
  const [rows]=await db.query(`SELECT ${META} FROM page_promotions WHERE ${ACTIVE} AND (page_target=? OR (page_target='specific_product' AND target_path=?)) ORDER BY delay_seconds,id LIMIT 100`,[page.page,page.page==="product_detail"?page.path:""]);
  return rows.map(row=>serialize(row)).filter(Boolean);
}
async function listAdmin(db){
  const [rows]=await db.query(`SELECT ${META} FROM page_promotions WHERE archived=0 ORDER BY id DESC`);
  return rows.map(row=>serialize(row,true)).filter(Boolean);
}
async function getImage(db,id,revision,admin=false){
  if(!REVISION.test(revision))return null;
  const [rows]=await db.query(`SELECT image_data,image_type FROM page_promotions WHERE id=? AND revision=? AND ${admin?"archived=0":ACTIVE} LIMIT 1`,[id,revision]);
  const row=rows[0];
  return row&&TYPES.has(row.image_type)&&Buffer.isBuffer(row.image_data)&&row.image_data.length?row:null;
}
async function log(connection,actor,id,action,old,settings,method){
  const before=old?{is_active:Number(old.enabled)===1}:null;
  const after=settings?{is_active:settings.enabled}:null;
  await connection.query(`INSERT INTO audit_logs (module,entity_type,entity_id,action,actor_type,actor_id,actor_name,description,old_values,new_values,metadata,ip_address,request_id)
    VALUES ('promotions','page_promotion',?,?,'admin',?,?,?,?,?,?,?,?)`,
    [String(id),action,String(actor.id),actor.username,`Page promotion ${action} #${id}`,before?JSON.stringify(before):null,after?JSON.stringify(after):null,
    JSON.stringify({source:"promotions",outcome:"success",method}),actor.ip||null,actor.requestId||null]);
}
async function transaction(db,fn){
  const c=await db.getConnection();
  try{await c.beginTransaction();const result=await fn(c);await c.commit();return result;}
  catch(err){try{await c.rollback();}catch{}throw err;}finally{c.release();}
}
async function locked(c,id,revision){
  const [rows]=await c.query(`SELECT ${META} FROM page_promotions WHERE id=? AND archived=0 FOR UPDATE`,[id]);
  const old=rows[0];if(!old)throw problem(404,"Banner not found.");
  if(old.revision!==revision)throw problem(409,"This banner changed. Reload before saving.");
  return old;
}
async function saveBanner(db,id,s,upload,actor){
  return transaction(db,async c=>{
    const old=id?await locked(c,id,s.revision):null;
    if(s.enabled&&!upload&&Number(old?.has_image)!==1)throw problem(400,"Upload a banner before enabling it.");
    const rev=crypto.randomUUID(),values=[s.name,s.page_target,s.target_path,s.delay_seconds,s.starts_at_utc,s.ends_at_utc,s.enabled?1:0,s.alt_text,s.target_url,rev];
    let newId=id;
    if(id){
      const imageSet=upload?",image_data=?,image_type=?":"";
      if(upload)values.push(upload.buffer,upload.type);
      await c.query(`UPDATE page_promotions SET name=?,page_target=?,target_path=?,delay_seconds=?,starts_at_utc=?,ends_at_utc=?,enabled=?,alt_text=?,target_url=?,revision=?${imageSet} WHERE id=?`,[...values,id]);
    }else{
      const [result]=await c.query("INSERT INTO page_promotions (name,page_target,target_path,delay_seconds,starts_at_utc,ends_at_utc,enabled,alt_text,target_url,revision,image_data,image_type) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)",[...values,upload?.buffer||null,upload?.type||null]);
      newId=String(result.insertId);
    }
    const [rows]=await c.query(`SELECT ${META} FROM page_promotions WHERE id=?`,[newId]);
    const action=!id?"created":Number(old.enabled)!==Number(s.enabled)?(s.enabled?"enabled":"disabled"):"updated";
    await log(c,actor,newId,action,old,s,id?"PUT":"POST");
    return serialize(rows[0],true);
  });
}
async function archiveBanner(db,id,revision,actor){
  return transaction(db,async c=>{
    const old=await locked(c,id,revision);
    await c.query("UPDATE page_promotions SET archived=1,enabled=0,revision=?,image_data=NULL,image_type=NULL WHERE id=?",[crypto.randomUUID(),id]);
    await log(c,actor,id,"archived",old,{enabled:false},"DELETE");
  });
}
module.exports={serialize,listPublic,listAdmin,getImage,saveBanner,archiveBanner};