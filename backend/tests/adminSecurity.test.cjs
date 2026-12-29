const {test}=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const crypto=require("node:crypto");
const {EventEmitter}=require("node:events");
const {createRequire}=require("node:module");
process.env.ADMIN_JWT_SECRET="test-only-"+ "x".repeat(64);
process.env.CORS_ORIGIN="http://localhost:5173";
process.env.APP_URL="https://store.example.test";
process.env.NODE_ENV="development";
delete process.env.COOKIE_SAME_SITE;
delete process.env.COOKIE_SECURE;
const base=path.resolve(__dirname,"..");
function load(file,stubs={}) {
  const absolute=path.join(base,file), local=createRequire(absolute), mod={exports:{}};
  new Function("require","module","exports","__dirname",fs.readFileSync(absolute,"utf8"))(
    name=>Object.hasOwn(stubs,name)?stubs[name]:local(name),mod,mod.exports,path.dirname(absolute));
  return mod.exports;
}
// Use the actual JWT package whenever installed. The isolated fallback exercises
// our session contract with HS256, not the external JWT implementation itself.
let jwt;
try {jwt=require("jsonwebtoken");}
catch {
  console.log("NOTE: jsonwebtoken is not installed; using an isolated HS256 test double.");
  const enc=value=>Buffer.from(JSON.stringify(value)).toString("base64url");
  const dec=value=>JSON.parse(Buffer.from(value,"base64url").toString());
  const mac=(text,secret)=>crypto.createHmac("sha256",secret).update(text).digest("base64url");
  jwt={
    sign(payload,secret,options={}) {
      const claims={...payload,iat:payload.iat??Math.floor(Date.now()/1000)};
      if(options.expiresIn) claims.exp=claims.iat+options.expiresIn;
      for(const [opt,claim] of [["issuer","iss"],["audience","aud"],["subject","sub"],["jwtid","jti"]]) if(options[opt])claims[claim]=options[opt];
      const text=enc({alg:options.algorithm||"HS256",typ:"JWT"})+"."+enc(claims);
      return text+"."+mac(text,secret);
    },
    verify(token,secret,options={}) {
      const [header,claims,sig,...extra]=token.split(".");
      if(extra.length||!sig||sig!==mac(header+"."+claims,secret))throw Error("signature");
      const h=dec(header),p=dec(claims);
      if(!options.algorithms.includes(h.alg)||p.iss!==options.issuer||p.aud!==options.audience||p.exp<=Date.now()/1000)throw Error("claims");
      return p;
    }
  };
}
const security=load("services/adminSecurity.js",{jsonwebtoken:jwt});
const safety=require("../services/auditSafety");
const admin={id:7,username:"test-admin",role:"admin",is_active:1,password_hash:"TEST_PASSWORD_HASH",session_updated_at:"2026-12-01 00:00:00"};
const grant={module_key:"orders",can_view:1,can_edit:0,can_create:0,can_delete:0};
function response() {
  const res=new EventEmitter();
  res.statusCode=200;res.headers={};
  res.set=res.setHeader=(key,value)=>{res.headers[key]=value;return res;};
  res.status=code=>{res.statusCode=code;return res;};
  res.json=value=>{res.body=value;return res;};
  res.cookie=()=>res;res.clearCookie=()=>res;
  return res;
}
function request(token,overrides={}) {
  return {method:"GET",headers:{cookie:"admin_session="+encodeURIComponent(token),origin:"http://localhost:5173"},ip:"127.0.0.1",...overrides};
}
test("admin session is scoped to admin issuer/audience, has no password hash and expires in eight hours",()=>{
  const token=security.issueSession(admin),decoded=security.verifySession(token);
  assert.equal(decoded.type,"admin");assert.equal(decoded.aud,"vib-admin");assert.equal(decoded.exp-decoded.iat,28800);
  assert.ok(security.sessionMatches(decoded,admin));
  assert.ok(!JSON.stringify(decoded).includes(admin.password_hash));
  assert.equal(security.verifySession(jwt.sign({id:7,role:"admin"},process.env.ADMIN_JWT_SECRET,{expiresIn:3600})),null);
  assert.equal(security.verifySession(jwt.sign({id:7,type:"delivery"},process.env.ADMIN_JWT_SECRET,{expiresIn:3600})),null);
  assert.equal(security.verifySession(token+"x"),null);
  const now=Math.floor(Date.now()/1000)-3600;
  const expired=jwt.sign({type:"admin",sv:decoded.sv,issued_ms:now*1000,iat:now},process.env.ADMIN_JWT_SECRET,
    {issuer:"vib-ecom",audience:"vib-admin",subject:"7",jwtid:crypto.randomUUID(),expiresIn:30});
  assert.equal(security.verifySession(expired),null);
});
test("admin cookies alone authenticate; duplicate cookies and bearer tokens are rejected",()=>{
  const token=security.issueSession(admin);
  assert.equal(security.readCookie(request(token)),token);
  assert.equal(security.readCookie({headers:{authorization:"Bearer "+token}}),null);
  assert.equal(security.readCookie({headers:{cookie:"admin_session=a; admin_session=b"}}),null);
  assert.equal(security.cookieOptions().httpOnly,true);
  assert.equal(security.cookieOptions().sameSite,"lax");
});
test("replay revocation and disabled or changed accounts invalidate existing sessions",()=>{
  const token=security.issueSession(admin),decoded=security.verifySession(token);
  assert.equal(security.sessionMatches(decoded,{...admin,is_active:0}),false);
  assert.equal(security.sessionMatches(decoded,{...admin,password_hash:"another"}),false);
  assert.equal(security.sessionMatches(decoded,{...admin,role:"master"}),false);
  assert.equal(security.revokeSession(decoded),true);
  assert.equal(security.verifySession(token),null);
  const other={...admin,id:8},ticket=security.issueSession(other);
  security.invalidateAdminSessions(8);assert.equal(security.verifySession(ticket),null);
});
test("permission rules are least privilege; master grants, unknown grants and duplicate rows handled safely",()=>{
  const permissions=security.permissionMap([grant,{module_key:"admin_management",can_view:1}]);
  const user={role:"admin",permissions};
  assert.equal(security.can(user,"orders"),true);
  assert.equal(security.can(user,"orders","edit"),false);
  assert.equal(security.can(user,"admin_management"),false);
  assert.equal(security.can(user,"constructor"),false);
  assert.equal(security.can({role:"master"},"admin_management","edit"),true);
  assert.equal(security.can({role:"delivery"},"orders"),false);
  assert.equal(security.can({role:"admin",permissions:security.permissionMap([grant,grant])},"orders"),false);
  assert.equal(security.normalizePermissionRows([{module_key:"admin_management",can_view:true}]),null);
  assert.equal(security.normalizePermissionRows([grant,grant]),null);
  assert.equal(security.normalizePermissionRows([{module_key:"products",can_edit:"true"}]),null);
  assert.equal(security.normalizePermissionRows([{module_key:"products",can_edit:true}])[0].can_view,true);
});
test("admin mutation origin must equal a configured origin; GETs remain readable with cookie",()=>{
  assert.ok(security.trustedOrigin(request("test")));
  assert.ok(security.trustedOrigin({headers:{referer:"https://store.example.test/admin/orders"}}));
  for(const origin of ["null","https://store.example.test.attacker.test","http://localhost:5173/","https://other.test"]) {
    assert.equal(security.trustedOrigin({headers:{origin}}),false);
    const req={method:"PATCH",headers:{origin}},res=response();
    security.requireTrustedOrigin(req,res,()=>assert.fail("bad origin accepted"));
    assert.equal(res.statusCode,403);
  }
  let next=false;security.requireTrustedOrigin({method:"GET",headers:{}},response(),()=>next=true);assert.ok(next);
  assert.equal(security.clientIp({ip:"127.0.0.1",headers:{"x-forwarded-for":"1.2.3.4"}}),"127.0.0.1");
});
test("login rate limits and password length limits resist abuse",()=>{
  const limiter=security.createLimiter({windowMs:1000,maxKeys:10});
  for(let i=0;i<5;i++)assert.ok(limiter.consume([{key:"pair",limit:5}],10000+i).allowed);
  assert.equal(limiter.consume([{key:"pair",limit:5}],10010).allowed,false);
  assert.ok(limiter.consume([{key:"pair",limit:5}],11010).allowed);
  assert.equal(security.validPassword("short",true),false);
  assert.equal(security.validPassword("a".repeat(12),true),true);
  assert.equal(security.validPassword("😀".repeat(19),true),false);
  for(let i=0;i<5;i++)assert.ok(security.loginAttempt({ip:"192.0.2.1"},"limit-test").allowed);
  assert.equal(security.loginAttempt({ip:"192.0.2.1"},"limit-test").allowed,false);
});
test("middleware loads current permission state and captures snapshots only when allowed",async()=>{
  let current=admin,rows=[grant],reads=0,captured=0;
  const db={query:async(sql)=>{reads++;return [sql.includes("FROM admins")?[current]:rows];}};
  const auth=load("middleware/adminAuth.js",{"../db":db,"../services/adminSecurity":security});
  const req=request(security.issueSession(admin));req.captureAuthorizedAudit=async()=>{captured++;};
  await auth.requireAdmin(req,response(),()=>{});
  assert.equal(reads,2);assert.equal(req.admin.password_hash,undefined);
  let res=response();
  await auth.requirePermission("orders","edit")(req,res,()=>assert.fail());
  assert.equal(res.statusCode,403);assert.equal(captured,0);
  await auth.requirePermission("orders","view")(req,response(),()=>{});
  assert.equal(captured,1);
  rows=[];const req2=request(security.issueSession(admin));
  await auth.requireAdmin(req2,response(),()=>{});
  res=response();await auth.requirePermission("orders","view")(req2,res,()=>assert.fail());
  assert.equal(res.statusCode,403);
  current={...admin,is_active:0};res=response();
  await auth.requireAdmin(request(security.issueSession(admin)),res,()=>assert.fail());
  assert.equal(res.statusCode,401);
});
test("audit redacts historic sensitive values, contact data and IP for ordinary admins",()=>{
  const row={id:1,module:"orders",entity_type:"order",entity_id:"12",action:"updated",actor_type:"customer",actor_id:5,actor_name:"Private Person",description:"private note",ip_address:"127.0.0.1",
    old_values:JSON.stringify({order_status:"confirmed",password_hash:"secret",token:"secret",address:"secret",bank_account:"secret",transaction_reference:"secret",notes:"secret"}),
    metadata:JSON.stringify({outcome:"failed",method:"PATCH",reason:"permission_denied",failure_message:"private"})};
  const result=safety.sanitizeAuditLog(row,false),json=JSON.stringify(result);
  assert.equal(result.actor_name,"Customer #5");assert.equal(result.ip_address,null);
  assert.deepEqual(result.old_values,{order_status:"confirmed"});
  assert.ok(!json.includes("secret")&&!json.includes("private")&&!json.includes("Private Person"));
  assert.equal(safety.sanitizeAuditLog(row,true).ip_address,"127.0.0.1");
  assert.deepEqual(safety.safeValues({permissions:[{module_key:"orders",can_view:true,password:"secret"}]},true),
    {permissions:[{module_key:"orders",can_view:true,can_create:false,can_edit:false,can_delete:false}]});
});
test("audit classifies sensitive endpoints and avoids routine public product reads",()=>{
  assert.equal(safety.classifyRequest("/api/products/12","GET"),null);
  assert.equal(safety.classifyRequest("/api/admin/login","POST").module,"authentication");
  assert.equal(safety.classifyRequest("/api/reports/reconciliation","GET").action,"reconciliation_viewed");
  assert.equal(safety.classifyRequest("/api/orders/admin/12/status?secret=hidden","PATCH").id,"12");
});
const settle=()=>new Promise(resolve=>setTimeout(resolve,30));
test("unauthorized audit requests never read business records or log raw body; authorized mutation takes filtered snapshots",async()=>{
  const calls=[],db={query:async(sql,args)=>{calls.push({sql,args});return [[{id:12,order_status:"confirmed",password_hash:"secret"}]];}};
  const logger=load("middleware/auditLogger.js",{"../db":db,"../services/adminSecurity":security});
  const req={method:"PATCH",originalUrl:"/api/orders/admin/12/quote",ip:"127.0.0.1",body:{password:"secret"}};
  const res=response();logger(req,res,()=>{});assert.equal(calls.length,0);
  req.auditReason="permission_denied";res.status(403).json({message:"secret"});res.emit("finish");await settle();
  assert.equal(calls.length,1);assert.match(calls[0].sql,/INSERT INTO audit_logs/);
  assert.equal(calls[0].args[8],null);assert.equal(calls[0].args[9],null);assert.ok(!JSON.stringify(calls).includes("secret"));
  calls.length=0;
  const ok={...req,admin:{id:7,username:"test-admin",role:"admin"},adminAuthorized:true,auditReason:undefined};
  const success=response();logger(ok,success,()=>{});assert.equal(calls.length,0);
  await ok.captureAuthorizedAudit();assert.equal(calls.length,1);
  success.json({success:true});success.emit("finish");await settle();
  assert.equal(calls.length,3);assert.ok(!JSON.stringify(calls).includes("secret"));
  assert.ok(!calls.some(call=>/SELECT \*/.test(call.sql)));
});
function serverHarness({failAudit=false,target=admin}={}) {
  const routes=new Map(),events=[];
  const app={use(){},disable(){},set(){},listen(){}};
  for(const verb of ["get","post","put","patch","delete"])app[verb]=(url,...handlers)=>routes.set(verb.toUpperCase()+" "+url,handlers);
  const express=()=>app;for(const method of ["json","raw","static"])express[method]=()=>()=>{};
  const multer=()=>({array:()=>()=>{},single:()=>()=>{}});multer.memoryStorage=()=>({});
  const conn={beginTransaction:async()=>events.push("begin"),commit:async()=>events.push("commit"),rollback:async()=>events.push("rollback"),release:()=>events.push("release"),
    query:async(sql,args=[])=>{
      events.push(sql);
      assert.equal((sql.match(/\?/g)||[]).length,args.length,"SQL placeholder count");
      if(sql.includes("INSERT INTO admins"))return [{insertId:12}];
      if(sql.startsWith("SELECT id, module_key"))return [[{id:1,module_key:"orders"}]];
      if(sql.includes("FROM admins WHERE"))return [[{...target}]];
      if(sql.includes("FROM admin_permissions"))return [[grant]];
      if(sql.includes("INSERT INTO audit_logs")&&failAudit)throw Object.assign(new Error("test failure"),{code:"TEST_AUDIT"});
      return [{affectedRows:1}];
    }};
  const auth={requireAdmin(){},requireMasterAdmin(){},requirePermission:()=>()=>{},currentAdmin:async()=>null};
  load("server.js",{dotenv:{config(){}},express,cors:()=>()=>{},multer,bcryptjs:{hash:async()=>"SYNTHETIC_HASH",compare:async()=>true},
    "./services/adminSecurity":security,"./services/auditSafety":safety,"./db":{getConnection:async()=>conn},
    "./middleware/adminAuth":auth,"./middleware/auditLogger":()=>{},"./routes/razorpay":{router:()=>{},webhook:()=>{}},
    "./routes/customerAuth":()=>{},"./routes/orders":()=>{},"./routes/delivery":()=>{},"./routes/reports":()=>{}});
  return {events,routes};
}
const master={id:"1",username:"test-master",role:"master"};
const createBody={username:"new-admin",password:"test-password-123",permissions:[grant]};
test("administrator creation commits only after an audit record; audit failure rolls back",async()=>{
  for(const failAudit of [false,true]){
    const {events,routes}=serverHarness({failAudit}),res=response();
    await routes.get("POST /api/admin/admins").at(-1)({method:"POST",body:createBody,admin:master},res);
    const auditIndex=events.findIndex(e=>e.includes("INSERT INTO audit_logs"));
    assert.ok(auditIndex>=0);
    assert.equal(res.statusCode,failAudit?500:201);
    if(failAudit){assert.ok(events.includes("rollback"));assert.ok(!events.includes("commit"));}
    else assert.ok(events.indexOf("commit")>auditIndex);
  }
});
test("administrator management rejects role escalation and master modification",async()=>{
  const {routes,events}=serverHarness({target:{...admin,role:"master"}}),res=response();
  await routes.get("POST /api/admin/admins").at(-1)({method:"POST",body:{...createBody,role:"master"},admin:master},res);
  assert.equal(res.statusCode,400);assert.equal(events.length,0);
  const next=response();
  await routes.get("PATCH /api/admin/admins/:id").at(-1)({method:"PATCH",params:{id:"7"},body:{is_active:false},admin:master},next);
  assert.equal(next.statusCode,403);assert.ok(events.includes("rollback"));assert.ok(!events.includes("commit"));
});
