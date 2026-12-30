const express=require("express"),multer=require("multer");
const db=require("../db"),{requireAdmin,requirePermission}=require("../middleware/adminAuth"),{clientIp}=require("../services/adminSecurity");
const {validateBanner,validSlot,inspectImage,MAX_IMAGE_BYTES}=require("../services/homepageBannerValidation"),store=require("../services/homepageBannerStore");
const router=express.Router();
const noStore=(req,res,next)=>{res.set("Cache-Control","no-store");next();};
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:MAX_IMAGE_BYTES,files:1,fields:13,fieldSize:4096,parts:15}}).single("product_image");
const parse=(req,res,next)=>upload(req,res,e=>e?res.status(e.code==="LIMIT_FILE_SIZE"?413:400).json({message:e.code==="LIMIT_FILE_SIZE"?"Image must be 2 MB or smaller.":"Invalid image upload."}):next());
function fail(res,e){
  if([400,404,409,503].includes(e.status))return res.status(e.status).json({message:e.message});
  console.error("Homepage banners error:",e.code||e.name);
  return res.status(503).json({message:"Homepage banners unavailable. Check migration 010 or try again."});
}
router.get("/homepage-banners",noStore,async(req,res)=>{
  try{return res.json({banners:await store.listBanners(db)});}catch(e){return fail(res,e);}
});
router.get("/admin/homepage-banners",requireAdmin,requirePermission("homepage_banners","view"),noStore,async(req,res)=>{
  try{return res.json({banners:await store.listBanners(db,true)});}catch(e){return fail(res,e);}
});
const image=admin=>async(req,res)=>{
  if(!validSlot(req.params.id))return res.status(404).end();
  try{
    const row=await store.getImage(db,req.params.id,req.params.revision,admin);
    if(!row)return res.status(404).end();
    res.set("Content-Type",row.image_type);res.set("X-Content-Type-Options","nosniff");return res.send(row.image_data);
  }catch(e){return fail(res,e);}
};
router.get("/homepage-banners/:id/image/:revision",noStore,image(false));
router.get("/admin/homepage-banners/:id/image/:revision",requireAdmin,requirePermission("homepage_banners","view"),noStore,image(true));
router.put("/admin/homepage-banners/:id",requireAdmin,requirePermission("homepage_banners","edit"),parse,async(req,res)=>{
  if(!validSlot(req.params.id))return res.status(404).json({message:"Only slide 1, 2 and 3 are supported."});
  const settings=validateBanner(req.body);
  if(!settings)return res.status(400).json({message:"Check slide fields, button links and timing. Enabled slides need a headline, a primary button and link; uploaded images need a description."});
  const detected=req.file?inspectImage(req.file.buffer):null;
  if(req.file&&!detected)return res.status(400).json({message:"Choose a valid PNG, JPG or WebP (2 MB maximum, 5000 pixels per side, 16 megapixels total)."});
  try{
    const banner=await store.saveBanner(db,req.params.id,settings,detected?{buffer:req.file.buffer,type:detected.type}:null,{id:req.admin.id,username:req.admin.username,ip:clientIp(req),requestId:req.auditRequestId});
    req.auditExplicit=true;
    return res.json({banner,message:"Homepage slide saved."});
  }catch(e){return fail(res,e);}
});
module.exports=router;
