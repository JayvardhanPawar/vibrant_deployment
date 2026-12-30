import {
  ChevronRight, Sparkles, Gauge, Wifi, Copy, Layers, Printer, ShieldCheck,
  Zap, Plug, Truck, Headphones, BadgeCheck, Droplets, Cable, Wrench, PackageCheck
} from "lucide-react";
import { safeHeroLink } from "../../utils/homepageBanners";
import "./HeroSection.css";
import "./HeroBannerCard.css";

const icons = {speed:Gauge,wifi:Wifi,duplex:Copy,paper:Layers,printer:Printer,quality:ShieldCheck,
  power:Zap,connectivity:Plug,truck:Truck,support:Headphones,badge:BadgeCheck,droplets:Droplets,cable:Cable,wrench:Wrench,package:PackageCheck};

// Same illustrations as the existing static hero.
function Art({ type }) {
  if (type === "toner") return <div className="hero-toner"><span className="hero-cart c1"/><span className="hero-cart c2"/><span className="hero-cart c3"/><div className="hero-printer-base"/></div>;
  if (type === "paper") return <div className="hero-paper-stack"><span className="hero-sheet s1"/><span className="hero-sheet s2"/><span className="hero-sheet s3"/><span className="hero-sheet s4"><i/><i/><i/><i/></span><span className="hero-clip"/><div className="hero-printer-base"/></div>;
  return <div className="hero-printer"><div className="hero-printer-top"/><div className="hero-printer-panel"><span/><span/><span/></div><div className="hero-printer-slot"/><div className="hero-printer-paper"><i/><i/><i/><i/><i/></div><div className="hero-printer-base"/></div>;
}

export default function HeroBannerCard({banner,imageUrl,onImageError,preview=false,active=true}){
  const specs=(Array.isArray(banner.specs)?banner.specs:[]).filter(s=>s?.value||s?.label).slice(0,3);
  const points=(Array.isArray(banner.points)?banner.points:[]).filter(p=>p?.text).slice(0,2);
  const tags=Array.isArray(banner.tags)?banner.tags:[];
  const art=banner.art||"image", url=imageUrl??banner.image_url;
  const primary=safeHeroLink(banner.target_url), secondary=safeHeroLink(banner.secondary_url);
  return <div className={"store-hero-wrap vib-hero-design"+(preview?" vib-hero-design-preview":"")}>
    <article className="store-hero is-active vib-hero-static-card">
      <div className="hero-bg-dots" aria-hidden="true"/>
      <div className="hero-bg-circle" aria-hidden="true"/>
      {!preview&&primary&&<a className="vib-hero-full-link" tabIndex={active?0:-1} href={primary}
        aria-label={[banner.headline,banner.highlight,banner.button_label].filter(Boolean).join(" — ")}/>}
      <div className="store-hero-copy">
        {banner.brand&&<span className="store-eyebrow"><Sparkles size={13} aria-hidden="true"/> {banner.brand}</span>}
        <h2 className="store-hero-title">{banner.headline||(preview?"Main headline":"")}{banner.highlight&&<><br/><span>{banner.highlight}</span></>}</h2>
        {banner.subtitle&&<p>{banner.subtitle}</p>}
        {(banner.button_label||banner.secondary_label)&&<div className="store-hero-actions">
          {banner.button_label&&<span className="store-primary-btn">{banner.button_label}<ChevronRight size={17} aria-hidden="true"/></span>}
          {banner.secondary_label&&(preview?<span className="store-secondary-btn">{banner.secondary_label}</span>:secondary&&
            <a className="store-secondary-btn vib-hero-secondary-link" tabIndex={active?0:-1} href={secondary}>{banner.secondary_label}</a>)}
        </div>}
        {!!specs.length&&<ul className="store-hero-highlights" style={{gridTemplateColumns:"repeat("+specs.length+", minmax(0, 1fr))"}}>
          {specs.map((s,i)=>{const Icon=icons[s.icon]||ShieldCheck;return <li key={i}><Icon size={20} aria-hidden="true"/>{s.value&&<strong>{s.value}</strong>}{s.label&&<span>{s.label}</span>}</li>;})}
        </ul>}
        {!!points.length&&<div className="store-hero-points">{points.map((p,i)=>{const Icon=icons[p.icon]||ShieldCheck;return <span key={i}><Icon size={16} aria-hidden="true"/> {p.text}</span>;})}</div>}
      </div>
      <div className="store-hero-art">
        <div className="hero-art-disc" aria-hidden="true"/>
        <div className="hero-art-ring" aria-hidden="true"/>
        {art==="image"?(url?<img className="vib-hero-product-image" src={url} alt={banner.alt_text||"Product image"} onError={onImageError} draggable={false} decoding="async"/>:
          <div className="vib-hero-empty-image"><Printer size={60} strokeWidth={1.2}/><span>Upload product image</span></div>):
          <div className="hero-printer-stage" aria-hidden="true"><Art type={art}/></div>}
        {art!=="image"&&<div className="hero-ink" aria-hidden="true"><span className="ink-c"/><span className="ink-m"/><span className="ink-y"/><span className="ink-k"/></div>}
        {tags[0]&&<div className="hero-art-tag hero-tag-top">{tags[0]}</div>}
        {tags[1]&&<div className="hero-art-tag hero-tag-bottom">{tags[1]}</div>}
      </div>
    </article>
  </div>;
}
