import { Printer, ArrowRight } from "lucide-react";
import { scrollToCatalog } from "./homeData";

const css = `
.store-bottom-banner {
  max-width: 1240px;
  width: calc(100% - 32px);
  box-sizing: border-box;
  margin: 24px auto 56px;
  padding: clamp(28px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-radius: 28px;
  color: #fff;
  background: linear-gradient(120deg, #e11d2e, #b3121f 55%, #7a0b14);
}
.store-bottom-banner h2 {
  margin: 0 0 8px;
  font-size: clamp(1.4rem, 3vw, 2.1rem);
  color: #fff;
}
.store-bottom-banner p { margin: 0 0 22px; opacity: 0.85; }
.store-bottom-banner button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 22px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: #b3121f;
  background: #fff;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
}
.store-bottom-banner button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.store-bottom-banner > svg { flex: none; width: 120px; height: 120px; opacity: 0.35; }
@media (max-width: 560px) {
  .store-bottom-banner > svg { display: none; }
}
`;

export default function BottomBanner() {
  return (
    <section className="store-bottom-banner">
      <style>{css}</style>
      <div>
        <h2>Running low on ink or toner?</h2>
        <p>Browse cartridges, toner and printing essentials in one place.</p>
        <button type="button" onClick={scrollToCatalog}>
          Shop the catalog <ArrowRight size={16} />
        </button>
      </div>
      <Printer strokeWidth={1.1} aria-hidden="true" />
    </section>
  );
}
