import test from "node:test";
import assert from "node:assert/strict";
import {safeHeroLink,visibleSlides,nextSlideId,toIstInput} from "../src/utils/homepageBanners.js";
const rev="00000000-0000-0000-0000-000000000001";
const slide=(id,extra={})=>({id,revision:rev,headline:"Printer",alt_text:"Printer",target_url:"/products/12",duration_seconds:6,image_url:`/api/homepage-banners/${id}/image/${rev}`,starts_at:null,ends_at:null,...extra});
test("only three eligible slots, ordered and unique",()=>{
 const items=[slide(3),slide(2),slide(1),slide(2),slide(4)];
 assert.deepEqual(visibleSlides(items).map(x=>x.id),[1,2,3]);
 assert.deepEqual(visibleSlides(items,new Set(["2:"+rev])).map(x=>x.id),[1,3]);
});
test("carousel wraps in both directions and handles disabled/empty list",()=>{
 const slides=[slide(1),slide(3)];
 assert.equal(nextSlideId(slides,1),3);assert.equal(nextSlideId(slides,3),1);
 assert.equal(nextSlideId(slides,1,-1),3);assert.equal(nextSlideId([],1),null);
 assert.equal(nextSlideId(slides,2),1);
});
test("links, schedule and versioned image validation",()=>{
 assert.equal(safeHeroLink("/products/12"),"/products/12");
 assert.equal(safeHeroLink("https://vibrantinfotech.com/products/12"),"https://vibrantinfotech.com/products/12");
 for(const link of ["javascript:alert(1)","//example.com","http://example.com","/\\example.com"])assert.equal(safeHeroLink(link),"");
 const start="2026-12-30T06:30:00Z",ends="2026-12-30T08:30:00Z",item=slide(1,{starts_at:start,ends_at:ends});
 assert.equal(visibleSlides([item],new Set(),Date.parse(start)-1).length,0);
 assert.equal(visibleSlides([item],new Set(),Date.parse(start)).length,1);
 assert.equal(visibleSlides([item],new Set(),Date.parse(ends)).length,0);
 assert.equal(visibleSlides([slide(1,{image_url:"https://example.com/image.png"})]).length,0);
 assert.equal(toIstInput(start),"2026-12-30T12:00");
});

test("built-in illustrations may be published without an uploaded image",()=>{
  assert.equal(visibleSlides([slide(1,{art:"printer",alt_text:"",image_url:null})]).length,1);
  assert.equal(visibleSlides([slide(1,{art:"image",alt_text:"",image_url:null})]).length,0);
  assert.equal(visibleSlides([slide(1,{art:"unknown"})]).length,0);
});
