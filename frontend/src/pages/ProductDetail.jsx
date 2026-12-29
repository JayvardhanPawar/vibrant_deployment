import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ShieldCheck,
  Package,
  Truck,
  Printer,
  ImageOff,
  CheckCircle2,
  AlertCircle,
  ShoppingCart,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { apiRequest, API_URL } from "../services/api";
import { useCart } from "../context/CartContext";

const css = `
.product-detail-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.07), transparent 70%), #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.product-detail-page *,
.product-detail-page *::before,
.product-detail-page *::after {
  box-sizing: border-box;
}
.product-detail-page .pd-container {
  display: block;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 30px 24px 70px;
}

/* ---------- Breadcrumb ---------- */
.product-detail-page .pd-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding: 13px 20px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 16px;
  color: var(--muted);
  font-size: 13.5px;
  overflow-wrap: anywhere;
  animation: pd-rise 0.6s var(--ease) both;
}
.product-detail-page .pd-breadcrumb a {
  color: var(--red-1);
  font-weight: 700;
  text-decoration: none;
  transition: color 0.25s ease;
}
.product-detail-page .pd-breadcrumb a:hover {
  color: var(--red-3);
  text-decoration: underline;
}
.product-detail-page .pd-breadcrumb strong {
  color: var(--red-3);
}

/* ---------- Main overview ---------- */
.product-detail-page .pd-main {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 44px;
  align-items: start;
  padding: 32px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 24px;
  box-shadow: 0 26px 44px -36px rgba(122, 11, 20, 0.55);
  animation: pd-rise 0.8s var(--ease) 0.05s both;
}
.product-detail-page .pd-gallery {
  position: sticky;
  top: 24px;
  animation: pd-slide-right 0.9s var(--ease) 0.15s both;
}
.product-detail-page .pd-main-image {
  position: relative;
  min-height: 430px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle at 50% 40%, #ffffff 40%, #fff1f2 100%);
  border: 1px solid #f7e1e3;
  border-radius: 20px;
}
.product-detail-page .pd-main-image img {
  width: 100%;
  height: 430px;
  object-fit: contain;
  padding: 14px;
  transition: transform 0.8s var(--ease);
}
.product-detail-page .pd-main-image:hover img {
  transform: scale(1.06);
}
.product-detail-page .pd-image-fallback {
  display: none;
  min-height: 300px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #d49aa0;
}

/* ---------- Info column (staggered) ---------- */
.product-detail-page .pd-product-info > * {
  opacity: 0;
  animation: pd-rise 0.7s var(--ease) forwards;
}
.product-detail-page .pd-product-info > *:nth-child(1) { animation-delay: 0.20s; }
.product-detail-page .pd-product-info > *:nth-child(2) { animation-delay: 0.27s; }
.product-detail-page .pd-product-info > *:nth-child(3) { animation-delay: 0.34s; }
.product-detail-page .pd-product-info > *:nth-child(4) { animation-delay: 0.41s; }
.product-detail-page .pd-product-info > *:nth-child(5) { animation-delay: 0.48s; }
.product-detail-page .pd-product-info > *:nth-child(6) { animation-delay: 0.55s; }
.product-detail-page .pd-product-info > *:nth-child(7) { animation-delay: 0.62s; }
.product-detail-page .pd-product-info > *:nth-child(8) { animation-delay: 0.69s; }
.product-detail-page .pd-product-info > *:nth-child(n+9) { animation-delay: 0.76s; }

.product-detail-page .pd-product-category {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.product-detail-page .pd-product-info h1 {
  margin: 14px 0 12px;
  color: var(--red-3);
  font-size: clamp(27px, 3vw, 38px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.product-detail-page .pd-brand-model {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  color: var(--muted);
  font-size: 14px;
}
.product-detail-page .pd-brand-model strong {
  color: var(--red-2);
}
.product-detail-page .pd-sku {
  margin: 12px 0 0;
  color: #a98d91;
  font-size: 13px;
}

/* price: same red banner as the dashboard header */
.product-detail-page .pd-price-block {
  position: relative;
  overflow: hidden;
  margin: 22px 0 16px;
  padding: 22px 24px;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1) 0%, var(--red-2) 55%, var(--red-3) 100%);
  border-radius: 20px;
  box-shadow: 0 28px 44px -30px rgba(122, 11, 20, 0.85);
}
.product-detail-page .pd-price-block::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.product-detail-page .pd-price-block > * {
  position: relative;
}
.product-detail-page .pd-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 14px;
}
.product-detail-page .pd-price {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.product-detail-page .pd-mrp {
  font-size: 15px;
  opacity: 0.8;
}
.product-detail-page .pd-mrp span {
  text-decoration: line-through;
}
.product-detail-page .pd-off {
  padding: 5px 11px;
  border-radius: 999px;
  background: #ffffff;
  color: var(--red-2);
  font-size: 12.5px;
  font-weight: 800;
}
.product-detail-page .pd-price-block small {
  display: block;
  margin-top: 7px;
  opacity: 0.85;
}

/* stock */
.product-detail-page .pd-stock {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0 12px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
}
.product-detail-page .pd-stock.available {
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
}
.product-detail-page .pd-stock.available svg {
  animation: pd-pulse 2s ease-in-out infinite;
}
.product-detail-page .pd-stock.unavailable {
  color: #8f7e80;
  background: #f4eeee;
  border: 1px solid #e6dcdc;
}

.product-detail-page .pd-description {
  margin-top: 16px;
  padding-top: 20px;
  border-top: 1px dashed #f0c4c8;
}
.product-detail-page .pd-description h3 {
  margin: 0 0 10px;
  color: var(--red-2);
  font-size: 16px;
  font-weight: 800;
}
.product-detail-page .pd-description p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-line;
}

/* highlights */
.product-detail-page .pd-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  margin: 24px 0;
}
.product-detail-page .pd-highlights > div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  color: var(--red-1);
  background: #ffffff;
  border: 1px solid #f7e1e3;
  border-radius: 14px;
  transition: transform 0.35s var(--ease), border-color 0.3s ease,
    background 0.3s ease, box-shadow 0.35s var(--ease);
}
.product-detail-page .pd-highlights > div:hover {
  transform: translateY(-4px);
  background: #fff6f6;
  border-color: #f0b8bd;
  box-shadow: 0 14px 26px -20px rgba(179, 18, 31, 0.7);
}
.product-detail-page .pd-highlights > div > svg {
  flex: none;
  padding: 9px;
  box-sizing: content-box;
  border-radius: 12px;
  background: var(--red-soft);
}
.product-detail-page .pd-highlights span {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.product-detail-page .pd-highlights strong {
  color: var(--red-2);
  font-size: 13.5px;
}
.product-detail-page .pd-highlights small {
  color: var(--muted);
  font-size: 12px;
}

/* ---------- Buttons ---------- */
.product-detail-page .pd-action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}
.product-detail-page .pd-primary-btn,
.product-detail-page .pd-add-cart-btn {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 14px 24px;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 14px 26px -14px rgba(179, 18, 31, 0.95);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease,
    background 0.3s ease, color 0.3s ease;
}
.product-detail-page .pd-add-cart-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.4) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: pd-sheen 4.5s ease-in-out infinite 1.5s;
}
.product-detail-page .pd-add-cart-btn:hover:not(:disabled),
.product-detail-page .pd-primary-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 32px -14px rgba(179, 18, 31, 1);
}
.product-detail-page .pd-add-cart-btn:active:not(:disabled),
.product-detail-page .pd-primary-btn:active {
  transform: scale(0.97);
}
.product-detail-page .pd-add-cart-btn.is-added {
  color: var(--red-2);
  background: #ffffff;
  box-shadow: inset 0 0 0 2px var(--red-1);
}
.product-detail-page .pd-add-cart-btn.is-added svg {
  animation: pd-pop 0.5s var(--ease);
}
.product-detail-page .pd-add-cart-btn:disabled {
  background: #d9c9cb;
  box-shadow: none;
  cursor: not-allowed;
}
.product-detail-page .pd-add-cart-btn:disabled::after {
  display: none;
}
/* "Continue shopping" = secondary outline style */
.product-detail-page .pd-action-buttons .pd-primary-btn {
  color: var(--red-2);
  background: #ffffff;
  border: 1.5px solid #f0b8bd;
  box-shadow: none;
}
.product-detail-page .pd-action-buttons .pd-primary-btn:hover {
  color: #ffffff;
  background: var(--red-1);
  border-color: var(--red-1);
  box-shadow: 0 16px 28px -14px rgba(179, 18, 31, 0.95);
}
.product-detail-page .pd-action-buttons .pd-primary-btn svg {
  transition: transform 0.35s var(--ease);
}
.product-detail-page .pd-action-buttons .pd-primary-btn:hover svg {
  transform: translateX(-4px);
}

/* ---------- Section headings ---------- */
.product-detail-page .pd-specifications,
.product-detail-page .pd-related {
  margin-top: 65px;
}
.product-detail-page .pd-section-heading {
  margin-bottom: 25px;
}
.product-detail-page .pd-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
}
.product-detail-page .pd-section-heading h2 {
  margin: 14px 0 8px;
  color: var(--red-3);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.product-detail-page .pd-section-heading h2::after {
  content: "";
  display: block;
  width: 64px;
  height: 4px;
  margin-top: 10px;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--red-1), #ff6b76);
}
.product-detail-page .pd-section-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 14.5px;
}

/* ---------- Specs ---------- */
.product-detail-page .pd-spec-sections {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}
.product-detail-page .pd-spec-card {
  position: relative;
  overflow: hidden;
  padding: 22px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 20px;
  box-shadow: 0 16px 34px -28px rgba(179, 18, 31, 0.55);
  translate: 0 0;
  opacity: 0;
  animation: pd-rise 0.7s var(--ease) forwards;
  transition: translate 0.45s var(--ease), box-shadow 0.45s var(--ease), border-color 0.3s ease;
}
.product-detail-page .pd-spec-card::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 5px;
  background: linear-gradient(180deg, var(--red-1), var(--red-3));
}
.product-detail-page .pd-spec-card:nth-child(1) { animation-delay: 0.10s; }
.product-detail-page .pd-spec-card:nth-child(2) { animation-delay: 0.18s; }
.product-detail-page .pd-spec-card:nth-child(3) { animation-delay: 0.26s; }
.product-detail-page .pd-spec-card:nth-child(n+4) { animation-delay: 0.34s; }
.product-detail-page .pd-spec-card:hover {
  translate: 0 -4px;
  border-color: #f0b8bd;
  box-shadow: 0 26px 42px -28px rgba(179, 18, 31, 0.7);
}
.product-detail-page .pd-spec-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  color: var(--red-2);
  font-size: 16px;
  font-weight: 800;
}
.product-detail-page .pd-spec-card h3 svg {
  padding: 7px;
  box-sizing: content-box;
  border-radius: 10px;
  color: var(--red-1);
  background: var(--red-soft);
}
.product-detail-page .pd-spec-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  padding: 12px 8px;
  border-top: 1px solid #f7e1e3;
  font-size: 13px;
  border-radius: 8px;
  transition: background 0.25s ease;
}
.product-detail-page .pd-spec-row:hover {
  background: #fff6f6;
}
.product-detail-page .pd-spec-label {
  color: var(--muted);
}
.product-detail-page .pd-spec-value {
  color: var(--red-3);
  font-weight: 650;
  overflow-wrap: anywhere;
}

/* ---------- Related ---------- */
.product-detail-page .pd-related-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.product-detail-page .pd-related-card {
  position: relative;
  display: block;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 20px;
  box-shadow: 0 14px 30px -24px rgba(179, 18, 31, 0.5);
  color: inherit;
  text-decoration: none;
  translate: 0 0;
  opacity: 0;
  animation: pd-rise 0.7s var(--ease) forwards;
  transition: translate 0.45s var(--ease), box-shadow 0.45s var(--ease), border-color 0.3s ease;
}
.product-detail-page .pd-related-card:nth-child(1) { animation-delay: 0.05s; }
.product-detail-page .pd-related-card:nth-child(2) { animation-delay: 0.12s; }
.product-detail-page .pd-related-card:nth-child(3) { animation-delay: 0.19s; }
.product-detail-page .pd-related-card:nth-child(4) { animation-delay: 0.26s; }
.product-detail-page .pd-related-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  height: 3px;
  background: linear-gradient(90deg, var(--red-2), var(--red-1), #ff6b76);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.55s var(--ease);
}
.product-detail-page .pd-related-card:hover {
  translate: 0 -6px;
  border-color: #f0b8bd;
  box-shadow: 0 28px 44px -24px rgba(179, 18, 31, 0.65);
}
.product-detail-page .pd-related-card:hover::before {
  transform: scaleX(1);
}
.product-detail-page .pd-related-card img {
  display: block;
  width: 100%;
  height: 180px;
  padding: 12px;
  object-fit: contain;
  transition: transform 0.7s var(--ease);
}
.product-detail-page .pd-related-card:hover img {
  transform: scale(1.07);
}
.product-detail-page .pd-related-card > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  background: #fff6f6;
  border-top: 1px dashed #f0c4c8;
}
.product-detail-page .pd-related-card strong {
  color: var(--red-3);
  font-size: 13.5px;
  line-height: 1.4;
}
.product-detail-page .pd-related-card > div:last-child span {
  color: var(--red-1);
  font-size: 17px;
  font-weight: 800;
}

/* ---------- States ---------- */
.product-detail-page .pd-state {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: var(--muted);
  text-align: center;
  animation: pd-rise 0.6s var(--ease) both;
}
.product-detail-page .pd-error svg {
  color: var(--red-1);
}
.product-detail-page .pd-state h2 {
  margin: 0;
  color: var(--red-2);
}
.product-detail-page .pd-state p {
  margin: 0;
  font-size: 14px;
}
/* ---------- Footer ---------- */
.product-detail-page .pd-footer {
  padding: 32px 20px;
  text-align: center;
  background: #ffffff;
  border-top: 1px solid var(--red-line);
}
.product-detail-page .pd-footer a {
  color: var(--red-3);
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.5px;
  text-decoration: none;
}
.product-detail-page .pd-footer a span {
  color: var(--red-1);
}
.product-detail-page .pd-footer p {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 13px;
}

/* ---------- Refinements ---------- */
.product-detail-page .pd-product-info { min-width: 0; overflow-wrap: anywhere; }
.product-detail-page .pd-gallery { top: var(--nav-offset, 140px); }
.product-detail-page .pd-price-block { margin: 18px 0 4px; }
.product-detail-page .pd-stock { margin: 10px 0 0; }
.product-detail-page .pd-action-buttons { margin-top: 14px; }
.product-detail-page .pd-action-buttons > * { flex: 1 1 200px; min-height: 50px; }
.product-detail-page .pd-policy { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.product-detail-page .pd-policy-item {
  padding: 8px 12px;
  border: 1px dashed #eba5ab;
  border-radius: 10px;
  background: #fff9f9;
  color: var(--red-3);
  font-size: 12.5px;
  font-weight: 600;
}
.product-detail-page .pd-highlights { grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); margin: 16px 0; }
.product-detail-page .pd-related-card { display: flex; flex-direction: column; }
.product-detail-page .pd-related-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 180px;
  overflow: hidden;
  color: #d49aa0;
}
.product-detail-page .pd-related-media img { position: absolute; inset: 0; height: 100%; background: #ffffff; }
.product-detail-page .pd-related-card > div:last-child { flex: 1; justify-content: space-between; }
.product-detail-page .pd-buy-bar { display: none; }

/* ---------- Keyframes ---------- */
@keyframes pd-rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: none; }
}
@keyframes pd-slide-right {
  from { opacity: 0; transform: translateX(-30px) scale(0.97); }
  to   { opacity: 1; transform: none; }
}
@keyframes pd-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}
@keyframes pd-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.45; }
}
@keyframes pd-pop {
  0%   { transform: scale(0.4); }
  60%  { transform: scale(1.3); }
  100% { transform: scale(1); }
}
/* ---------- Focus ---------- */
.product-detail-page a:focus-visible,
.product-detail-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

/* ---------- Responsive ---------- */
@media (max-width: 850px) {
  .product-detail-page .pd-gallery {
    position: static;
  }
  .product-detail-page .pd-main {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 20px;
  }
  .product-detail-page .pd-main-image,
  .product-detail-page .pd-main-image img {
    min-height: 300px;
    height: 300px;
  }
  .product-detail-page .pd-related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .product-detail-page .pd-container {
    padding: 20px 14px 45px;
  }
  .product-detail-page .pd-spec-sections {
    grid-template-columns: 1fr;
  }
  .product-detail-page .pd-product-info h1 {
    font-size: 27px;
  }
  .product-detail-page .pd-price {
    font-size: 30px;
  }
  .product-detail-page .pd-spec-row {
    grid-template-columns: 0.9fr 1.1fr;
  }
  .product-detail-page .pd-related-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .product-detail-page .pd-related-card img {
    height: 135px;
  }
  .product-detail-page .pd-action-buttons {
    flex-direction: column;
  }
  .product-detail-page .pd-action-buttons > * {
    width: 100%;
  }
}

/* Phones: compact layout with a buy bar fixed to the bottom */
@media (max-width: 600px) {
  .product-detail-page { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
  .product-detail-page .pd-container { padding: 12px 10px 40px; }
  .product-detail-page .pd-breadcrumb {
    flex-wrap: nowrap;
    gap: 7px;
    margin-bottom: 12px;
    padding: 10px 14px;
    white-space: nowrap;
    font-size: 12.5px;
  }
  .product-detail-page .pd-breadcrumb strong { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .product-detail-page .pd-main { padding: 12px; gap: 18px; border-radius: 18px; }
  .product-detail-page .pd-main-image,
  .product-detail-page .pd-main-image img { min-height: 0; height: min(78vw, 320px); }
  .product-detail-page .pd-product-info h1 { font-size: 23px; margin: 10px 0 8px; }
  .product-detail-page .pd-price-block { padding: 16px 18px; border-radius: 16px; }
  .product-detail-page .pd-highlights { grid-template-columns: 1fr; gap: 8px; }
  .product-detail-page .pd-highlights > div { flex-direction: row; align-items: center; padding: 12px; }
  .product-detail-page .pd-action-buttons > * { flex: none; }
  .product-detail-page .pd-action-buttons .pd-add-cart-btn { display: none; }
  .product-detail-page .pd-specifications,
  .product-detail-page .pd-related { margin-top: 36px; }
  .product-detail-page .pd-spec-card { padding: 16px 14px 12px 18px; }
  .product-detail-page .pd-related-media { height: 135px; }
  /* room for the buy bar below the footer */
  .product-detail-page .pd-footer { padding: 24px 16px; }
  .product-detail-page .pd-buy-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 900;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
    background: #ffffff;
    border-top: 1px solid var(--red-line);
    box-shadow: 0 -12px 28px -20px rgba(122, 11, 20, 0.55);
  }
  .product-detail-page .pd-buy-bar > div { display: flex; flex-direction: column; min-width: 0; }
  .product-detail-page .pd-buy-bar strong { color: var(--red-3); font-size: 19px; }
  .product-detail-page .pd-buy-bar small { color: var(--muted); font-size: 12px; }
  .product-detail-page .pd-buy-bar button { flex: 1; max-width: 220px; min-height: 48px; padding: 0 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .product-detail-page *,
  .product-detail-page *::before,
  .product-detail-page *::after {
    animation: none !important;
    transition: none !important;
  }
  .product-detail-page .pd-product-info > *,
  .product-detail-page .pd-spec-card,
  .product-detail-page .pd-related-card {
    opacity: 1;
  }
}
`;

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

