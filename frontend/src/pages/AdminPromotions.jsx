import { useCallback,useEffect,useRef,useState } from "react";
import Navbar from "../components/Navbar";
import useAdminPermissions from "../hooks/useAdminPermissions";
import { apiRequest } from "../services/api";
import { safePromotionLink,toIstInput } from "../utils/promotionSession";
import "./AdminPromotions.css";

const PAGES=[["home","Homepage"],["about","About Us"],["products","Product listing"],["product_detail","All product detail pages"],["specific_product","Specific product page"],["contact","Contact"]];
const pageLabel=key=>PAGES.find(([k])=>k===key)?.[1]||key;
const fresh=()=>({name:"",page_target:"home",target_path:"",delay_seconds:"3",starts_at:"",ends_at:"",enabled:false,alt_text:"",target_url:"",revision:""});
const formFor=p=>({...p,delay_seconds:String(p.delay_seconds),starts_at:toIstInput(p.starts_at),ends_at:toIstInput(p.ends_at)});
const LIMIT=2*1024*1024;
const dateLabel=v=>v?new Date(v).toLocaleString("en-IN",{timeZone:"Asia/Kolkata",dateStyle:"medium",timeStyle:"short"}):"Anytime";
export default function AdminPromotions(){
  const {can}=useAdminPermissions(),canEdit=can("promotions","edit");
  const [items,setItems]=useState([]),[selected,setSelected]=useState(null),[form,setForm]=useState(fresh);
  const [file,setFile]=useState(null),[preview,setPreview]=useState(""),[broken,setBroken]=useState(false),[loading,setLoading]=useState(true);
  const [saving,setSaving]=useState(false),[error,setError]=useState(""),[notice,setNotice]=useState(""),[filter,setFilter]=useState("all");
  const input=useRef(null),busy=useRef(false);
  const change=(key,value)=>setForm(prev=>({...prev,[key]:value,...(key==="page_target"&&value!=="specific_product"?{target_path:""}:{})}));
  const choose=p=>{
    setSelected(p);setForm(p?formFor(p):fresh());setFile(null);setBroken(false);setError("");setNotice("");
    if(input.current)input.current.value="";
  };
  const load=useCallback(async()=>{
    setLoading(true);setError("");
    try{const data=await apiRequest("/admin/promotions/banners",{cache:"no-store"});setItems(Array.isArray(data.promotions)?data.promotions:[]);}
    catch(e){setError(e.message||"Unable to load banners.");}finally{setLoading(false);}
  },[]);
  useEffect(()=>{load();},[load]);
  useEffect(()=>{if(!file){setPreview("");return;}const url=URL.createObjectURL(file);setPreview(url);return ()=>URL.revokeObjectURL(url);},[file]);
  const pick=e=>{
    const f=e.target.files?.[0];if(!f)return;
    if(!["image/jpeg","image/png","image/webp"].includes(f.type)||f.size>LIMIT||!f.size){setError("Select a JPG, PNG or WebP banner, 2 MB maximum.");e.target.value="";return;}
    setFile(f);setBroken(false);setError("");
  };
  const save=async e=>{
    e.preventDefault();if(!canEdit||busy.current||loading)return;
    setError("");setNotice("");
    if(!form.name.trim()||!form.alt_text.trim())return setError("Name and banner description are required.");
    if(form.delay_seconds===""||!Number.isInteger(Number(form.delay_seconds))||Number(form.delay_seconds)<0||Number(form.delay_seconds)>300)return setError("Delay must be 0 to 300 seconds.");
    if(form.page_target==="specific_product"&&!/^\/products\/[a-zA-Z0-9_-]{1,100}$/.test(form.target_path))return setError("Enter a product path such as /products/12.");
    if(form.starts_at&&form.ends_at&&form.starts_at>=form.ends_at)return setError("End time must be after start time.");
    if(form.target_url.trim()&&!safePromotionLink(form.target_url.trim()))return setError("Use a website path or HTTPS URL.");
    if(form.enabled&&!file&&!selected?.has_image)return setError("Upload an image before enabling the banner.");
    if(file&&broken)return setError("The selected image cannot be displayed.");
    busy.current=true;setSaving(true);
    const data=new FormData();
    for(const key of ["name","page_target","target_path","delay_seconds","starts_at","ends_at","alt_text","target_url"]) data.append(key,String(form[key]).trim());
    data.append("enabled",form.enabled?"1":"0");if(selected)data.append("revision",selected.revision);if(file)data.append("banner",file);
    try{
      const result=await apiRequest("/admin/promotions/banners"+(selected?"/"+selected.id:""),{method:selected?"PUT":"POST",body:data});
      if(!result.promotion)throw new Error("Unexpected response. Reload the banner list.");
      choose(result.promotion);setNotice("Banner saved successfully.");await load();
    }catch(err){setError(err.message||"Unable to save banner.");}finally{busy.current=false;setSaving(false);}
  };
  const remove=async()=>{
    if(!selected||!canEdit||busy.current||!window.confirm("Remove this banner and its uploaded image?"))return;
    busy.current=true;setSaving(true);setError("");setNotice("");
    try{
      await apiRequest("/admin/promotions/banners/"+selected.id,{method:"DELETE",body:JSON.stringify({revision:selected.revision})});
      choose(null);setNotice("Banner removed.");await load();
    }catch(err){setError(err.message||"Unable to remove banner.");}finally{busy.current=false;setSaving(false);}
  };
  const previewUrl=file?preview:selected?.image_url,disabled=!canEdit||saving||loading;
  return <><Navbar admin/><main className="vib-promotions-admin">
    <header className="vib-pa-heading"><div><h1>Page promotions</h1><p>Set a separate banner, delay and schedule for each page.</p></div><div className="vib-pa-actions"><button type="button" className="vib-pa-secondary" disabled={saving||loading} onClick={()=>{choose(null);load();}}>Reload list</button><button type="button" className="vib-pa-save" disabled={!canEdit||saving} onClick={()=>choose(null)}>+ Add banner</button></div></header>
    {error&&<div className="vib-pa-message error" role="alert">{error}</div>}{notice&&<div className="vib-pa-message success" role="status">{notice}</div>}
    <section className="vib-pa-card vib-pa-list">
      <div className="vib-pa-status"><h2>Saved banners ({items.length})</h2><select aria-label="Filter by page" value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">All pages</option>{PAGES.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></div>
      {loading?<p>Loading banners…</p>:<div className="vib-pa-table-scroll"><table><thead><tr><th>Banner</th><th>Page</th><th>Delay</th><th>Schedule (IST)</th><th>Status</th><th>Action</th></tr></thead><tbody>
      {items.filter(p=>filter==="all"||p.page_target===filter).map(p=><tr key={p.id} className={selected?.id===p.id?"selected":""}><td><div className="vib-pa-banner-cell">{p.image_url&&<img src={p.image_url} alt="" loading="lazy"/>}<strong>{p.name}</strong></div></td><td>{pageLabel(p.page_target)}{p.target_path&&<small>{p.target_path}</small>}</td><td>{p.delay_seconds}s</td><td>{dateLabel(p.starts_at)}<small>to {p.ends_at?dateLabel(p.ends_at):"No end"}</small></td><td><span className={"vib-pa-badge "+(p.status==="live"?"active":"")}>{p.status}</span></td><td><button className="vib-pa-secondary" disabled={saving} onClick={()=>choose(p)}>{canEdit?"Edit":"View"}</button></td></tr>)}
      {!items.some(p=>filter==="all"||p.page_target===filter)&&<tr><td colSpan={6}>No banners for this page.</td></tr>}
      </tbody></table></div>}
    </section>
    <div className="vib-pa-grid"><form className="vib-pa-card" onSubmit={save}>
      <div className="vib-pa-status"><h2>{selected?"Edit banner":"New banner"}</h2><span className={"vib-pa-badge "+(selected?.status==="live"?"active":"")}>{selected?.status||"Draft"}</span></div>
      <fieldset className="vib-pa-fields" disabled={disabled}>
        <label className="vib-pa-toggle"><input type="checkbox" checked={form.enabled} onChange={e=>change("enabled",e.target.checked)}/>Enable banner</label>
        <label htmlFor="pa-name">Banner name</label><input id="pa-name" required maxLength={100} value={form.name} onChange={e=>change("name",e.target.value)} placeholder="Make in India launch"/>
        <label htmlFor="pa-page">Display page</label><select id="pa-page" value={form.page_target} onChange={e=>change("page_target",e.target.value)}>{PAGES.map(([k,v])=><option key={k} value={k}>{v}</option>)}</select>
        {form.page_target==="specific_product"&&<><label htmlFor="pa-path">Product page path</label><input id="pa-path" required placeholder="/products/12" value={form.target_path} onChange={e=>change("target_path",e.target.value)}/></>}
        <label htmlFor="pa-delay">Display delay (seconds)</label><input id="pa-delay" type="number" min={0} max={300} step={1} required value={form.delay_seconds} onChange={e=>change("delay_seconds",e.target.value)}/>
        <small>Measured after entering the page. Banners with the same delay appear in ID order.</small>
        <div className="vib-pa-time-grid"><div><label htmlFor="pa-start">Start date and time (IST)</label><input id="pa-start" type="datetime-local" value={form.starts_at} onChange={e=>change("starts_at",e.target.value)}/></div><div><label htmlFor="pa-end">End date and time (IST)</label><input id="pa-end" type="datetime-local" value={form.ends_at} onChange={e=>change("ends_at",e.target.value)}/></div></div>
        <small>Leave blank for no start or end restriction. Times use Asia/Kolkata (UTC+05:30).</small>
        <label htmlFor="pa-file">Banner image</label><input id="pa-file" ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={pick}/><small>PNG, JPG or WebP; maximum 2 MB.</small>
        {file&&<button type="button" className="vib-pa-secondary" onClick={()=>{setFile(null);setBroken(false);if(input.current)input.current.value="";}}>Cancel new image</button>}
        <label htmlFor="pa-alt">Banner description</label><input id="pa-alt" maxLength={180} required value={form.alt_text} onChange={e=>change("alt_text",e.target.value)}/>
        <label htmlFor="pa-link">Destination link (optional)</label><input id="pa-link" maxLength={1000} placeholder="/products" value={form.target_url} onChange={e=>change("target_url",e.target.value)}/>
        <button className="vib-pa-save" type="submit">{saving?"Saving…":"Save banner"}</button>
        {selected&&<button className="vib-pa-secondary vib-pa-danger" type="button" onClick={remove}>Remove banner</button>}
      </fieldset>
    </form><section className="vib-pa-card"><div className="vib-pa-status"><h2>Banner preview</h2><span className="vib-pa-badge">{form.enabled?"Enabled in editor":"Disabled in editor"}</span></div><div className="vib-pa-preview">{previewUrl?<div className="vib-pa-preview-image"><img src={previewUrl} alt={form.alt_text||"Banner preview"} onLoad={()=>setBroken(false)} onError={()=>setBroken(true)}/><span className="vib-pa-preview-close" aria-hidden="true">×</span></div>:<p>Upload a banner image to preview it here.</p>}</div>{broken&&<p role="alert">Image could not be displayed.</p>}<small>Each banner displays once per browser session. If several are due, they appear sequentially. Test in a fresh private session.</small></section></div>
  </main></>;
}
