import fs from "node:fs";
import path from "node:path";
const root=process.cwd(),changes=[];
function once(s,re,replacement,label){
  const hits=[...s.matchAll(new RegExp(re.source,re.flags.includes("g")?re.flags:re.flags+"g"))];
  if(hits.length!==1)throw new Error("Cannot safely match "+label+". See HOMEPAGE-BANNERS-SETUP.md for manual integration.");
  return s.replace(re,replacement);
}
function change(relative,fn){
  const original=fs.readFileSync(path.join(root,relative),"utf8"),updated=fn(original);
  if(updated!==original)changes.push({relative,original,updated});
}
try{
  for(const f of ["backend/routes/homepageBanners.js","backend/services/homepageBannerStore.js","backend/services/homepageBannerValidation.js","backend/services/promotionValidation.js","frontend/src/pages/AdminHomepageBanners.jsx","frontend/src/components/home/HomepageHero.jsx","frontend/src/components/home/HeroBannerCard.jsx"]){
    if(!fs.existsSync(path.join(root,f)))throw Error("Copy the supplied files into the project root first: missing "+f);
  }
  if(!fs.existsSync(path.join(root,"backend/migrations/010-homepage-banners.sql")))console.warn("Migration file not found in this project folder. Make sure you run the supplied SQL file in phpMyAdmin.");
  change("backend/server.js",s=>{
    if(/app\.use\(\s*["']\/api["']\s*,\s*require\(\s*["']\.\/routes\/homepageBanners["']/.test(s))return s;
    return once(s,/^\s*app\.use\(\s*["']\/api\/reports["']\s*,\s*require\(\s*["']\.\/routes\/reports["']\s*\)\s*\);?\s*$/m,m=>m.trimEnd()+'\napp.use("/api", require("./routes/homepageBanners"));',"server.js reports route");
  });
  change("frontend/src/pages/Home.jsx",s=>{
    if(/from\s+["']\.\.\/components\/home\/HomepageHero(?:\.jsx)?["']/.test(s))return s;
    return once(s,/from\s+["']\.\.\/components\/home\/HeroSection(?:\.jsx)?["']/, 'from "../components/home/HomepageHero"',"Home.jsx HeroSection import");
  });
  change("frontend/src/App.jsx",s=>{
    if(!/import\s+AdminHomepageBanners\s+from/.test(s))s=once(s,/^import\s+Home\s+from\s+["']\.\/pages\/Home(?:\.jsx)?["'];?\s*$/m,m=>m.trimEnd()+'\nimport AdminHomepageBanners from "./pages/AdminHomepageBanners";',"App.jsx Home import");
    if(!/path\s*=\s*["']\/admin\/homepage-banners["']/.test(s))s=once(s,/(<Route\s+path\s*=\s*["']\/admin\/reports["'])/,'<Route path="/admin/homepage-banners" element={<ProtectedRoute moduleKey="homepage_banners"><AdminHomepageBanners /></ProtectedRoute>} />\n    $1',"App.jsx reports route");
    if(!/\[\s*["']homepage_banners["']\s*,\s*["']Homepage Banners["']/.test(s))s=once(s,/\[\s*["']reports["']\s*,\s*["']Reports["']\s*,\s*["']\/admin\/reports["']\s*\]/,m=>m+', ["homepage_banners", "Homepage Banners", "/admin/homepage-banners"]',"App.jsx permission destinations");
    return s;
  });
  change("frontend/src/components/Navbar.jsx",s=>{
    if(/to:\s*["']\/admin\/homepage-banners["']/.test(s))return s;
    return once(s,/const\s+ADMIN_LINKS\s*=\s*\[/,m=>m+'\n  { to: "/admin/homepage-banners", label: "Homepage Banners", icon: Package, exact: true, module: "homepage_banners" },',"Navbar.jsx ADMIN_LINKS");
  });
  change("frontend/src/pages/AdminLogin.jsx",s=>{
    if(/\[\s*["']homepage_banners["']\s*,\s*["']\/admin\/homepage-banners["']/.test(s))return s;
    return once(s,/\[\s*["']reports["']\s*,\s*["']\/admin\/reports["']\s*\]/,m=>m+',["homepage_banners","/admin/homepage-banners"]',"AdminLogin.jsx permission destinations");
  });
  change("backend/services/auditSafety.js",s=>{
    if(s.includes('path === "/api/admin/homepage-banners"'))return s;
    const line='  if (path === "/api/admin/homepage-banners" || path.startsWith("/api/admin/homepage-banners/")) return rule("homepage_banners","homepage_banner",methodAction(method),path.match(/^\\/api\\/admin\\/homepage-banners\\/([123])(?:\\/|$)/)?.[1] || "0",null,true);';
    return once(s,/^\s*if\s*\(path === "\/api\/admin\/audit-logs"\).*$/m,m=>m+"\n"+line,"auditSafety.js audit route");
  });
  if(!changes.length){console.log("Homepage banners integration already installed.");process.exit(0);}
  const backupRoot=path.join(root,".homepage-banner-backups",new Date().toISOString().replace(/[:.]/g,"-"));
  for(const c of changes){const backup=path.join(backupRoot,c.relative);fs.mkdirSync(path.dirname(backup),{recursive:true});fs.writeFileSync(backup,c.original);}
  const written=[];
  try{for(const c of changes){written.push(c);fs.writeFileSync(path.join(root,c.relative),c.updated);console.log("Updated",c.relative);}}
  catch(e){for(const c of written){try{fs.writeFileSync(path.join(root,c.relative),c.original);}catch{console.error("Restore from backup:",c.relative);}}throw e;}
  console.log("Complete. Backup:",backupRoot);
}catch(e){console.error(e.message);process.exitCode=1;}
