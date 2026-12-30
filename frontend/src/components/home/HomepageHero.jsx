import { useEffect,useState } from "react";
import { ChevronLeft,ChevronRight,Pause,Play } from "lucide-react";
import HeroSection from "./HeroSection";
import HeroBannerCard from "./HeroBannerCard";
import { visibleSlides,nextSlideId } from "../../utils/homepageBanners";
import "./HomepageHero.css";

export default function HomepageHero(props){
  const [banners,setBanners]=useState([]),[failed,setFailed]=useState(new Set()),[current,setCurrent]=useState(null);
  const [hover,setHover]=useState(false),[focus,setFocus]=useState(false),[paused,setPaused]=useState(()=>typeof window!=="undefined"&&!!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
  const [hidden,setHidden]=useState(()=>typeof document!=="undefined"&&document.hidden),[now,setNow]=useState(Date.now());
  useEffect(()=>{
    let stopped=false,busy=false;
    const controller=new AbortController();
    const load=async()=>{if(stopped||busy||document.hidden)return;busy=true;
      try{const response=await fetch("/api/homepage-banners",{cache:"no-store",signal:controller.signal});
        if(!response.ok)return;
        const data=await response.json();
        if(!stopped){setBanners(Array.isArray(data.banners)?data.banners:[]);setNow(Date.now());}
      }catch{}finally{busy=false;}
    };
    const visibility=()=>{setHidden(document.hidden);if(!document.hidden)load();};
    const preference=window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const reduce=e=>{if(e.matches)setPaused(true);};
    load();const poll=setInterval(load,30000),clock=setInterval(()=>setNow(Date.now()),1000);
    document.addEventListener("visibilitychange",visibility);preference?.addEventListener?.("change",reduce);
    return()=>{stopped=true;controller.abort();clearInterval(poll);clearInterval(clock);document.removeEventListener("visibilitychange",visibility);preference?.removeEventListener?.("change",reduce);};
  },[]);
  const slides=visibleSlides(banners,failed,now);
  const enabledIds=slides.map(b=>b.id).join(",");
  const active=slides.find(b=>b.id===current)||slides[0];
  const canAuto=slides.length>1&&!hover&&!focus&&!paused&&!hidden;
  useEffect(()=>{
    if(!canAuto||!active)return;
    const timer=setTimeout(()=>setCurrent(nextSlideId(slides,active.id)),active.duration_seconds*1000);
    return()=>clearTimeout(timer);
  // Stable ID string avoids resetting the timer on every schedule clock update.
  },[canAuto,active?.id,active?.revision,active?.duration_seconds,enabledIds]);
  const navigate=step=>{if(active)setCurrent(nextSlideId(slides,active.id,step));};
  if(!active)return <HeroSection {...props}/>;
  return <section className="vib-home-hero-wrap" aria-label="Featured product banners">
    <div className="vib-home-hero" onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
      onFocusCapture={()=>setFocus(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setFocus(false);}}>
      <div className="vib-hero-slides" aria-live={canAuto?"off":"polite"}>
        {slides.map(b=><div key={b.id+":"+b.revision} className={"vib-hero-link"+(b.id===active.id?" is-active":"")}
          aria-hidden={b.id!==active.id} aria-roledescription="slide" aria-label={"Slide "+b.id}>
          <HeroBannerCard banner={b} active={b.id===active.id} onImageError={()=>setFailed(old=>new Set([...old,b.id+":"+b.revision]))}/>
        </div>)}
      </div>
      {slides.length>1&&<div className="vib-hero-controls">
        <button type="button" aria-label="Previous banner" onClick={()=>navigate(-1)}><ChevronLeft size={20}/></button>
        <div className="vib-hero-dots" role="group" aria-label="Select banner">{slides.map(b=><button key={b.id} type="button" aria-label={"Show banner "+b.id} aria-current={b.id===active.id} onClick={()=>setCurrent(b.id)} className={b.id===active.id?"is-active":""}/>)}</div>
        <button type="button" aria-label="Next banner" onClick={()=>navigate(1)}><ChevronRight size={20}/></button>
        <span className="vib-hero-control-separator" aria-hidden="true"/>
        <button type="button" aria-label={paused?"Play carousel":"Pause carousel"} onClick={()=>setPaused(v=>!v)}>{paused?<Play size={17}/>:<Pause size={17}/>}</button>
      </div>}
    </div>
  </section>;
}
