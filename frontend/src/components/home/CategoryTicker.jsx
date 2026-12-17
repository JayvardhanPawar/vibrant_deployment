const items = [
  "Laser printers",
  "Inkjet printers",
  "Multifunction printers",
  "Ink cartridges",
  "Toner cartridges",
  "Drum units",
  "Printer parts",
  "Labels & ribbons",
];

const css = `
.store-ticker {
  max-width: 1240px;
  width: calc(100% - 32px);
  margin: 12px auto 0;
  overflow: hidden;
  padding: 14px 0;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.store-ticker-track {
  display: flex;
  width: max-content;
  animation: ticker 32s linear infinite;
}
.store-ticker:hover .store-ticker-track { animation-play-state: paused; }
.store-ticker ul {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.store-ticker li {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 700;
  color: #7a0b14;
}
.store-ticker li::after {
  content: "";
  width: 7px;
  height: 7px;
  margin: 0 26px;
  border-radius: 50% 50% 50% 0;
  rotate: -45deg;
  background: #e11d2e;
}
@keyframes ticker { to { transform: translateX(-50%); } }

@media (prefers-reduced-motion: reduce) {
  .store-ticker-track { animation: none; }
}
`;

export default function CategoryTicker() {
  return (
    <div className="store-ticker">
      <style>{css}</style>
      <div className="store-ticker-track">
        {/* Two copies make the loop seamless */}
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1}>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
