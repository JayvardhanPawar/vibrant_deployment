const test=require("node:test"),assert=require("node:assert/strict"),Module=require("node:module");
const {validateBanner,classifyPage,istToUtc,inspectImage}=require("../services/promotionValidation");
const store=require("../services/promotionStore");
const revision="00000000-0000-0000-0000-000000000000";
const png=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAIAAABxZ0isAAAAFElEQVR4nGPcIqLBgA0wYRWlkwQAj2YA/HVATnYAAAAASUVORK5CYII=","base64");
const fields={name:"Campaign",page_target:"home",target_path:"",delay_seconds:"3",starts_at:"",ends_at:"",enabled:"1",alt_text:"Offer",target_url:"/products"};
test("validates India dates and page targets",()=>{
  assert.equal(istToUtc("2026-12-30T12:00"),"2026-12-30 06:30:00");
  assert.equal(istToUtc("2026-02-30T12:00"),undefined);
  assert.equal(istToUtc(""),null);
  assert.equal(validateBanner(fields,true).delay_seconds,3);
  for(const changes of [{delay_seconds:"301"},{target_url:"javascript:hi"},{page_target:"admin"},{target_path:"/products/2"},{starts_at:"2026-12-31T12:00",ends_at:"2026-12-30T12:00"}])assert.equal(validateBanner({...fields,...changes},true),null);
  assert.ok(validateBanner({...fields,page_target:"specific_product",target_path:"/products/12",revision}));
  assert.equal(validateBanner(fields),null);
  assert.deepEqual(classifyPage("/products/12"),{page:"product_detail",path:"/products/12"});
  for(const path of ["/admin/promotions","/checkout","/cart","/account"])assert.equal(classifyPage(path),null);
  assert.equal(inspectImage(png).type,"image/png");
});
test("public serialization never exposes non-live records",()=>{
  const row={id:1,revision,has_image:1,alt_text:"Offer",target_url:"/products",status:"live",delay_seconds:3};
  assert.equal(store.serialize(row).image_url,`/api/promotions/banners/1/image/${revision}`);
  for(const status of ["disabled","scheduled","ended"])assert.equal(store.serialize({...row,status}),null);
  assert.equal(store.serialize({...row,has_image:0}),null);
});
test("public query scopes page and UTC schedule; admin image is separate",async()=>{
  const calls=[],db={query:async(s,v)=>{calls.push([s,v]);return [[]];}};
  await store.listPublic(db,classifyPage("/products/12"));
  assert.match(calls[0][0],/starts_at_utc<=UTC_TIMESTAMP\(\)/);assert.match(calls[0][0],/ends_at_utc>UTC_TIMESTAMP\(\)/);
  assert.deepEqual(calls[0][1],["product_detail","/products/12"]);
  await store.getImage(db,"1",revision);assert.match(calls[1][0],/enabled=1/);
  await store.getImage(db,"1",revision,true);assert.doesNotMatch(calls[2][0],/enabled=1/);
});
test("writes use transactions, check revision and roll back on audit failure",async()=>{
  let old={id:1,revision,has_image:1,status:"live",enabled:1,alt_text:"Offer",target_url:"",delay_seconds:3},commits=0,rollbacks=0,fail=false;
  const c={beginTransaction:async()=>{},commit:async()=>commits++,rollback:async()=>rollbacks++,release(){},query:async(s,v)=>{
    if(s.includes("INSERT INTO audit_logs")){assert.equal((s.match(/\?/g)||[]).length,v.length);if(fail)throw Error("audit unavailable");return [{}];}
    if(s.startsWith("SELECT"))return [[old]];
    if(s.startsWith("UPDATE")){assert.equal((s.match(/\?/g)||[]).length,v.length);return [{}];}
    if(s.startsWith("INSERT INTO page_promotions")){assert.equal((s.match(/\?/g)||[]).length,v.length);return [{insertId:2}];}
    throw Error(s);
  }};
  const db={getConnection:async()=>c},actor={id:"1",username:"test"};
  const settings=validateBanner({...fields,revision});
  await store.saveBanner(db,"1",settings,null,actor);assert.equal(commits,1);
  await assert.rejects(store.saveBanner(db,"1",{...settings,revision:"other"},null,actor),{status:409});assert.equal(rollbacks,1);
  fail=true;await assert.rejects(store.saveBanner(db,"1",settings,null,actor),/audit unavailable/);assert.equal(rollbacks,2);assert.equal(commits,1);
  fail=false;await store.saveBanner(db,null,validateBanner(fields,true),{buffer:png,type:"image/png"},actor);assert.equal(commits,2);
  await store.archiveBanner(db,"1",revision,actor);assert.equal(commits,3);
});
test("actual router allows public reading, requires admin edit, accepts multipart and blocks invalid files",async t=>{
  const express=require("express");
  const calls=[];
  const fakeStore={listPublic:async(_db,page)=>{calls.push(page);return [];},listAdmin:async()=>[],getImage:async()=>null,saveBanner:async(_db,id,s,upload)=>{assert.equal(upload.type,"image/png");return {id:id||"2",...s};},archiveBanner:async()=>{}};
  const original=Module._load;
  Module._load=function(request,parent,...args){
    if(parent?.filename?.endsWith("/routes/promotions.js")){
      if(request==="../db")return {};
      if(request==="../services/promotionStore")return fakeStore;
      if(request==="../services/adminSecurity")return {clientIp:()=>null};
      if(request==="../middleware/adminAuth")return {requireAdmin:(req,res,next)=>req.headers["x-role"]?(req.admin={id:"1",username:"test"},next()):res.status(401).end(),requirePermission:(_key,action)=>(req,res,next)=>action==="view"||req.headers["x-role"]==="edit"?next():res.status(403).end()};
    }
    return original.call(this,request,parent,...args);
  };
  let router;try{router=require("../routes/promotions");}finally{Module._load=original;}
  const app=express();app.use(express.json());app.use("/api",router);
  const server=app.listen(0,"127.0.0.1");await new Promise((r,j)=>{server.once("listening",r);server.once("error",j);});
  t.after(()=>new Promise(r=>server.close(r)));
  const base="http://127.0.0.1:"+server.address().port+"/api";
  const get=(path,role)=>fetch(base+path,{headers:role?{"x-role":role}:{}});
  assert.equal((await get("/promotions/banners?path=%2Fproducts%2F12")).status,200);assert.equal(calls[0].path,"/products/12");
  assert.equal((await get("/promotions/banners?path=%2Fadmin")).status,200);assert.equal(calls.length,1);
  assert.equal((await get("/admin/promotions/banners")).status,401);
  assert.equal((await get("/admin/promotions/banners","view")).status,200);
  async function save(role,bytes,update=false){
    const f=new FormData();for(const [k,v] of Object.entries(fields))f.append(k,v);if(update)f.append("revision",revision);f.append("banner",new Blob([bytes],{type:"image/png"}),"banner.png");
    return fetch(base+"/admin/promotions/banners"+(update?"/1":""),{method:update?"PUT":"POST",headers:{"x-role":role},body:f});
  }
  assert.equal((await save("view",png)).status,403);
  assert.equal((await save("edit",Buffer.from("<svg>"))).status,400);
  assert.equal((await save("edit",png)).status,201);
  assert.equal((await save("edit",png,true)).status,200);
  assert.equal((await fetch(base+"/admin/promotions/banners/1",{method:"DELETE",headers:{"x-role":"edit","content-type":"application/json"},body:JSON.stringify({revision})})).status,200);
});
