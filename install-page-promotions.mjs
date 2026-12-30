import fs from "node:fs";
import path from "node:path";
const root=process.cwd(),changes=[];
const files={
  app:"frontend/src/App.jsx",
  home:"frontend/src/pages/Home.jsx",
  audit:"backend/services/auditSafety.js"
};
function exactly(source,pattern,replacement,label){
  const hits=[...source.matchAll(new RegExp(pattern.source,pattern.flags.includes("g")?pattern.flags:pattern.flags+"g"))];
  if(hits.length!==1)throw Error("Cannot safely match "+label+". Follow manual integration in PAGE-PROMOTIONS-SETUP.md.");
  return source.replace(pattern,replacement);
}
function transform(relative,fn){
  const original=fs.readFileSync(path.join(root,relative),"utf8"),updated=fn(original);
  if(original!==updated)changes.push({relative,original,updated});
}
try{
  for(const required of ["backend/routes/promotions.js","backend/services/promotionStore.js","frontend/src/pages/AdminPromotions.jsx","frontend/src/components/home/PromotionPopup.jsx","backend/migrations/009-page-promotions.sql"]){
    if(!fs.existsSync(path.join(root,required)))throw Error("Extract the update ZIP into your existing project root first: missing "+required);
  }
  transform(files.app,s=>{
    if(!/import\s+PromotionPopup\s+from\s+["']\.\/components\/home\/PromotionPopup["']/.test(s))
      s=exactly(s,/^import\s+Home\s+from\s+["']\.\/pages\/Home["'];?\s*$/m,m=>m.trimEnd()+"\nimport PromotionPopup from \"./components/home/PromotionPopup\";","App.jsx Home import");
    if(!/<PromotionPopup\s*\/>/.test(s))
      s=exactly(s,/<CartProvider\s*>/,m=>m+"\n    <PromotionPopup />\n    ","App.jsx CartProvider");
    return s;
  });
  transform(files.home,s=>s.replace(/^\s*import\s+PromotionPopup\s+from\s+["']\.\.\/components\/home\/PromotionPopup["'];?[^\S\n]*\n/m,"\n").replace(/<PromotionPopup\s*\/>/g,""));
  transform(files.audit,s=>{
    if(s.includes('path === "/api/admin/promotions/banners"'))return s;
    const rule='  if (path === "/api/admin/promotions/banners" || path.startsWith("/api/admin/promotions/banners/")) return rule("promotions","page_promotion",methodAction(method),path.match(/^\\/api\\/admin\\/promotions\\/banners\\/(\\d+)(?:\\/|$)/)?.[1] || "0",null,true);';
    const legacy=/^.*path === "\/api\/admin\/promotions\/homepage".*\n/m;
    if(legacy.test(s))return s.replace(legacy,rule+"\n");
    return exactly(s,/^\s*\/\/ A denied unknown admin API is still a security event, with no raw URL\./m,m=>rule+"\n"+m,"auditSafety.js unknown admin API");
  });
  if(!changes.length){console.log("Page promotions integration already installed.");process.exit(0);}
  const backupRoot=path.join(root,".page-promotion-backups",new Date().toISOString().replace(/[:.]/g,"-"));
  for(const c of changes){const backup=path.join(backupRoot,c.relative);fs.mkdirSync(path.dirname(backup),{recursive:true});fs.writeFileSync(backup,c.original);}
  const written=[];
  try{for(const c of changes){written.push(c);fs.writeFileSync(path.join(root,c.relative),c.updated);console.log("Updated",c.relative);}}
  catch(e){for(const c of written){try{fs.writeFileSync(path.join(root,c.relative),c.original);}catch{console.error("Restore from backup:",c.relative);}}throw e;}
  console.log("Complete. Backups:",backupRoot);
}catch(e){console.error(e.message);process.exitCode=1;}
