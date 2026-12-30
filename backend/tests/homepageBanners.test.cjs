const test=require("node:test"),assert=require("node:assert/strict"),Module=require("node:module");
const {validateBanner,specsList,istToUtc,validSlot,inspectImage}=require("../services/homepageBannerValidation");
const store=require("../services/homepageBannerStore");
const revision="00000000-0000-0000-0000-000000000001";
const png=Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAgAAAAGCAIAAABxZ0isAAAAFElEQVR4nGPcIqLBgA0wYRWlkwQAj2YA/HVATnYAAAAASUVORK5CYII=","base64");
const fields={brand:"CWC",headline:"Launching",highlight:"Soon",subtitle:"Next-gen printing",specs:JSON.stringify([{icon:"speed",value:"40 ppm",label:"Print speed"},{icon:"wifi",value:"Wi-Fi",label:"Connectivity"}]),button_label:"View product",target_url:"/products/12",duration_seconds:"6",starts_at:"",ends_at:"",enabled:"1",alt_text:"Printer",revision};
test("only three slots, validates editable fields, link and maximum three specs",()=>{
  assert.ok(validSlot("1"));assert.ok(validSlot("3"));assert.equal(validSlot("4"),false);
  const result=validateBanner(fields);assert.ok(result);assert.equal(result.specs.length,2);assert.equal(result.duration_seconds,6);
  for(const override of [{duration_seconds:"31"},{target_url:"javascript:alert(1)"},{headline:""},{alt_text:""},{target_url:""},{revision:"bad"},{specs:JSON.stringify(Array(4).fill({icon:"speed",value:"A",label:"B"}))},{specs:'[{"icon":"unsafe","value":"A","label":"B"}]'}])
    assert.equal(validateBanner({...fields,...override}),null);
  assert.equal(specsList("broken"),null);assert.equal(inspectImage(png).type,"image/png");
  assert.ok(validateBanner({...fields,enabled:"0",headline:"",target_url:""}));
});
test("India scheduling validates real calendar and ordering",()=>{
  assert.equal(istToUtc("2026-12-30T12:00"),"2026-12-30 06:30:00");
  assert.equal(istToUtc("2026-02-30T12:00"),undefined);
  assert.equal(validateBanner({...fields,starts_at:"2026-12-31T12:00",ends_at:"2026-12-30T12:00"}),null);
});
const row={id:1,revision,headline:"Printer",brand:"CWC",alt_text:"Printer",target_url:"/products/12",specs_json:"[]",duration_seconds:6,enabled:1,has_image:1,status:"live"};
test("serialization exposes only eligible slides and versioned image paths",()=>{
  assert.equal(store.serialize(row).image_url,`/api/homepage-banners/1/image/${revision}`);
  for(const status of ["disabled","scheduled","ended"])assert.equal(store.serialize({...row,status}),null);
  assert.equal(store.serialize({...row,has_image:0}),null);
  assert.equal(store.serialize({...row,id:4}),null);
  assert.ok(store.serialize({...row,status:"disabled"},true).image_url.includes("/api/admin/"));
});
test("public listing and image queries restrict enabled, scheduled slots",async()=>{
  const calls=[],db={query:async(s,v)=>{calls.push([s,v]);return [[]];}};
  await store.listBanners(db);assert.match(calls[0][0],/id IN \(1,2,3\)/);assert.match(calls[0][0],/starts_at_utc<=UTC_TIMESTAMP\(\)/);
  await store.getImage(db,"1",revision);assert.match(calls[1][0],/ends_at_utc>UTC_TIMESTAMP\(\)/);
  await store.getImage(db,"1",revision,true);assert.doesNotMatch(calls[2][0],/enabled=1/);
});
test("writes are transactional, reject stale revision and roll back audit failure",async()=>{
  let commits=0,rollbacks=0,fail=false;
  const c={beginTransaction:async()=>{},commit:async()=>commits++,rollback:async()=>rollbacks++,release(){},query:async(s,v)=>{
    if(s.includes("INSERT INTO audit_logs")){assert.equal((s.match(/\?/g)||[]).length,v.length);if(fail)throw Error("audit unavailable");return [{}];}
    if(s.startsWith("SELECT"))return [[row]];
    if(s.startsWith("UPDATE")){assert.equal((s.match(/\?/g)||[]).length,v.length);return [{}];}
    throw Error(s);
  }};
  const db={getConnection:async()=>c},actor={id:"1",username:"test"},form=validateBanner(fields);
  await store.saveBanner(db,"1",form,null,actor);assert.equal(commits,1);
  await assert.rejects(store.saveBanner(db,"1",{...form,revision:"stale"},null,actor),{status:409});assert.equal(rollbacks,1);
  fail=true;await assert.rejects(store.saveBanner(db,"1",form,{buffer:png,type:"image/png"},actor),/audit unavailable/);assert.equal(rollbacks,2);assert.equal(commits,1);
});
test("real Express router permits public read, protects updates and accepts authorized multipart images",async t=>{
  const express=require("express"),calls=[];
  const fakeStore={listBanners:async(_db,admin)=>{calls.push(admin);return [];},getImage:async()=>null,saveBanner:async(_db,id,s,upload)=>{assert.equal(id,"1");assert.equal(upload.type,"image/png");return {id:1,...s};}};
  const original=Module._load;
  Module._load=function(req,parent,...args){
    if(parent?.filename?.endsWith("/routes/homepageBanners.js")){
      if(req==="../db")return {};
      if(req==="../services/homepageBannerStore")return fakeStore;
      if(req==="../services/adminSecurity")return {clientIp:()=>null};
      if(req==="../middleware/adminAuth")return {requireAdmin:(req,res,next)=>req.headers["x-role"]?(req.admin={id:"1",username:"test"},next()):res.status(401).end(),requirePermission:(module,action)=>(req,res,next)=>{assert.equal(module,"homepage_banners");return action==="view"||req.headers["x-role"]==="edit"?next():res.status(403).end();}};
    }return original.call(this,req,parent,...args);
  };
  let router;try{router=require("../routes/homepageBanners");}finally{Module._load=original;}
  const app=express();app.use(express.json());app.use("/api",router);
  const server=app.listen(0,"127.0.0.1");await new Promise((r,j)=>{server.once("listening",r);server.once("error",j);});t.after(()=>new Promise(r=>server.close(r)));
  const base="http://127.0.0.1:"+server.address().port+"/api";
  const get=(path,role)=>fetch(base+path,{headers:role?{"x-role":role}:{}});
  assert.equal((await get("/homepage-banners")).status,200);
  assert.equal((await get("/admin/homepage-banners")).status,401);
  assert.equal((await get("/admin/homepage-banners","view")).status,200);
  async function save(role,bytes,id=1,overrides={}){
    const data=new FormData();for(const [k,v] of Object.entries({...fields,...overrides}))data.append(k,v);data.append("product_image",new Blob([bytes],{type:"image/png"}),"printer.png");
    return fetch(base+"/admin/homepage-banners/"+id,{method:"PUT",headers:{"x-role":role},body:data});
  }
  assert.equal((await save("view",png)).status,403);
  assert.equal((await save("edit",png,4)).status,404);
  assert.equal((await save("edit",Buffer.from("<svg>"))).status,400);
  assert.equal((await save("edit",Buffer.alloc(2*1024*1024+1))).status,413);
  assert.equal((await save("edit",png)).status,200);
  const content={version:1,art:"image",specs:[],points:[{icon:"quality",text:"Quality products"}],tags:["PRINT SMART","HOME"],secondary_label:"Shop supplies",secondary_url:"/products"};
  const response=await save("edit",png,1,{specs:JSON.stringify(content)});
  assert.equal(response.status,200);assert.equal((await response.json()).banner.secondary_url,"/products");
});

