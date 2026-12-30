import { useEffect,useRef,useState } from "react";
import { useLocation } from "react-router-dom";
import { hasSeenPromotion,markPromotionSeen,safePromotionLink,isPublicPromotionPage,validPromotion,pickPromotion } from "../../utils/promotionSession";
import "./PromotionPopup.css";

function BannerDialog({item,onDone}){
  const dialog=useRef(null),close=useRef(null),done=useRef(false),shown=useRef(false),[ready,setReady]=useState(false);
  const [expired,setExpired]=useState(false);
  const finish=(failed=false)=>{
    if(done.current)return;done.current=true;
    if(dialog.current?.open)dialog.current.close();
    onDone(failed);
  };
  useEffect(()=>{
    const interval=setInterval(()=>{
      if(item.ends_at&&Date.parse(item.ends_at)<=Date.now())setExpired(true);
    },250);
    return ()=>clearInterval(interval);
  },[item.ends_at]);
  useEffect(()=>{if(expired)finish(true);},[expired]); // expiry must close an already visible banner
  useEffect(()=>{
    if(!ready||done.current)return;
    let restore;
    const show=()=>{
      if(shown.current||document.hidden||done.current)return;
      if(hasSeenPromotion(item.id)||(item.ends_at&&Date.parse(item.ends_at)<=Date.now()))return finish(true);
      try{
        if(!dialog.current?.showModal)return finish(true);
        dialog.current.showModal();shown.current=true;markPromotionSeen(item.id);
        const previous=document.body.style.overflow;document.body.style.overflow="hidden";
        restore=()=>{document.body.style.overflow=previous;};
        close.current?.focus({preventScroll:true});
      }catch{finish(true);}
    };
    show();document.addEventListener("visibilitychange",show);
    return ()=>{document.removeEventListener("visibilitychange",show);restore?.();};
  },[ready,item.id,item.ends_at]);
  useEffect(()=>{
    if(ready)return;
    const timeout=setTimeout(()=>finish(true),15000);
    return ()=>clearTimeout(timeout);
  },[ready]);
  const link=safePromotionLink(item.target_url);
  const image=<img className="vib-promotion-image" src={item.image_url} alt={item.alt_text} onLoad={()=>setReady(true)} onError={()=>finish(true)}/>;
  return <dialog ref={dialog} className="vib-promotion-dialog" aria-label={item.alt_text}
    onCancel={e=>{e.preventDefault();finish();}} onClose={()=>finish()}
    onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)finish();}}}>
    <div className="vib-promotion-body">
      {link?<a className="vib-promotion-link" href={link} onClick={()=>finish()}>{image}</a>:image}
      <button ref={close} type="button" aria-label="Close promotion" className="vib-promotion-close" onClick={()=>finish()}>×</button>
    </div>
  </dialog>;
}
function PromotionQueue({pathname}){
  const entered=useRef(Date.now()),failed=useRef(new Set()),[items,setItems]=useState([]),[active,setActive]=useState(null);
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{
    const controller=new AbortController();
    let stopped=false,loading=false;
    const load=async()=>{
      if(stopped||loading||document.hidden)return;loading=true;
      try{
        const response=await fetch("/api/promotions/banners?path="+encodeURIComponent(pathname),{cache:"no-store",signal:controller.signal});
        if(!response.ok)return;
        const data=await response.json();
        if(!stopped)setItems(Array.isArray(data.promotions)?data.promotions.filter(validPromotion):[]);
      }catch{}finally{loading=false;}
    };
    load();
    const refresh=setInterval(load,30000),clock=setInterval(()=>setNow(Date.now()),250);
    document.addEventListener("visibilitychange",load);
    return ()=>{stopped=true;controller.abort();clearInterval(refresh);clearInterval(clock);document.removeEventListener("visibilitychange",load);};
  },[pathname]);
  useEffect(()=>{
    if(active||document.hidden)return;
    const next=pickPromotion(items,entered.current,now,hasSeenPromotion,failed.current);
    if(next)setActive(next);
  },[items,active,now]);
  useEffect(()=>{
    if(active&&!items.some(p=>p.id===active.id&&p.revision===active.revision))setActive(null);
  },[items,active]);
  if(!active)return null;
  return <BannerDialog key={active.id+":"+active.revision} item={active} onDone={broken=>{
    if(broken)failed.current.add(active.id);
    setActive(null);
  }}/>;
}
export default function PromotionPopup(){
  const {pathname}=useLocation();
  return isPublicPromotionPage(pathname)?<PromotionQueue key={pathname} pathname={pathname}/>:null;
}
