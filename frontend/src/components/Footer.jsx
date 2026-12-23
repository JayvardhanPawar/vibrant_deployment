import { Link } from "react-router-dom";
import {
  Truck,
  ShieldCheck,
  Headphones,
  BadgeCheck,
  ArrowUp,
} from "lucide-react";

/* Brand icons are inline SVGs because newer lucide-react versions
   no longer ship the LinkedIn / Facebook / Instagram logos. */
const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/vibrant-infotech/",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.54h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.03c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.31-1.94 2.66V21h-4z" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597378175216",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.4-1.6 1.7-1.6h1.4V4.3c-.6-.1-1.4-.2-2.3-.2-2.4 0-4 1.5-4 4.1v2.3H7.5v3h2.8V21z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/vibrant.infotech/",
    icon: (
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

const css = `
.footer {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #fdecee;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --cols: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.2fr);
  --gap: 44px;
  text-align: left;
  width: 100%;
  box-sizing: border-box;
  position: relative;
  margin-top: 60px;
  background: #fff6f6;
  border-top: 1px solid var(--red-line);
  color: var(--ink);
}
.footer::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--red-3), var(--red-1), #ff6b76, var(--red-1), var(--red-3));
  background-size: 200% 100%;
  animation: footer-line 6s linear infinite;
}

/* same width and padding maths for all three rows */
.footer-trust-inner,
.footer-main,
.footer-bottom-inner {
  box-sizing: border-box;
  width: 100%;
}

/* ---------- TRUST STRIP ---------- */
.footer-trust {
  background: #ffffff;
  border-bottom: 1px solid var(--red-line);
}
.footer-trust-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 22px 5%;
  display: grid;
  grid-template-columns: var(--cols);
  gap: var(--gap);
}
.trust-item {
  display: flex;
  align-items: center;
  gap: 12px;
}
.trust-icon {
  width: 44px;
  height: 44px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--red-soft);
  color: var(--red-1);
  border: 1px solid #f7c9ce;
  transition: background 0.3s ease, color 0.3s ease, transform 0.4s var(--ease);
}
.trust-item:hover .trust-icon {
  background: var(--red-1);
  color: #ffffff;
  transform: translateY(-3px) rotate(-6deg);
}
.trust-item strong {
  display: block;
  font-size: 13px;
  font-weight: 750;
  color: var(--red-3);
}
.trust-item div span {
  font-size: 12px;
  color: var(--muted);
}

/* ---------- MAIN GRID ---------- */
.footer-main {
  max-width: 1440px;
  margin: 0 auto;
  padding: 48px 5% 36px;
  display: grid;
  grid-template-columns: var(--cols);
  gap: var(--gap);
  align-items: start;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 45px;
  text-decoration: none;
}
.footer-brand-logo {
  width: 45px;
  height: 45px;
  object-fit: contain;
}
.footer-brand-name {
  font-size: 21px;
  font-weight: 800;
  color: #ff0000;
  white-space: nowrap;
}
.footer-brand-name span {
  color: #870000;
}
.footer-about {
  margin: 16px 0 0;
  max-width: 340px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
}

/* ---------- SOCIAL ---------- */
.footer-social {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}
.footer-social a {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  color: var(--red-2);
  transition: background 0.3s ease, color 0.3s ease, transform 0.4s var(--ease);
}
.footer-social a:hover {
  background: var(--red-1);
  color: #ffffff;
  transform: translateY(-3px);
}

.footer-col h4 {
  position: relative;
  display: flex;
  align-items: center;
  height: 45px; /* same height as the logo row */
  margin: 0 0 16px;
  padding: 0;
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--red-3);
}
.footer-col h4::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 28px;
  height: 3px;
  border-radius: 3px;
  background: var(--red-1);
}
.footer-col ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.footer-col ul a {
  display: inline-block;
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease, transform 0.35s var(--ease);
}
.footer-col ul a:hover {
  color: var(--red-1);
  transform: translateX(6px);
}

/* ---------- CONTACT ---------- */
.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.footer-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.55;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: color 0.25s ease;
}
a.footer-contact-item:hover {
  color: var(--red-1);
}
.footer-contact-item svg {
  flex: none;
  margin-top: 2px;
  color: var(--red-1);
}

/* ---------- BOTTOM BAR ---------- */
.footer-bottom {
  border-top: 1px solid var(--red-line);
  background: #ffffff;
}
.footer-bottom-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 16px 5%;
  display: grid;
  grid-template-columns: var(--cols);
  align-items: center;
  gap: var(--gap);
}
.footer-copy {
  font-size: 12.5px;
  color: var(--muted);
  font-weight: 600;
}
.footer-copy b {
  color: var(--red-2);
}
.footer-legal {
  grid-column: span 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
}
.footer-legal a {
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease;
}
.footer-legal a:hover {
  color: var(--red-1);
}
.footer-legal span {
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}
.footer-top-btn {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border: 0;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 22px -12px rgba(179, 18, 31, 0.9);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}
.footer-top-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 26px -12px rgba(179, 18, 31, 1);
}
.footer-top-btn:active {
  transform: scale(0.96);
}

@keyframes footer-line {
  to { background-position: -200% 0; }
}

/* ---------- TABLET ---------- */
@media (max-width: 1050px) {
  .footer {
    --cols: minmax(0, 1fr) minmax(0, 1fr);
    --gap: 32px;
  }
  .footer-trust-inner,
  .footer-main,
  .footer-bottom-inner {
    padding-left: 3%;
    padding-right: 3%;
  }
  .footer-legal { grid-column: auto; }
  .footer-top-btn { grid-column: 1 / -1; }
}

/* ---------- MOBILE ---------- */
@media (max-width: 640px) {
  .footer {
    --cols: minmax(0, 1fr);
    --gap: 26px;
    margin-top: 40px;
  }
  .footer-trust-inner { gap: 16px; padding: 20px 17px; }
  .footer-main { padding: 34px 17px 26px; }
  .footer-bottom-inner { gap: 14px; padding: 16px 17px; }
  .footer-legal { gap: 14px; }
}

/* ---------- ACCESSIBILITY ---------- */
.footer a:focus-visible,
.footer button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .footer,
  .footer *,
  .footer::before {
    animation: none !important;
    transition: none !important;
  }
}
`;

export default function Footer() {
  const year = new Date().getFullYear();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="footer">
      <style>{css}</style>

      {/* TRUST STRIP */}
      <div className="footer-trust">
        <div className="footer-trust-inner">
          <div className="trust-item">
            <span className="trust-icon"><Truck size={21} /></span>
            <div>
              <strong>Fast Delivery</strong>
              <span>Safe shipping across India</span>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon"><BadgeCheck size={21} /></span>
            <div>
              <strong>Genuine Products</strong>
              <span>100% authentic brands</span>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon"><ShieldCheck size={21} /></span>
            <div>
              <strong>Secure Payments</strong>
              <span>Safe &amp; trusted checkout</span>
            </div>
          </div>
          <div className="trust-item">
            <span className="trust-icon"><Headphones size={21} /></span>
            <div>
              <strong>Expert Support</strong>
              <span>Help before &amp; after purchase</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN */}
      <div className="footer-main">
        <div className="footer-col">
          <Link to="/" className="footer-brand">
            <img src="/Vlogo.png" alt="Vibrant Infotech" className="footer-brand-logo" />
            <span className="footer-brand-name">
              Vibrant<span>Infotech</span>
            </span>
          </Link>

          <p className="footer-about">
            Your trusted source for laser, inkjet and barcode printers,
            toners &amp; cartridges, and accessories — genuine products,
            fair prices and reliable service.
          </p>

          <div className="footer-social">
            {SOCIAL_LINKS.map(({ label, href, icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Vibrant Infotech on ${label}`}
                title={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/products?view=brands">Brands</Link></li>
            <li><Link to="/cart">Shopping Cart</Link></li>
            <li><Link to="/account">My Account</Link></li>
            <li><Link to="/contact">Support</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Categories</h4>
          <ul>
            <li><Link to="/products?category=Printers" onClick={scrollToTop}>Printers</Link></li>
            <li><Link to="/products?category=Toner%20Cartridges" onClick={scrollToTop}>Toner Cartridges</Link></li>
            <li><Link to="/products?category=Ink%20Cartridges" onClick={scrollToTop}>Ink Cartridges</Link></li>
            <li><Link to="/products?category=Drum%20Units" onClick={scrollToTop}>Drum Units</Link></li>
            <li><Link to="/products?category=Printer%20Parts" onClick={scrollToTop}>Printer Parts</Link></li>
            <li><Link to="/products?category=Printer%20Accessories" onClick={scrollToTop}>Printer Accessories</Link></li>
            <li><Link to="/products?category=Labels%20%26%20Ribbons" onClick={scrollToTop}>Labels &amp; Ribbons</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <div className="footer-contact">
            <Link to="/contact" className="footer-contact-item">
              <Headphones size={17} />
              Contact our support team
            </Link>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="footer-bottom">
        <div className="footer-bottom-inner">
          <div className="footer-copy">
            © {year} <b>VibrantInfotech</b>. All rights reserved.
          </div>

          <div className="footer-legal">
            <Link to="/contact">Contact &amp; Support</Link>
            <span>For order, shipping and return assistance, contact our team.</span>
          </div>

          <button type="button" className="footer-top-btn" onClick={scrollToTop}>
            <ArrowUp size={15} />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}