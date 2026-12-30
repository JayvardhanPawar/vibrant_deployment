const express=require("express"),multer=require("multer");
const db=require("../db");
const {requireAdmin,requirePermission}=require("../middleware/adminAuth");
const {clientIp}=require("../services/adminSecurity");
const {MAX_IMAGE_BYTES,inspectImage,validateBanner,validBannerId,REVISION,classifyPage}=require("../services/promotionValidation");
const store=require("../services/promotionStore"),router=express.Router();
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:MAX_IMAGE_BYTES,files:1,fields:10,fieldSize:2048,parts:12}}).single("banner");
const parseBanner=(req,res,next)=>upload(req,res,e=>e?res.status(e.code==="LIMIT_FILE_SIZE"?413:400).json({message:e.code==="LIMIT_FILE_SIZE"?"Banner must be 2 MB or smaller.":"Invalid banner upload."}):next());
const noStore=(req,res,next)=>{res.set("Cache-Control","no-store");next();};
const actor=req=>({id:req.admin.id,username:req.admin.username,ip:clientIp(req),requestId:req.auditRequestId});
function fail(res,e){
  if([400,404,409,503].includes(e.status))return res.status(e.status).json({message:e.message});
  console.error("Page promotions error:",e.code||e.name);
  return res.status(503).json({message:"Promotion settings unavailable. Check migration 009 or try again."});
}
router.get("/promotions/banners",noStore,async(req,res)=>{
  const page=classifyPage(req.query.path);
  if(!page)return res.json({promotions:[]});
  try{return res.json({promotions:await store.listPublic(db,page)});}catch(e){return fail(res,e);}
});
router.get("/admin/promotions/banners",requireAdmin,requirePermission("promotions","view"),noStore,async(req,res)=>{
  try{return res.json({promotions:await store.listAdmin(db)});}catch(e){return fail(res,e);}
});
const serveImage=admin=>async(req,res)=>{
  if(!validBannerId(req.params.id))return res.status(404).end();
  try{
    const row=await store.getImage(db,req.params.id,req.params.revision,admin);
    if(!row)return res.status(404).end();
    res.set("Content-Type",row.image_type);res.set("X-Content-Type-Options","nosniff");
    return res.send(row.image_data);
  }catch(e){return fail(res,e);}
};
router.get("/promotions/banners/:id/image/:revision",noStore,serveImage(false));
router.get("/admin/promotions/banners/:id/image/:revision",requireAdmin,requirePermission("promotions","view"),noStore,serveImage(true));
const save=creating=>async(req,res)=>{
  const id=creating?null:req.params.id;
  if(!creating&&!validBannerId(id))return res.status(404).json({message:"Invalid banner ID."});
  const settings=validateBanner(req.body,creating);
  if(!settings)return res.status(400).json({message:"Check the name, page, delay (0-300 seconds), dates, description and HTTPS destination."});
  const detected=req.file?inspectImage(req.file.buffer):null;
  if(req.file&&!detected)return res.status(400).json({message:"Upload valid PNG, JPG or WebP (up to 2 MB, 5000 pixels per side, 16 megapixels total)."});
  try{
    const promotion=await store.saveBanner(db,id,settings,detected?{buffer:req.file.buffer,type:detected.type}:null,actor(req));
    req.auditExplicit=true;
    return res.status(creating?201:200).json({promotion,message:"Banner saved."});
  }catch(e){return fail(res,e);}
};
// Existing promotions editors retain the ability to create, modify and archive banners.
router.post("/admin/promotions/banners",requireAdmin,requirePermission("promotions","edit"),parseBanner,save(true));
router.put("/admin/promotions/banners/:id",requireAdmin,requirePermission("promotions","edit"),parseBanner,save(false));
router.delete("/admin/promotions/banners/:id",requireAdmin,requirePermission("promotions","edit"),async(req,res)=>{
  if(!validBannerId(req.params.id)||typeof req.body?.revision!=="string"||!REVISION.test(req.body.revision))return res.status(400).json({message:"Invalid banner or revision."});
  try{await store.archiveBanner(db,req.params.id,req.body.revision,actor(req));req.auditExplicit=true;return res.json({message:"Banner removed."});}catch(e){return fail(res,e);}
});
module.exports=router;