test("static layout fields: legacy and new records, safe secondary links, optional illustrations",()=>{
  const content={version:1,art:"printer",specs:[{icon:"truck",value:"Delivery",label:"To your door"}],points:[{icon:"quality",text:"Quality products"},{icon:"package",text:"Wide selection"}],tags:["PRINT SMART","HOME & OFFICE"],secondary_label:"Shop supplies",secondary_url:"/products"};
  const validated=validateBanner({...fields,alt_text:"",specs:JSON.stringify(content)});
  assert.equal(validated.art,"printer");assert.deepEqual(validated.points,content.points);assert.deepEqual(validated.tags,content.tags);
  assert.equal(validated.secondary_url,"/products");
  const serialized=store.serialize({...row,has_image:0,alt_text:"",specs_json:JSON.stringify(content)});
  assert.equal(serialized.art,"printer");assert.equal(serialized.image_url,null);assert.equal(serialized.secondary_url,"/products");
  assert.equal(store.serialize(row).art,"image");
  for(const override of [{art:"unknown"},{points:Array(3).fill({icon:"quality",text:"Test"})},{tags:["1","2","3"]},{secondary_url:"javascript:alert(1)"},{secondary_label:""}])
    assert.equal(validateBanner({...fields,specs:JSON.stringify({...content,...override})}),null);
  assert.equal(validateBanner({...fields,alt_text:"",specs:JSON.stringify({...content,art:"image"})}),null);
});
