import { useEffect, useState } from "react";
import {
  ChevronLeft, ChevronRight, Pause, Play, Sparkles,
  ShieldCheck, PackageCheck, Truck, Headphones, BadgeCheck, Droplets,
  Printer, FileText, Cable, Wrench
} from "lucide-react";
import "./HeroSection.css";

/* ================= Fallback slides — edit this data later =================
   art: "printer" | "toner" | "paper"  (built-in illustrations)
   category values are passed to onChooseCategory(), so they must match your
   real category names. "Accessories" below is a placeholder — change it.     */
const SLIDES = [
  {
    id: "printers",
    art: "printer",
    eyebrow: "Your complete printing destination",
    headline: "Everything for",
    highlight: "better printing.",
    text: "Discover reliable printers, genuine consumables and essential accessories for home, office and business.",
    primary: { label: "Explore printers", category: "Printers" },
    secondary: { label: "Shop supplies", category: "Ink & Toner" },
    highlights: [
      { icon: ShieldCheck, title: "Genuine products", text: "Original printers & consumables" },
      { icon: Truck, title: "Reliable delivery", text: "Safely packed, sent to your door" },
      { icon: Headphones, title: "Helpful support", text: "Get help choosing the right fit" }
    ],
    points: [
      { icon: ShieldCheck, text: "Quality products" },
      { icon: PackageCheck, text: "Wide selection" }
    ],
    tags: ["PRINT SMART", "HOME · OFFICE · BUSINESS"]
  },
  {
    id: "supplies",
    art: "toner",
    eyebrow: "Genuine ink & toner",
    headline: "Never run out of",
    highlight: "ink & toner.",
    text: "Original and compatible cartridges matched to your printer model, so every page comes out sharp.",
    primary: { label: "Shop ink & toner", category: "Ink & Toner" },
    secondary: { label: "Explore printers", category: "Printers" },
    highlights: [
      { icon: BadgeCheck, title: "Right match", text: "Cartridges for your exact model" },
      { icon: Droplets, title: "Sharp prints", text: "Rich colour and crisp black text" },
      { icon: Truck, title: "Quick restock", text: "Keep your office printing" }
    ],
    points: [
      { icon: ShieldCheck, text: "Quality assured" },
      { icon: PackageCheck, text: "Well packed" }
    ],
    tags: ["REFILL READY", "INK · TONER · CARTRIDGES"]
  },
  {
    id: "accessories",
    art: "paper",
    eyebrow: "Essentials & accessories",
    headline: "Complete your",
    highlight: "print setup.",
    text: "Paper, cables and everyday add-ons that keep your printer running smoothly.",
    primary: { label: "Shop accessories", category: "Accessories" },
    secondary: { label: "Explore printers", category: "Printers" },
    highlights: [
      { icon: FileText, title: "Paper & media", text: "For everyday and photo printing" },
      { icon: Cable, title: "Cables & adapters", text: "Easy, reliable connections" },
      { icon: Wrench, title: "Handy add-ons", text: "Small things that matter" }
    ],
    points: [
      { icon: PackageCheck, text: "Wide selection" },
      { icon: Headphones, text: "Friendly help" }
    ],
    tags: ["ALL YOU NEED", "PAPER · CABLES · MORE"]
  }
];

const AUTOPLAY_MS = 6000;

function Art({ type }) {
  if (type === "toner") {
    return (
      <div className="hero-toner">
        <span className="hero-cart c1" /><span className="hero-cart c2" /><span className="hero-cart c3" />
        <div className="hero-printer-base" />
      </div>
    );
  }
  if (type === "paper") {
    return (
      <div className="hero-paper-stack">
        <span className="hero-sheet s1" /><span className="hero-sheet s2" /><span className="hero-sheet s3" />
        <span className="hero-sheet s4"><i /><i /><i /><i /></span>
        <span className="hero-clip" />
        <div className="hero-printer-base" />
      </div>
    );
  }
  return (
    <div className="hero-printer">
      <div className="hero-printer-top" />
      <div className="hero-printer-panel"><span /><span /><span /></div>
      <div className="hero-printer-slot" />
      <div className="hero-printer-paper"><i /><i /><i /><i /><i /></div>
      <div className="hero-printer-base" />
    </div>
  );
}

