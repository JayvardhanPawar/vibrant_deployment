import { useState } from "react";
import { Home, Briefcase, Building2, ArrowRight } from "lucide-react";

const options = [
  {
    id: "home",
    icon: Home,
    label: "Home",
    title: "Inkjet printers",
    text: "A good fit for school work, photos and occasional colour printing.",
    points: ["Lower upfront cost", "Colour and photo printing", "Compact size"],
    query: "inkjet",
  },
  {
    id: "office",
    icon: Briefcase,
    label: "Small office",
    title: "Multifunction printers",
    text: "Print, scan and copy from one machine on a shared desk.",
    points: ["Print, scan and copy", "Saves desk space", "Easy to share"],
    query: "multifunction",
  },
  {
    id: "business",
    icon: Building2,
    label: "Business",
    title: "Laser printers",
    text: "Built for regular, high-volume document printing.",
    points: ["Fast text printing", "Suited to large volumes", "Sharp documents"],
    query: "laser",
  },
];

const css = `
.store-finder {
  max-width: 1240px;
  margin: 0 auto;
  padding: 40px 16px 16px;
}
.store-finder-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  padding: clamp(24px, 4vw, 48px);
  border-radius: 28px;
  background: linear-gradient(135deg, #fff1f2, #ffffff);
  border: 1px solid #f3d3d6;
}
.store-finder h2 {
  margin: 10px 0;
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: #b3121f;
}
.store-finder-intro { margin: 0 0 24px; color: #7c5b5f; line-height: 1.6; }
.store-finder-tabs { display: flex; flex-wrap: wrap; gap: 10px; }
.store-finder-tabs button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  font: 700 14px/1 inherit;
  font-family: inherit;
  color: #b3121f;
  background: #fff;
  border: 1.5px solid #f0b8bd;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.25s, color 0.25s;
}
.store-finder-tabs button[aria-pressed="true"] {
  color: #fff;
  background: #b3121f;
  border-color: #b3121f;
}
.store-finder-result {
  padding: 28px;
  border-radius: 22px;
  color: #fff;
  background: linear-gradient(135deg, #e11d2e, #7a0b14);
  animation: finder-in 0.4s ease both;
}
.store-finder-result h3 { margin: 0 0 8px; font-size: 1.5rem; color: #fff; }
.store-finder-result p { margin: 0 0 16px; line-height: 1.6; opacity: 0.88; }
.store-finder-result ul { margin: 0 0 22px; padding-left: 18px; line-height: 1.9; }
.store-finder-result button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: #b3121f;
  background: #fff;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
}
.store-finder button:focus-visible { outline: 2px solid #e11d2e; outline-offset: 3px; }
.store-finder-result button:focus-visible { outline-color: #fff; }
@keyframes finder-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (max-width: 760px) {
  .store-finder-card { grid-template-columns: 1fr; gap: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .store-finder-result { animation: none; }
}
`;

export default function PrinterFinder({ onFind }) {
  const [selected, setSelected] = useState(options[0]);

  return (
    <section className="store-finder">
      <style>{css}</style>
      <div className="store-finder-card">
        <div>
          <span className="store-eyebrow">PRINTER FINDER</span>
          <h2>Where will you be printing?</h2>
          <p className="store-finder-intro">
            Pick the option closest to you and we'll point you to a printer type.
          </p>
          <div className="store-finder-tabs">
            {options.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  type="button"
                  key={option.id}
                  aria-pressed={selected.id === option.id}
                  onClick={() => setSelected(option)}
                >
                  <Icon size={17} /> {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="store-finder-result" key={selected.id} aria-live="polite">
          <h3>{selected.title}</h3>
          <p>{selected.text}</p>
          <ul>
            {selected.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <button type="button" onClick={() => onFind(selected.query)}>
            Show {selected.title.toLowerCase()} <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