function getSpecificationSections(specifications) {
  if (!specifications) return [];

  let parsed = specifications;

  // The API may return specifications as JSON text or an already-parsed value.
  if (typeof parsed === "string") {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      return [];
    }
  }

  // Support both the current { sections: [...] } shape and legacy [...] arrays.
  const sections = Array.isArray(parsed)
    ? parsed
    : Array.isArray(parsed.sections)
      ? parsed.sections
      : [];

  return sections
    .filter((section) => section && typeof section === "object")
    .map((section, index) => ({
      title: String(section.title || `Specifications ${index + 1}`),
      fields: Array.isArray(section.fields)
        ? section.fields.filter(
            (field) =>
              field &&
              typeof field === "object" &&
              String(field.label || "").trim()
          )
        : [],
    }))
    .filter((section) => section.fields.length > 0);
}

function displayValue(field) {
  const value = field.value;

  if (field.type === "checkbox") {
    return value === true || value === "true" || value === 1
      ? "Yes"
      : "No";
  }

  if (Array.isArray(value)) {
    return value.join(", ");
  }

  if (value === null || value === undefined || value === "") {
    return "—";
  }

  return String(value);
}

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);
  const [selectedGalleryImage, setSelectedGalleryImage] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const [cartMessage, setCartMessage] = useState("");

  const addedTimer = useRef(null);
  useEffect(() => () => clearTimeout(addedTimer.current), []);

  function handleAddToCart() {
    if (!product) return;

    const result = addToCart(product);
    if (!result.ok) {
      setAddedToCart(false);
      setCartMessage(result.message);
      return;
    }
    setCartMessage("");
    setAddedToCart(true);

    clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => {
      setAddedToCart(false);
    }, 2000);
  }

  
  useEffect(() => {
    let active = true;

    async function loadProduct() {
      try {
        setLoading(true);
        setError("");
        setRelatedProducts([]);
        setAddedToCart(false);
        window.scrollTo(0, 0);

        const data = await apiRequest(`/products/${id}`);

        if (!data.product) {
          throw new Error("Product not found");
        }

        if (!active) return;

        setProduct(data.product);
        setGalleryImages([]);
        setSelectedGalleryImage(null);

        const galleryData = await apiRequest(`/products/${id}/images`).catch(() => ({ images: [] }));
        if (active) setGalleryImages(galleryData.images || []);

        const allData = await apiRequest("/products").catch(() => ({}));

        if (active) {
          const related = (allData.products || [])
            .filter(
              (item) =>
                String(item.id) !== String(id) &&
                (
                  item.category === data.product.category ||
                  !data.product.category
                )
            )
            .slice(0, 4);

          setRelatedProducts(related);
        }
      } catch (err) {
        if (active) {
          setError(err.message || "Unable to load product.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="product-detail-page">
        <style>{css}</style>
        <Navbar />
        <Loader text="Loading product details..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <style>{css}</style>
        <Navbar />
        <div className="pd-state pd-error">
          <AlertCircle size={38} />
          <h2>Product not available</h2>
          <p>{error || "We couldn't find this product."}</p>
          <Link to="/" className="pd-primary-btn">
            Return to store
          </Link>
        </div>
      </div>
    );
  }

  const specifications = getSpecificationSections(product.specifications);

  const imageUrl = `${API_URL}/products/${product.id}/image`;
  const inStock = Number(product.stock_quantity || 0) > 0;
  const discount =
    Number(product.mrp) > Number(product.price)
      ? Math.round((1 - Number(product.price) / Number(product.mrp)) * 100)
      : 0;

  return (
    <div className="product-detail-page">
      <style>{css}</style>
      <Navbar />

      <main className="pd-container">
        <div className="pd-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link
            to={
              product.category
                ? `/products?category=${encodeURIComponent(product.category)}`
                : "/products"
            }
          >
            {product.category || "Products"}
          </Link>
          <span>/</span>
          <strong>{product.name}</strong>
        </div>

        {/* PRODUCT OVERVIEW */}
        <section className="pd-main">
          <div className="pd-gallery">
            <div className="pd-main-image">
              {galleryImages.length > 0 ? (
                <img
                  src={`${API_URL}/products/${product.id}/images/${selectedGalleryImage || galleryImages[0].id}`}
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextSibling.style.display = "flex";
                  }}
                />
              ) : product.image_type ? (
                <img
                  src={imageUrl}
                  alt={product.name}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextSibling.style.display = "flex";
                  }}
                />
              ) : null}

              <div
                className="pd-image-fallback"
                style={galleryImages.length > 0 || product.image_type ? undefined : { display: "flex" }}
              >
                <ImageOff size={45} />
                <span>Image unavailable</span>
              </div>
            </div>
            {galleryImages.length > 1 && (
              <div className="pd-gallery-thumbnails" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
                {galleryImages.map((image) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setSelectedGalleryImage(image.id)}
                    aria-label={`View product image ${image.display_order}`}
                    style={{
                      width: 76, height: 76, padding: 4, borderRadius: 9,
                      border: String(selectedGalleryImage || galleryImages[0].id) === String(image.id)
                        ? "2px solid #e11d2e" : "1px solid #ddd",
                      background: "#fff", cursor: "pointer"
                    }}
                  >
                    <img
                      src={`${API_URL}/products/${product.id}/images/${image.id}`}
                      alt={`${product.name} image ${image.display_order}`}
                      style={{ width: "100%", height: "100%", objectFit: "contain" }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pd-product-info">
            <div className="pd-product-category">
              {product.category || "Printer Product"}
            </div>

            <h1>{product.name}</h1>

            {(product.brand || product.model) && (
              <div className="pd-brand-model">
                {product.brand && (
                  <span>
                    Brand: <strong>{product.brand}</strong>
                  </span>
                )}

                {product.model && (
                  <span>
                    Model: <strong>{product.model}</strong>
                  </span>
                )}
              </div>
            )}

            {product.sku && (
              <p className="pd-sku">SKU: {product.sku}</p>
            )}

            <div className="pd-price-block">
              <div className="pd-price-row">
                <div className="pd-price">{money(product.price)}</div>

                {Number(product.mrp) > Number(product.price) && (
                  <div className="pd-mrp">
                    MRP: <span>{money(product.mrp)}</span>
                  </div>
                )}

                {discount > 0 && <span className="pd-off">{discount}% off</span>}
              </div>

              <small>{Number(product.price_includes_gst ?? 1) === 0 ? "Exclusive of GST" : "Inclusive of applicable taxes"}</small>
            </div>

            <div
              className={`pd-stock ${
                inStock ? "available" : "unavailable"
              }`}
            >
              {inStock ? (
                <>
                  <CheckCircle2 size={17} />
                  In stock
                </>
              ) : (
                <>
                  <AlertCircle size={17} />
                  Out of stock
                </>
              )}
            </div>

            {/* CART ACTIONS */}
            <div className="pd-action-buttons">
              <button
                type="button"
                className={`pd-add-cart-btn ${addedToCart ? "is-added" : ""}`}
                onClick={handleAddToCart}
                disabled={!inStock}
              >
                <ShoppingCart size={18} />
                {!inStock
                  ? "Out of Stock"
                  : addedToCart
                    ? "Added to Cart!"
                    : "Add to Cart"}
              </button>

              <Link to="/" className="pd-primary-btn">
                <ArrowLeft size={17} />
                Continue Shopping
              </Link>
            </div>
            {cartMessage && <p role="alert" style={{ color: "#b42332", fontSize: 13 }}>{cartMessage}</p>}
            <div className="pd-policy">
              {Number(product.refund_enabled) === 1 && (
                <span className="pd-policy-item">Refund available within {Number(product.refund_days ?? 7)} days of delivery</span>
              )}
              {Number(product.replacement_enabled) === 1 && (
                <span className="pd-policy-item">Replacement available within {Number(product.replacement_days ?? 7)} days of delivery</span>
              )}
              {Number(product.refund_enabled) !== 1 && Number(product.replacement_enabled) !== 1 && (
                <span className="pd-policy-item">No return or replacement available</span>
              )}
            </div>

            <div className="pd-highlights">
              <div>
                <Truck size={21} />
                <span>
                  <strong>Delivery charge</strong>
                  <small>
                    {Number(product.delivery_charge || 0) > 0
                      ? money(product.delivery_charge) + " per unit"
                      : "Free delivery"}
                  </small>
                </span>
              </div>

              {product.warranty && (
                <div>
                  <ShieldCheck size={21} />
                  <span>
                    <strong>Warranty</strong>
                    <small>{product.warranty}</small>
                  </span>
                </div>
              )}

              <div>
                <Package size={21} />
                <span>
                  <strong>Product quality</strong>
                  <small>Printer and printing supplies</small>
                </span>
              </div>

            </div>

            {product.description && (
              <div className="pd-description">
                <h3>Product Description</h3>
                <p>{product.description}</p>
              </div>
            )}

          </div>
        </section>

        {/* SPECIFICATIONS */}
        {specifications.length > 0 && (
          <section className="pd-specifications">
            <div className="pd-section-heading">
              <span className="pd-eyebrow">PRODUCT INFORMATION</span>
              <h2>Technical Specifications</h2>
              <p>Detailed specifications of this product.</p>
            </div>

            <div className="pd-spec-sections">
              {specifications.map((section, sectionIndex) => (
                <div
                  className="pd-spec-card"
                  key={`${section.title}-${sectionIndex}`}
                >
                  <h3>
                    <Printer size={19} />
                    {section.title}
                  </h3>

                  <div className="pd-spec-table">
                    {(section.fields || []).map((field, fieldIndex) => (
                      <div
                        className="pd-spec-row"
                        key={`${field.label}-${fieldIndex}`}
                      >
                        <div className="pd-spec-label">
                          {field.label}
                        </div>

                        <div className="pd-spec-value">
                          {displayValue(field)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* RELATED PRODUCTS */}
        {relatedProducts.length > 0 && (
          <section className="pd-related">
            <div className="pd-section-heading">
              <span className="pd-eyebrow">EXPLORE MORE</span>
              <h2>Related Products</h2>
            </div>

            <div className="pd-related-grid">
              {relatedProducts.map((item) => (
                <Link
                  to={`/products/${item.id}`}
                  className="pd-related-card"
                  key={item.id}
                >
                  <span className="pd-related-media">
                    <ImageOff size={30} />
                    <img
                      src={`${API_URL}/products/${item.id}/image`}
                      alt={item.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  </span>

                  <div>
                    <strong>{item.name}</strong>
                    <span>{money(item.price)}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <div className="pd-buy-bar">
        <div>
          <strong>{money(product.price)}</strong>
          <small>{inStock ? "In stock" : "Out of stock"}</small>
        </div>
        <button
          type="button"
          className={`pd-add-cart-btn ${addedToCart ? "is-added" : ""}`}
          onClick={handleAddToCart}
          disabled={!inStock}
        >
          <ShoppingCart size={18} />
          {!inStock ? "Out of Stock" : addedToCart ? "Added!" : "Add to Cart"}
        </button>
      </div>

      <footer className="pd-footer">
        <Link to="/">
        Vibrant<span>Infotech</span>
        </Link>
        <p>Your destination for printers and printing supplies.</p>
      </footer>
    </div>
  );
}