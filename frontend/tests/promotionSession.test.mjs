import test from "node:test";
import assert from "node:assert/strict";
import {pickPromotion,isPublicPromotionPage,toIstInput,safePromotionLink} from "../src/utils/promotionSession.js";
const rev="00000000-0000-0000-0000-000000000000";
const banner=(id,delay=0,extra={})=>({id:String(id),revision:rev,image_url:`/api/promotions/banners/${id}/image/${rev}`,alt_text:"Offer",delay_seconds:delay,starts_at:null,ends_at:null,...extra});
test("public page matching excludes admin, account and checkout",()=>{
  for(const p of ["/","/products","/products/12","/about-us","/contact"])assert.equal(isPublicPromotionPage(p),true);
  for(const p of ["/admin/promotions","/checkout","/cart","/account","/products/12/edit"])assert.equal(isPublicPromotionPage(p),false);
});
test("sequence honors delay, ID order and seen/failed banners",()=>{
  const seen=new Set(),failed=new Set(),items=[banner(7,5),banner(3,2),banner(2,2)];
  const pick=now=>pickPromotion(items,1000,now,id=>seen.has(id),failed)?.id;
  assert.equal(pick(2999),undefined);assert.equal(pick(3000),"2");
  seen.add("2");assert.equal(pick(3000),"3");failed.add("3");assert.equal(pick(3000),undefined);assert.equal(pick(6000),"7");
});
test("campaign time and unsafe image paths are respected",()=>{
  const start="2026-12-30T06:30:00Z",end="2026-12-30T08:30:00Z";
  const item=banner(1,0,{starts_at:start,ends_at:end});
  const pick=(item,now)=>pickPromotion([item],0,Date.parse(now),()=>false,new Set());
  assert.equal(pick(item,"2026-12-30T06:29:59Z"),null);
  assert.equal(pick(item,start).id,"1");assert.equal(pick(item,end),null);
  assert.equal(pick({...item,image_url:"https://evil.example/p.png"},start),null);
  assert.equal(toIstInput(start),"2026-12-30T12:00");
  assert.equal(safePromotionLink("javascript:alert(1)"),"");
});
test("each banner has independent session ID and legacy homepage is respected",async()=>{
  const cookie=new Map(),session=new Map();
  globalThis.document={get cookie(){return [...cookie].map(([k,v])=>k+"="+v).join("; ");},set cookie(raw){const [k,v]=raw.split(";")[0].split("=");cookie.set(k,v);}};
  globalThis.sessionStorage={getItem:k=>session.get(k)||null,setItem:(k,v)=>session.set(k,v)};
  Object.defineProperty(globalThis,"location",{value:{protocol:"https:"},configurable:true});
  const m=await import("../src/utils/promotionSession.js?first");
  m.markPromotionSeen("2");
  assert.equal(m.hasSeenPromotion("2"),true);assert.equal(m.hasSeenPromotion("3"),false);
  session.clear();
  const tab=await import("../src/utils/promotionSession.js?tab");
  assert.equal(tab.hasSeenPromotion("2"),true);
  cookie.set("vib_home_promo_seen","1");assert.equal(tab.hasSeenPromotion("1"),true);
  cookie.clear();session.clear();
  const fresh=await import("../src/utils/promotionSession.js?new");assert.equal(fresh.hasSeenPromotion("2"),false);
  delete globalThis.document;delete globalThis.sessionStorage;delete globalThis.location;
});