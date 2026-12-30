import { useCallback,useEffect,useRef,useState } from "react";
import Navbar from "../components/Navbar";
import useAdminPermissions from "../hooks/useAdminPermissions";
import { apiRequest } from "../services/api";
import HeroBannerCard from "../components/home/HeroBannerCard";
import { HERO_SPEC_ICONS,HERO_ART_TYPES,safeHeroLink,toIstInput } from "../utils/homepageBanners";
import "./AdminHomepageBanners.css";

const MAX_IMAGE=2*1024*1024;
const emptySpec=()=>({icon:"speed",value:"",label:""});
const asForm=b=>({...b,art:b.art||"image",points:[...(b.points||[])],tags:[b.tags?.[0]||"",b.tags?.[1]||""],secondary_label:b.secondary_label||"",secondary_url:b.secondary_url||"",starts_at:toIstInput(b.starts_at),ends_at:toIstInput(b.ends_at),duration_seconds:String(b.duration_seconds),specs:[...(b.specs||[])]});
const labels={live:"Live",disabled:"Disabled",scheduled:"Scheduled",ended:"Ended"};
export default function AdminHomepageBanners(){
  const {can}=useAdminPermissions(),canEdit=can("homepage_banners","edit");
  const [banners,setBanners]=useState([]),[slot,setSlot]=useState(1),[form,setForm]=useState(null),[file,setFile]=useState(null),[preview,setPreview]=useState("");
  const [loading,setLoading]=useState(true),[saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[broken,setBroken]=useState(false);
  const inputRef=useRef(null),savingRef=useRef(false),loadRef=useRef(null);
  const select=useCallback(b=>{
    setSlot(b.id);setForm(asForm(b));setFile(null);setBroken(false);setError("");setNotice("");
    if(inputRef.current)inputRef.current.value="";
  },[]);
  const load=useCallback(async(id=1)=>{
    loadRef.current?.abort();const controller=new AbortController();loadRef.current=controller;
    setLoading(true);setError("");setNotice("");
    try{
      const data=await apiRequest("/admin/homepage-banners",{signal:controller.signal,cache:"no-store"});
      if(controller.signal.aborted)return;
      const list=(Array.isArray(data.banners)?data.banners:[]).filter(b=>[1,2,3].includes(b.id)).sort((a,b)=>a.id-b.id);
      setBanners(list);
      if(list.length!==3){setForm(null);setError("Three slide slots are not initialized. Run migration 010-homepage-banners.sql.");return;}
      select(list.find(b=>b.id===id)||list[0]);
    }catch(e){if(!controller.signal.aborted){setForm(null);setError(e.message||"Unable to load homepage banners.");}}
    finally{if(!controller.signal.aborted)setLoading(false);}
  },[select]);
  useEffect(()=>{load(1);return()=>loadRef.current?.abort();},[load]);
  useEffect(()=>{
    if(!file){setPreview("");return;}
    const url=URL.createObjectURL(file);setPreview(url);
    return()=>URL.revokeObjectURL(url);
  },[file]);
  const change=(key,value)=>setForm(old=>({...old,[key]:value}));
  const changePoint=(index,key,value)=>setForm(old=>({...old,points:old.points.map((p,i)=>i===index?{...p,[key]:value}:p)}));
  const changeTag=(index,value)=>setForm(old=>({...old,tags:old.tags.map((tag,i)=>i===index?value:tag)}));
  const changeSpec=(index,key,value)=>setForm(old=>({...old,specs:old.specs.map((s,i)=>i===index?{...s,[key]:value}:s)}));
  const pick=e=>{
    const f=e.target.files?.[0];if(!f)return;
    if(!["image/jpeg","image/png","image/webp"].includes(f.type)||!f.size||f.size>MAX_IMAGE){e.target.value="";setError("Choose a PNG, JPG or WebP file up to 2 MB.");return;}
    setFile(f);setBroken(false);setError("");setNotice("");
  };
  const resetFile=()=>{setFile(null);setBroken(false);if(inputRef.current)inputRef.current.value="";};
  const save=async e=>{
    e.preventDefault();if(!form||!canEdit||loading||savingRef.current)return;
    setError("");setNotice("");
    if(form.enabled&&(!form.headline.trim()||(form.art==="image"&&!form.alt_text.trim())||!form.button_label.trim()||!form.target_url.trim()))return setError("Enabled slides need a headline, primary button text and link. Uploaded images also need a description.");
    if(form.enabled&&form.art==="image"&&!file&&!form.has_image)return setError("Upload a product image before enabling this slide.");
    if(form.art==="image"&&file&&broken)return setError("The selected image cannot be previewed. Choose a valid image.");
    if(form.target_url.trim()&&!safeHeroLink(form.target_url.trim()))return setError("Use a website path such as /products/12 or a full HTTPS product link.");
    if(!!form.secondary_label.trim()!==!!form.secondary_url.trim()||(form.secondary_url.trim()&&!safeHeroLink(form.secondary_url.trim())))return setError("Enter both a secondary button label and a valid website path or HTTPS link, or leave both empty.");
    if(form.starts_at&&form.ends_at&&form.starts_at>=form.ends_at)return setError("End time must be after start time.");
    if(!/^\d{1,2}$/.test(form.duration_seconds)||Number(form.duration_seconds)<3||Number(form.duration_seconds)>30)return setError("Slide interval must be between 3 and 30 seconds.");
    const specs=form.specs.filter(s=>s.value.trim()||s.label.trim()).map(s=>({...s,value:s.value.trim(),label:s.label.trim()}));
    const data=new FormData();
    for(const key of ["brand","headline","highlight","subtitle","button_label","target_url","duration_seconds","starts_at","ends_at","alt_text","revision"])data.append(key,String(form[key]??"").trim());
    data.append("enabled",form.enabled?"1":"0");data.append("specs",JSON.stringify({version:1,specs,art:form.art,points:form.points.filter(p=>p.text.trim()).map(p=>({icon:p.icon,text:p.text.trim()})),tags:form.tags.map(t=>t.trim()),secondary_label:form.secondary_label.trim(),secondary_url:form.secondary_url.trim()}));
    if(file&&form.art==="image")data.append("product_image",file);
    savingRef.current=true;setSaving(true);
    try{
      const result=await apiRequest("/admin/homepage-banners/"+slot,{method:"PUT",body:data});
      if(!result.banner)throw Error("Unexpected response. Reload to check the saved slide.");
      setBanners(old=>old.map(b=>b.id===slot?result.banner:b));
      select(result.banner);setNotice("Slide "+slot+" saved.");
    }catch(err){setError(err.message||"Unable to save slide.");}
    finally{savingRef.current=false;setSaving(false);}
  };
  const disabled=!canEdit||loading||saving||!form;
  const selected=banners.find(b=>b.id===slot);
  const previewUrl=file?preview:form?.image_url;
  return <><Navbar admin/><main className="vib-hba">
    <header className="vib-hba-header"><div><h1>Homepage banners</h1><p>Edit each of the three homepage hero slides.</p></div><button className="vib-hba-secondary" type="button" disabled={loading||saving} onClick={()=>load(slot)}>Reload settings</button></header>
    {error&&<div className="vib-hba-message error" role="alert">{error}</div>}{notice&&<div className="vib-hba-message success" role="status">{notice}</div>}
    {!canEdit&&<p className="vib-hba-message">You have view-only permission for homepage banners.</p>}
    <div className="vib-hba-slots" role="group" aria-label="Select a slide">
      {[1,2,3].map(id=>{const b=banners.find(x=>x.id===id);return <button type="button" key={id} disabled={!b||saving||loading} onClick={()=>select(b)} aria-pressed={slot===id} className={"vib-hba-slot"+(slot===id?" selected":"")}>
        <div className="vib-hba-thumb">{b?.art==="image"&&b?.image_url?<img src={b.image_url} alt=""/>:<span>{b?.art&&b.art!=="image"?b.art+" illustration":"Product image"}</span>}</div>
        <div className="vib-hba-slot-copy"><strong>Slide {id}</strong><span>{b?.headline||"Not configured"}</span><small className={"vib-hba-badge "+(b?.status==="live"?"live":"")}>{labels[b?.status]||"Disabled"}</small></div>
      </button>;})}
    </div>
    {loading?<p>Loading homepage banners…</p>:form&&<>
      <section className="vib-hba-card vib-hba-preview-card"><div className="vib-hba-section-heading"><h2>Live preview — Slide {slot}</h2><span className={"vib-hba-badge "+(form.enabled?"live":"")}>{form.enabled?"Enabled in editor":"Disabled in editor"}</span></div>
        <div className="vib-hba-preview"><HeroBannerCard banner={form} imageUrl={previewUrl} onImageError={()=>setBroken(true)} preview/></div>
        <small>Your existing red-and-white hero layout is used for this preview.</small>
        {broken&&<p className="vib-hba-message error">Image preview failed. Choose another image.</p>}
      </section>
      <form className="vib-hba-card" onSubmit={save}>
        <div className="vib-hba-section-heading"><h2>Slide {slot} settings</h2><span className={"vib-hba-badge "+(selected?.status==="live"?"live":"")}>{labels[selected?.status]||"Disabled"}</span></div>
        <fieldset disabled={disabled} className="vib-hba-fieldset">
          <label className="vib-hba-toggle"><input type="checkbox" checked={form.enabled} onChange={e=>change("enabled",e.target.checked)}/> Enable this slide on the homepage</label>
          <div className="vib-hba-grid">
            <label>Eyebrow / small heading<input value={form.brand} maxLength={32} onChange={e=>change("brand",e.target.value)} placeholder="CWC 4500s"/></label>
            <label>Headline<input value={form.headline} maxLength={42} onChange={e=>change("headline",e.target.value)} placeholder="Launching"/></label>
            <label>Highlighted heading<input value={form.highlight} maxLength={32} onChange={e=>change("highlight",e.target.value)} placeholder="Soon"/></label>
            <label>Description<input value={form.subtitle} maxLength={160} onChange={e=>change("subtitle",e.target.value)} placeholder="Next-gen printing solutions"/></label>
            <label>Artwork<select value={form.art} onChange={e=>{change("art",e.target.value);resetFile();}}>{HERO_ART_TYPES.map(([key,name])=><option value={key} key={key}>{name}</option>)}</select></label>
            {form.art==="image"&&<label>Product image<input type="file" ref={inputRef} accept="image/png,image/jpeg,image/webp" onChange={pick}/><small>PNG, JPG or WebP, maximum 2 MB.</small>{file&&<button type="button" className="vib-hba-secondary" onClick={resetFile}>Cancel replacement</button>}</label>}
            {form.art==="image"&&<label>Image description<input value={form.alt_text} maxLength={180} onChange={e=>change("alt_text",e.target.value)} placeholder="CWC printer, front view"/></label>}
            <label>Top image tag<input value={form.tags[0]} maxLength={48} onChange={e=>changeTag(0,e.target.value)} placeholder="PRINT SMART"/></label>
            <label>Bottom image tag<input value={form.tags[1]} maxLength={48} onChange={e=>changeTag(1,e.target.value)} placeholder="HOME · OFFICE · BUSINESS"/></label>
          </div>
          <div className="vib-hba-section-heading vib-hba-spec-heading"><div><h3>Highlights / specifications</h3><small>Up to three cards, each with an icon, heading and description.</small></div><button type="button" className="vib-hba-secondary" disabled={disabled||form.specs.length>=3} onClick={()=>change("specs",[...form.specs,emptySpec()])}>+ Add highlight</button></div>
          {form.specs.length===0&&<p className="vib-hba-empty">No highlights added yet.</p>}
          <div className="vib-hba-spec-grid">{form.specs.map((s,i)=><div className="vib-hba-spec-card" key={i}>
            <div className="vib-hba-spec-top"><strong>Highlight {i+1}</strong><button type="button" className="vib-hba-text-button" onClick={()=>change("specs",form.specs.filter((_,index)=>index!==i))}>Remove</button></div>
            <label>Icon<select value={s.icon} onChange={e=>changeSpec(i,"icon",e.target.value)}>{HERO_SPEC_ICONS.map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></label>
            <label>Heading / value<input value={s.value} maxLength={26} onChange={e=>changeSpec(i,"value",e.target.value)} placeholder="40 ppm"/></label>
            <label>Description<input value={s.label} maxLength={34} onChange={e=>changeSpec(i,"label",e.target.value)} placeholder="Print speed"/></label>
          </div>)}</div>
          <div className="vib-hba-section-heading vib-hba-spec-heading"><div><h3>Trust points</h3><small>Up to two short points beneath the highlights.</small></div><button type="button" className="vib-hba-secondary" disabled={disabled||form.points.length>=2} onClick={()=>change("points",[...form.points,{icon:"quality",text:""}])}>+ Add point</button></div>
          <div className="vib-hba-grid">{form.points.map((point,i)=><div className="vib-hba-spec-card" key={i}>
            <div className="vib-hba-spec-top"><strong>Point {i+1}</strong><button type="button" className="vib-hba-text-button" onClick={()=>change("points",form.points.filter((_,index)=>index!==i))}>Remove</button></div>
            <label>Icon<select value={point.icon} onChange={e=>changePoint(i,"icon",e.target.value)}>{HERO_SPEC_ICONS.map(([key,name])=><option key={key} value={key}>{name}</option>)}</select></label>
            <label>Text<input value={point.text} maxLength={48} onChange={e=>changePoint(i,"text",e.target.value)} placeholder="Quality products"/></label>
          </div>)}</div>
          <div className="vib-hba-section-heading vib-hba-spec-heading"><h3>Buttons & timing</h3></div>
          <div className="vib-hba-grid">
            <label>Primary button text<input value={form.button_label} maxLength={32} onChange={e=>change("button_label",e.target.value)} placeholder="View product"/></label>
            <label>Primary destination link<input value={form.target_url} maxLength={1000} onChange={e=>change("target_url",e.target.value)} placeholder="/products/12"/><small>The rest of the banner opens this link. The optional secondary button can open a different link.</small></label>
            <label>Secondary button text (optional)<input value={form.secondary_label} maxLength={32} onChange={e=>change("secondary_label",e.target.value)} placeholder="Shop supplies"/></label>
            <label>Secondary destination link (optional)<input value={form.secondary_url} maxLength={1000} onChange={e=>change("secondary_url",e.target.value)} placeholder="/products"/></label>
            <label>Slide interval (seconds)<input type="number" step={1} min={3} max={30} required value={form.duration_seconds} onChange={e=>change("duration_seconds",e.target.value)}/><small>Time before rotating to the next enabled slide.</small></label>
            <label>Start date & time (IST)<input type="datetime-local" value={form.starts_at} onChange={e=>change("starts_at",e.target.value)}/></label>
            <label>End date & time (IST)<input type="datetime-local" value={form.ends_at} onChange={e=>change("ends_at",e.target.value)}/><small>Both schedule dates are optional.</small></label>
          </div>
          <div className="vib-hba-save-row"><button className="vib-hba-primary" type="submit" disabled={disabled}>{saving?"Saving…":"Save slide "+slot}</button></div>
        </fieldset>
      </form>
    </>}
  </main></>;
}
