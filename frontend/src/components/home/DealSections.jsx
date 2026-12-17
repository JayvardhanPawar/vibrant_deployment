import { useEffect, useState } from "react";
import { ArrowRight, BadgeCheck } from "lucide-react";
import ProductGridItem from "./ProductGridItem";
import { money, scrollToCatalog } from "./homeData";
import { getBestOffers, getNewArrivals } from "./productGroups";
import { offers, highlights, BUDGET_LIMIT } from "./offersData";

const css = `
.store-deals { max-width: 1240px; margin: 0 auto; padding: 36px 16px 8px; }
.store-deals h2 { margin: 0 0 6px; font-size: clamp(1.6rem, 3vw, 2.2rem); letter-spacing: -0.03em; color: #b3121f; }
.store-deals-sub { margin: 0 0 22px; color: #7c5b5f; }
.store-offers { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 16px; }
.store-offer {
  display: flex; flex-direction: column; align-items: flex-start; gap: 10px;
  padding: 26px; border-radius: 22px; color: #fff;
  background: linear-gradient(135deg, #e11d2e, #b3121f);
}
.store-offer:nth-child(3n+2) { background: linear-gradient(135deg, #b3121f, #7a0b14); }
.store-offer:nth-child(3n) { color: #7a0b14; background: linear-gradient(135deg, #ffe3e6, #ffc9ce); }
.store-offer-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.store-offer-tags span { padding: 5px 11px; border-radius: 999px; font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; background: #fff; color: #b3121f; }
.store-offer h3 { margin: 0; font-size: 1.4rem; color: inherit; }
.store-offer p { margin: 0; line-height: 1.55; }
.store-offer-time { font-weight: 700; font-variant-numeric: tabular-nums; }
.store-offer button {
  display: inline-flex; align-items: center; gap: 8px; margin-top: auto; padding: 11px 18px;
  font-family: inherit; font-weight: 700; color: #b3121f; background: #fff; border: 0; border-radius: 12px; cursor: pointer;
}
.store-brands { display: flex; flex-wrap: wrap; gap: 12px; }
.store-brands button {
  padding: 14px 26px; font-family: inherit; font-size: 15px; font-weight: 800; color: #7a0b14;
  background: #fff; border: 1px solid #f3d3d6; border-radius: 14px; cursor: pointer;
}
.store-brands button:hover { border-color: #e11d2e; color: #e11d2e; }
.store-deals button:focus-visible { outline: 2px solid #e11d2e; outline-offset: 3px; }
.store-highlights { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.store-highlight { display: flex; gap: 12px; padding: 20px; background: #fff; border: 1px solid #f3d3d6; border-radius: 18px; }
.store-highlight svg { flex: none; color: #e11d2e; }
.store-highlight strong { display: block; color: #b3121f; }
.store-highlight small { display: block; margin-top: 4px; font-size: 13px; color: #7c5b5f; }
`;

function timeLeft(ms) {
  const s = Math.floor(ms / 1000);
  const pad = (n) => String(n).padStart(2, "0");
  return `${Math.floor(s / 86400)}d ${pad(Math.floor(s / 3600) % 24)}h ${pad(Math.floor(s / 60) % 60)}m ${pad(s % 60)}s`;
}

function Section({ title, subtitle, children }) {
  return (
    <section className="store-deals">
      <style>{css}</style>
      <h2>{title}</h2>
      <p className="store-deals-sub">{subtitle}</p>
      {children}
    </section>
  );
}

export function Offers({ onSearch }) {
  const [now, setNow] = useState(Date.now());
  const timed = offers.some((o) => o.endsAt);

  useEffect(() => {
    if (!timed) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [timed]);

  const live = offers.filter((o) => !o.endsAt || new Date(o.endsAt).getTime() > now);
  if (!live.length) return null;

  return (
    <Section title="Offers for you" subtitle="Current promotions from our store.">
      <div className="store-offers">
        {live.map((o) => (
          <article className="store-offer" key={o.id}>
            <div className="store-offer-tags">
              <span>{o.tag}</span>
              {o.sample && <span>Sample</span>}
            </div>
            <h3>{o.title}</h3>
            <p>{o.text}</p>
            {o.endsAt && (
              <p className="store-offer-time">Ends in {timeLeft(new Date(o.endsAt) - now)}</p>
            )}
            <button type="button" onClick={() => onSearch(o.search)}>
              Shop now <ArrowRight size={16} />
            </button>
          </article>
        ))}
      </div>
    </Section>
  );
}

function Shelf({ title, subtitle, items }) {
  if (!items.length) return null;
  return (
    <Section title={title} subtitle={subtitle}>
      <div className="store-product-grid">
        {items.slice(0, 4).map((p) => (
          <ProductGridItem key={p.id} product={p} linked />
        ))}
      </div>
    </Section>
  );
}

export function BestDeals({ products }) {
  return <Shelf title="Best offers" subtitle="Our top deals right now." items={getBestOffers(products)} />;
}

export function NewArrivals({ products }) {
  return <Shelf title="New arrivals" subtitle="The latest additions to our range." items={getNewArrivals(products)} />;
}

export function BudgetPicks({ products }) {
  const items = products
    .filter((p) => Number(p.price) > 0 && Number(p.price) <= BUDGET_LIMIT)
    .sort((a, b) => a.price - b.price);
  return <Shelf title="Budget picks" subtitle={`Products up to ${money(BUDGET_LIMIT)}.`} items={items} />;
}

export function Brands({ products, onSearch }) {
  const brands = [...new Set(products.map((p) => p.brand?.trim()).filter(Boolean))].sort();
  if (!brands.length) return null;
  return (
    <Section title="Shop by brand" subtitle="Jump straight to the make you use.">
      <div className="store-brands">
        {brands.map((b) => (
          <button type="button" key={b} onClick={() => onSearch(b)}>{b}</button>
        ))}
      </div>
    </Section>
  );
}

export function Highlights() {
  return (
    <Section title="Store highlights" subtitle="What you get when you shop with us.">
      <div className="store-highlights">
        {highlights.map((h) => (
          <div className="store-highlight" key={h.title}>
            <BadgeCheck size={24} />
            <span>
              <strong>{h.title}</strong>
              <small>{h.text}</small>
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}