export default function HeroSection({ onChooseCategory }) {
  const [current, setCurrent] = useState(0);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [paused, setPaused] = useState(
    () => typeof window !== "undefined" && !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );

  const choose = (name) => onChooseCategory?.(name);
  const go = (step) => setCurrent((i) => (i + step + SLIDES.length) % SLIDES.length);
  const auto = !hover && !focus && !paused;

  useEffect(() => {
    if (!auto) return;
    const timer = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(timer);
  }, [auto, current]);

  // Subtle mouse parallax for the illustration (desktop only, no re-renders)
  const handleMove = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const resetMove = (e) => {
    e.currentTarget.style.setProperty("--mx", 0);
    e.currentTarget.style.setProperty("--my", 0);
  };

  return (
    <section className="store-hero-wrap" aria-label="Welcome">
      <div
        className="store-hero-frame"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocusCapture={() => setFocus(true)}
        onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }}
      >
        <div className="store-hero-slides" aria-live={auto ? "off" : "polite"}>
          {SLIDES.map((s, i) => (
            <article
              key={s.id}
              className={"store-hero" + (i === current ? " is-active" : "")}
              aria-hidden={i !== current}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${SLIDES.length}`}
            >
              <div className="hero-bg-dots" aria-hidden="true" />
              <div className="hero-bg-circle" aria-hidden="true" />

              <div className="store-hero-copy">
                <span className="store-eyebrow hero-reveal" style={{ "--d": "0ms" }}>
                  <Sparkles size={13} /> {s.eyebrow}
                </span>

                {i === 0 ? (
                  <h1 className="hero-reveal" style={{ "--d": "100ms" }}>
                    {s.headline}<span>{s.highlight}</span>
                  </h1>
                ) : (
                  <h2 className="store-hero-title hero-reveal" style={{ "--d": "100ms" }}>
                    {s.headline}<span>{s.highlight}</span>
                  </h2>
                )}

                <p className="hero-reveal" style={{ "--d": "200ms" }}>{s.text}</p>

                <div className="store-hero-actions hero-reveal" style={{ "--d": "300ms" }}>
                  <button type="button" className="store-primary-btn" onClick={() => choose(s.primary.category)}>
                    <span>{s.primary.label}</span>
                    <ChevronRight size={17} />
                  </button>
                  <button type="button" className="store-secondary-btn" onClick={() => choose(s.secondary.category)}>
                    {s.secondary.label}
                  </button>
                </div>

                <ul className="store-hero-highlights hero-reveal" style={{ "--d": "400ms" }}>
                  {s.highlights.map(({ icon: Icon, title, text }) => (
                    <li key={title}>
                      <Icon size={20} aria-hidden="true" />
                      <strong>{title}</strong>
                      <span>{text}</span>
                    </li>
                  ))}
                </ul>

                <div className="store-hero-points hero-reveal" style={{ "--d": "500ms" }}>
                  {s.points.map(({ icon: Icon, text }) => (
                    <span key={text}><Icon size={16} aria-hidden="true" /> {text}</span>
                  ))}
                </div>
              </div>

              <div className="store-hero-art" onMouseMove={handleMove} onMouseLeave={resetMove} aria-hidden="true">
                <div className="hero-art-disc" />
                <div className="hero-art-ring" />
                <div className="hero-printer-stage"><Art type={s.art} /></div>
                <div className="hero-ink">
                  <span className="ink-c" /><span className="ink-m" /><span className="ink-y" /><span className="ink-k" />
                </div>
                <div className="hero-art-tag hero-tag-top">{s.tags[0]}</div>
                <div className="hero-art-tag hero-tag-bottom">{s.tags[1]}</div>
              </div>
            </article>
          ))}
        </div>

        <div className="store-hero-controls">
          <button type="button" aria-label="Previous slide" onClick={() => go(-1)}><ChevronLeft size={20} /></button>
          <div className="store-hero-dots" role="group" aria-label="Select slide">
            {SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === current}
                className={i === current ? "is-active" : ""}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <button type="button" aria-label="Next slide" onClick={() => go(1)}><ChevronRight size={20} /></button>
          <span className="store-hero-sep" aria-hidden="true" />
          <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused((v) => !v)}>
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
      </div>
    </section>
  );
}