import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, ShoppingCart, Package, RefreshCw, Check } from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { apiRequest, API_URL } from "../services/api";
import { useCart } from "../context/CartContext";

const css = `
.products-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --line: #f1dcde;
  --ink: #2d171a;
  --muted: #75575b;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  /* Height of your sticky navbar. Change this if the sidebar overlaps it. */
  --nav-offset: 140px;
  min-height: 100vh;
  background: #fdf9f9;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.products-page *, .products-page *::before, .products-page *::after { box-sizing: border-box; }
.products-page button, .products-page input, .products-page select { font-family: inherit; }
.products-page button { cursor: pointer; }
.products-page button:disabled { cursor: not-allowed; }
.products-page a:focus-visible,
.products-page button:focus-visible,
.products-page select:focus-visible,
.products-page input:focus-visible { outline: 2px solid var(--red-1); outline-offset: 2px; }

.products-page .products-container {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: clamp(14px, 2.5vw, 30px) clamp(12px, 2.5vw, 28px) 72px;
}

/* Banner */
.products-page .products-heading {
  padding: clamp(20px, 3.5vw, 36px);
  border-radius: clamp(18px, 2vw, 26px);
  color: #fff;
  background:
    radial-gradient(520px 260px at 92% 10%, rgba(255,255,255,0.18), transparent 70%),
    linear-gradient(135deg, var(--red-1), var(--red-2) 55%, var(--red-3));
}
.products-page .products-heading h1 {
  margin: 0 0 6px;
  color: #fff;
  font-size: clamp(26px, 3.6vw, 40px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.products-page .products-heading p { margin: 0; color: rgba(255,255,255,0.9); line-height: 1.5; }
.products-page .products-search {
  max-width: 600px;
  height: 52px;
  margin-top: 18px;
  padding: 0 8px 0 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 14px;
  background: #fff;
  color: var(--red-1);
  box-shadow: 0 16px 28px -18px rgba(0,0,0,0.6);
}
.products-page .products-search:focus-within { box-shadow: 0 0 0 4px rgba(255,255,255,0.45); }
.products-page .products-search svg { flex-shrink: 0; }
.products-page .products-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font-size: 16px; /* 16px stops iOS zooming on focus */
}
.products-page .icon-button {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 10px;
  background: var(--red-soft);
  color: var(--red-2);
}

/* Category pills */
.products-page .category-pills {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 16px 2px;
  scrollbar-width: none;
}
.products-page .category-pills::-webkit-scrollbar { display: none; }
.products-page .category-pills button {
  flex-shrink: 0;
  min-height: 40px;
  padding: 0 18px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
}
.products-page .category-pills button.selected { background: var(--red-2); border-color: var(--red-2); color: #fff; }

/* Layout */
.products-page .products-layout {
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr);
  align-items: start;
  gap: 22px;
}
.products-page .products-results { min-width: 0; }

/* Sidebar */
.products-page .products-sidebar {
  position: sticky;
  top: var(--nav-offset);
  max-height: calc(100vh - var(--nav-offset) - 20px);
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
}
.products-page .filter-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
}
.products-page .filter-heading h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 800;
}
.products-page .filter-heading .close-filters { display: none; }
.products-page .filter-body { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 4px 18px 16px; }
.products-page .filter-group { display: flex; flex-direction: column; gap: 7px; padding-top: 14px; }
.products-page .filter-group label { font-size: 13px; font-weight: 700; }
.products-page .filter-group select,
.products-page .price-inputs input,
.products-page .products-sort select {
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background-color: #fff;
  color: var(--ink);
  font-size: 14px;
}
.products-page .filter-group select,
.products-page .products-sort select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 32px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23e11d2e' stroke-width='3'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 11px center;
}
.products-page .price-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.products-page .price-inputs input { min-width: 0; }
.products-page .filter-footer { display: flex; gap: 10px; padding: 12px 18px; border-top: 1px solid var(--line); }
.products-page .reset-button,
.products-page .apply-button {
  flex: 1;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
}
.products-page .reset-button { border: 1px solid #ecb9be; background: #fff; color: var(--red-2); }
.products-page .apply-button { display: none; border: 0; background: var(--red-2); color: #fff; }
.products-page .filter-backdrop { display: none; }

/* Toolbar */
.products-page .products-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 14px;
}
.products-page .products-toolbar h2 { margin: 0 0 3px; font-size: 20px; font-weight: 800; }
.products-page .products-toolbar p { margin: 0; color: var(--muted); font-size: 13.5px; }
.products-page .toolbar-actions { display: flex; gap: 10px; }
.products-page .products-sort select { min-width: 190px; }
.products-page .filter-toggle { display: none; }
.products-page .active-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.products-page .active-filters button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 12px;
  border: 1px solid #f5c5ca;
  border-radius: 999px;
  background: var(--red-soft);
  color: var(--red-2);
  font-size: 13px;
  font-weight: 700;
}
.products-page .active-filters .clear-all { border: 0; background: none; text-decoration: underline; }

/* Grid: columns adapt to the space available */
.products-page .products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(230px, 100%), 1fr));
  gap: 18px;
}
.products-page .catalog-product-card {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
}
.products-page .catalog-product-image {
  text-decoration: none;
  aspect-ratio: 4 / 3;
  padding: 16px;
  display: block;
  background: #fff;                      /* was #fff6f6 */
  border-bottom: 1px solid var(--line);  /* separates image from details */
}
.products-page .catalog-product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.6s var(--ease); /* mix-blend-mode removed */
}
.products-page .products-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #b9737b;
  font-size: 12px;
}
.products-page .catalog-off {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--red-1);
  color: #fff;
  font-size: 12px;
  font-weight: 800;
}
.products-page .catalog-product-info { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 14px; }
.products-page .catalog-product-category {
  color: var(--red-2);
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.products-page .catalog-product-name {
  min-height: 2.8em;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  color: var(--ink);
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.4;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.products-page .catalog-product-name:hover { color: var(--red-1); }
.products-page .catalog-product-meta,
.products-page .catalog-warranty { margin: 0; color: var(--muted); font-size: 12.5px; }
.products-page .catalog-product-pricing { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.products-page .catalog-product-pricing strong { font-size: 21px; font-weight: 800; }
.products-page .catalog-product-pricing del { color: #8f777a; font-size: 12.5px; }
.products-page .catalog-stock { margin: 0; font-size: 12.5px; font-weight: 700; color: #18794e; }
.products-page .catalog-stock.out-stock { color: #8b7a7c; }
.products-page .catalog-card-footer { margin-top: auto; padding-top: 8px; }
.products-page .catalog-add-cart {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid var(--red-2);
  border-radius: 12px;
  background: var(--red-2);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}
.products-page .catalog-add-cart svg { flex-shrink: 0; }
.products-page .catalog-add-cart.is-added { background: #fff; color: var(--red-2); }
.products-page .catalog-add-cart:disabled { border-color: #e6dcdd; background: #efe8e9; color: #7d6c6e; }

@media (hover: hover) {
  .products-page .catalog-product-card:hover { transform: translateY(-4px); box-shadow: 0 22px 34px -24px rgba(122,11,20,0.55); }
  .products-page .catalog-product-card:hover img { transform: scale(1.05); }
  .products-page .catalog-add-cart:hover:not(:disabled):not(.is-added) { background: var(--red-3); border-color: var(--red-3); }
}

/* Loading, empty and error states */
.products-page .products-state {
  min-height: 300px;
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px dashed #e5a9af;
  border-radius: 18px;
  background: #fff;
  color: var(--red-1);
  text-align: center;
}
.products-page .products-state h3 { margin: 0; color: var(--ink); font-size: 18px; }
.products-page .products-state p { margin: 0; color: var(--muted); }
.products-page .products-state button {
  min-height: 44px;
  padding: 0 22px;
  border: 0;
  border-radius: 12px;
  background: var(--red-2);
  color: #fff;
  font-weight: 700;
}
.products-page .skeleton-card { aspect-ratio: 3 / 5; max-height: 410px; width: 100%; border-radius: 18px;
  background: linear-gradient(100deg, #f7ecec 30%, #fff8f8 50%, #f7ecec 70%) 0 0 / 200% 100%;
  animation: pr-shimmer 1.3s linear infinite; }
@keyframes pr-shimmer { to { background-position: -200% 0; } }

/* Tablet and phone: filters become a bottom sheet */
@media (max-width: 900px) {
  .products-page .products-layout { grid-template-columns: minmax(0, 1fr); }
  .products-page .filter-backdrop.open { display: block; position: fixed; inset: 0; z-index: 1000; background: rgba(35,8,11,0.5); }
  .products-page .products-sidebar {
    position: fixed;
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1001;
    max-width: 640px;
    max-height: 85vh;
    max-height: 85dvh;
    margin: 0 auto;
    border-radius: 22px 22px 0 0;
    visibility: hidden;
    transform: translateY(100%);
    transition: transform 0.35s var(--ease), visibility 0s 0.35s;
  }
  .products-page .products-sidebar.open { visibility: visible; transform: none; transition: transform 0.35s var(--ease); }
  .products-page .filter-heading .close-filters,
  .products-page .apply-button { display: flex; }
  .products-page .filter-heading .close-filters { display: grid; }
  .products-page .filter-group select,
  .products-page .price-inputs input { font-size: 16px; }
  .products-page .filter-footer { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
  .products-page .filter-toggle {
    min-height: 44px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px solid #ecb9be;
    border-radius: 11px;
    background: #fff;
    color: var(--red-2);
    font-size: 14px;
    font-weight: 700;
  }
}

@media (max-width: 600px) {
  .products-page .products-toolbar { flex-direction: column; align-items: stretch; }
  .products-page .toolbar-actions > * { flex: 1; min-width: 0; }
  .products-page .products-sort select { min-width: 0; }
  .products-page .products-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .products-page .catalog-product-image { aspect-ratio: 1; padding: 10px; }
  .products-page .catalog-product-info { padding: 10px; gap: 5px; }
  .products-page .catalog-product-name { font-size: 13.5px; }
  .products-page .catalog-product-pricing strong { font-size: 17px; }
  .products-page .catalog-add-cart { font-size: 13px; gap: 6px; }
}

@media (max-width: 359px) {
  .products-page .products-grid { grid-template-columns: minmax(0, 1fr); }
}

@media (prefers-reduced-motion: reduce) {
  .products-page *, .products-page *::before, .products-page *::after { animation: none !important; transition: none !important; }
}
`;

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

function getProductText(product) {
  return [
    product.name,
    product.description,
    product.category,
    product.brand,
    product.model,
    product.sku,
    JSON.stringify(product.specifications || {}),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

function normalizeFilterText(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function parseSpecifications(value) {
  if (typeof value === "string") {
    try {
      return JSON.parse(value);
    } catch {
      return [];
    }
  }
  return value || [];
}

const SPEC_LABELS = {
  technology: ["technology", "printing technology"],
  printerType: ["printer type", "print type", "colour mode", "color mode"],
  format: ["paper format", "paper size", "format"],
  functionType: ["function", "function type", "printer function"],
};

function getSpecificationValue(product, key) {
  const labels = SPEC_LABELS[key] || [];
  const specifications = parseSpecifications(product?.specifications);
  const sections = Array.isArray(specifications)
    ? specifications
    : Array.isArray(specifications?.sections)
      ? specifications.sections
      : [];

  for (const section of sections) {
    for (const field of section?.fields || []) {
      const label = normalizeFilterText(field?.label);
      if (labels.some((candidate) => label === normalizeFilterText(candidate))) {
        const value = String(field?.value ?? "").trim();
        if (value) return value;
      }
    }
  }

  // Backward compatibility for products whose API exposes classification
  // values as top-level fields rather than inside specifications.
  const directKeys = {
    technology: ["technology"],
    printerType: ["printer_type", "printerType", "printer_type_name"],
    format: ["paper_format", "paperFormat", "format"],
    functionType: ["function_type", "functionType"],
  }[key] || [];

  for (const field of directKeys) {
    const value = String(product?.[field] ?? "").trim();
    if (value) return value;
  }

  return "";
}

function matchesSpecificationFilter(product, key, selectedValue) {
  if (!selectedValue) return true;
  const value = normalizeFilterText(getSpecificationValue(product, key));
  if (!value) return false;

  const option = SPEC_FILTERS[key]?.options?.[selectedValue];
  if (!option) return true;
  const acceptedValues = option.slice(1).map(normalizeFilterText);
  return acceptedValues.includes(value);
}

// Each option lists the spellings it should match.
const SPEC_FILTERS = {
  technology: {
    label: "Technology",
    all: "All technologies",
    options: { laser: ["Laser", "laser"], inkjet: ["Inkjet", "inkjet"], barcode: ["Barcode", "barcode"] },
  },
  printerType: {
    label: "Printer type",
    all: "All types",
    options: {
      colour: ["Colour", "colour", "color"],
      mono: ["Mono", "mono", "monochrome", "black and white", "black/white", "b&w"],
    },
  },
  format: {
    label: "Paper format",
    all: "All formats",
    options: { a3: ["A3", "a3"], a4: ["A4", "a4"] },
  },
  functionType: {
    label: "Function",
    all: "All functions",
    options: {
      single: ["Single Function", "single function", "singlefunction", "single"],
      multi: ["Multifunction", "multifunction", "multi function", "multi-function"],

    },
  },
};

const EMPTY_FILTERS = {
  brand: "",
  technology: "",
  printerType: "",
  format: "",
  functionType: "",
  availability: "",
  minPrice: "",
  maxPrice: "",
};

function getUniqueValues(products, field) {
  return [
    ...new Set(
      products
        .map((product) => product[field])
        .filter((value) => value && String(value).trim())
        .map(String)
    ),
  ].sort((a, b) => a.localeCompare(b));
}

function ProductImage({ product }) {
  const [failed, setFailed] = useState(false);

  if (!product.image_type || failed) {
    return (
      <div className="products-image-placeholder">
        <Package size={40} />
        <span>Image unavailable</span>
      </div>
    );
  }

  return (
    <img
      src={`${API_URL}/products/${product.id}/image`}
      alt={product.name}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function ProductCard({ product, added, onAdd, cartMessage }) {
  const stock = Number(product.stock_quantity || 0);
  const price = Number(product.price || 0);
  const mrp = Number(product.mrp || 0);
  const discounted = mrp > price;
  const stockClass = stock <= 0 ? "out-stock" : "";

  return (
    <article className="catalog-product-card">
      <Link to={`/products/${product.id}`} className="catalog-product-image">
        <ProductImage product={product} />
        {discounted && (
          <span className="catalog-off">{Math.round((1 - price / mrp) * 100)}% off</span>
        )}
      </Link>

      <div className="catalog-product-info">
        <span className="catalog-product-category">{product.category || "Printer Product"}</span>
        <Link to={`/products/${product.id}`} className="catalog-product-name">
          {product.name}
        </Link>
        {(product.brand || product.model) && (
          <p className="catalog-product-meta">
            {[product.brand, product.model].filter(Boolean).join(" · ")}
          </p>
        )}
        <div className="catalog-product-pricing">
          <strong>{money(price)}</strong>
          {discounted && <del>{money(mrp)}</del>}
        </div>
        {Number(product.price_includes_gst ?? 1) === 0 && <small>GST extra</small>}
        <p className={`catalog-stock ${stockClass}`}>
          {stock <= 0 ? "Out of stock" : "In stock"}
        </p>
        {product.warranty && <p className="catalog-warranty">Warranty: {product.warranty}</p>}

        <div className="catalog-card-footer">
          <button
            type="button"
            className={`catalog-add-cart ${added ? "is-added" : ""}`}
            disabled={stock <= 0}
            onClick={() => onAdd(product)}
          >
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
            {stock <= 0 ? "Out of stock" : added ? "Added" : "Add to cart"}
          </button>
          {cartMessage && <p role="alert" className="catalog-stock out-stock">{cartMessage}</p>}
        </div>
      </div>
    </article>
  );
}

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useCart();
  const urlSearch = searchParams.get("search") || "";
  const urlCategory = searchParams.get("category") || "";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState(urlSearch);
  const [category, setCategory] = useState(urlCategory);
  const [filters, setFilters] = useState(() => ({
    ...EMPTY_FILTERS,
    brand: searchParams.get("brand") || "",
    technology: searchParams.get("technology") || "",
    printerType: searchParams.get("printerType") || "",
    format: searchParams.get("format") || "",
    functionType: searchParams.get("functionType") || "",
    availability: searchParams.get("availability") || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
  }));
  const [sort, setSort] = useState("newest");
  const [addedProductId, setAddedProductId] = useState(null);
  const [cartFeedback, setCartFeedback] = useState(null);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const addedTimer = useRef(null);

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");
        const data = await apiRequest("/products");
        if (active) setProducts(data.products || []);
      } catch (err) {
        if (active) setError(err.message || "Unable to load products.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();
    return () => {
      active = false;
    };
  }, [reloadKey]);

  // Keep filters in sync with navbar category/search links.
  useEffect(() => setSearch(urlSearch), [urlSearch]);
  useEffect(() => setCategory(urlCategory), [urlCategory]);

  useEffect(() => {
    setFilters({
      ...EMPTY_FILTERS,
      brand: searchParams.get("brand") || "",
      technology: searchParams.get("technology") || "",
      printerType: searchParams.get("printerType") || "",
      format: searchParams.get("format") || "",
      functionType: searchParams.get("functionType") || "",
      availability: searchParams.get("availability") || "",
      minPrice: searchParams.get("minPrice") || "",
      maxPrice: searchParams.get("maxPrice") || "",
    });
  }, [searchParams]);

  useEffect(() => {
    if (searchParams.get("view") !== "brands" || searchParams.get("brand")) return undefined;
    setFiltersOpen(true);
    const timer = window.setTimeout(() => {
      document.getElementById("filter-brand")?.focus();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [searchParams]);

  useEffect(() => () => clearTimeout(addedTimer.current), []);

  // While the mobile filter sheet is open: lock scroll, close on Escape or resize.
  useEffect(() => {
    if (!filtersOpen) return undefined;

    const desktop = window.matchMedia("(min-width: 901px)");
    const close = () => setFiltersOpen(false);
    const onKey = (event) => event.key === "Escape" && close();
    const onResize = (event) => event.matches && close();
    const previousOverflow = document.body.style.overflow;

    if (desktop.matches) return undefined;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [filtersOpen]);

  const categories = useMemo(() => getUniqueValues(products, "category"), [products]);
  const brands = useMemo(() => getUniqueValues(products, "brand"), [products]);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    const { brand, availability, minPrice, maxPrice } = filters;
    const same = (a, b) => String(a || "").toLowerCase() === b.toLowerCase();

    const result = products.filter((product) => {
      const text = getProductText(product);
      const price = Number(product.price || 0);
      const inStock = Number(product.stock_quantity || 0) > 0;

      return (
        (!query || text.includes(query)) &&
        (!category || same(product.category, category)) &&
        (!brand || same(product.brand, brand)) &&
        Object.keys(SPEC_FILTERS).every((key) =>
          matchesSpecificationFilter(product, key, filters[key])
        ) &&
        (availability !== "in-stock" || inStock) &&
        (availability !== "out-of-stock" || !inStock) &&
        (minPrice === "" || price >= Number(minPrice)) &&
        (maxPrice === "" || price <= Number(maxPrice))
      );
    });

    const sorters = {
      "price-low": (a, b) => Number(a.price) - Number(b.price),
      "price-high": (a, b) => Number(b.price) - Number(a.price),
      name: (a, b) => String(a.name || "").localeCompare(String(b.name || "")),
      newest: (a, b) => Number(b.id) - Number(a.id),
    };

    return result.sort(sorters[sort]);
  }, [products, search, category, filters, sort]);

  function setParam(key, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  }

  function setFilter(key, value) {
    setFilters((current) => ({ ...current, [key]: value }));
    const next = new URLSearchParams(searchParams);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key === "brand" && value) next.delete("view");
    setSearchParams(next, { replace: true });
  }

  function updateCategory(value) {
    setCategory(value);
    setParam("category", value);
  }

  function clearSearch() {
    setSearch("");
    setParam("search", "");
  }

  function clearFilters() {
    setSearch("");
    setCategory("");
    setFilters(EMPTY_FILTERS);
    setSort("newest");
    setSearchParams({});
  }

  function handleAddToCart(product) {
    const result = addToCart(product);
    clearTimeout(addedTimer.current);
    if (!result.ok) {
      setAddedProductId(null);
      setCartFeedback({ id: product.id, message: result.message });
      return;
    }
    setCartFeedback(null);
    setAddedProductId(product.id);
    addedTimer.current = setTimeout(() => setAddedProductId(null), 1800);
  }

  // Chips for the filters currently applied; clicking one removes it.
  const chips = [];
  if (search) chips.push(["search", `Search: ${search}`, clearSearch]);
  if (category) chips.push(["category", category, () => updateCategory("")]);
  Object.entries(filters).forEach(([key, value]) => {
    if (value === "") return;
    let text = value;
    if (SPEC_FILTERS[key]) text = SPEC_FILTERS[key].options[value][0];
    if (key === "availability") text = value === "in-stock" ? "In stock" : "Out of stock";
    if (key === "minPrice") text = `Min ${money(value)}`;
    if (key === "maxPrice") text = `Max ${money(value)}`;
    chips.push([key, text, () => setFilter(key, "")]);
  });

  // Search has its own box, so it is not counted on the Filters button.
  const filterCount = chips.filter(([key]) => key !== "search").length;

  const renderSelect = (id, label, value, onChange, allLabel, options) => (
    <div className="filter-group">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{allLabel}</option>
        {options.map(([optionValue, text]) => (
          <option key={optionValue} value={optionValue}>
            {text}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="products-page">
      <style>{css}</style>
      <Navbar />

      <main className="products-container">
        <header className="products-heading">
          <h1>Explore Products</h1>
          <p>Find printers, toners, cartridges and printing accessories.</p>

          <form className="products-search" role="search" onSubmit={(event) => event.preventDefault()}>
            <Search size={19} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search product, brand or model"
              aria-label="Search products"
              enterKeyHint="search"
            />
            {search && (
              <button type="button" className="icon-button" onClick={clearSearch} aria-label="Clear search">
                <X size={17} />
              </button>
            )}
          </form>
        </header>

        <nav className="category-pills" aria-label="Categories">
          {["", ...categories].map((item) => {
            const selected = item.toLowerCase() === category.toLowerCase();
            return (
              <button
                key={item || "all"}
                type="button"
                className={selected ? "selected" : ""}
                aria-pressed={selected}
                onClick={() => updateCategory(item)}
              >
                {item || "All products"}
              </button>
            );
          })}
        </nav>

        <div className="products-layout">
          <div
            className={`filter-backdrop ${filtersOpen ? "open" : ""}`}
            onClick={() => setFiltersOpen(false)}
          />

          <aside id="product-filters" className={`products-sidebar ${filtersOpen ? "open" : ""}`} aria-label="Filters">
            <div className="filter-heading">
              <h2>
                <SlidersHorizontal size={18} />
                Filters
              </h2>
              <button
                type="button"
                className="icon-button close-filters"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>

            <div className="filter-body">
              {renderSelect("filter-brand", "Brand", filters.brand, (v) => setFilter("brand", v),
                "All brands", brands.map((item) => [item, item]))}

              {Object.entries(SPEC_FILTERS).map(([key, { label, all, options }]) => (
                <div key={key}>
                  {renderSelect(`filter-${key}`, label, filters[key], (v) => setFilter(key, v),
                    all, Object.entries(options).map(([value, [text]]) => [value, text]))}
                </div>
              ))}

              {renderSelect("filter-stock", "Availability", filters.availability,
                (v) => setFilter("availability", v), "All products",
                [["in-stock", "In stock"], ["out-of-stock", "Out of stock"]])}

              <div className="filter-group">
                <label htmlFor="filter-min">Price range</label>
                <div className="price-inputs">
                  <input
                    id="filter-min"
                    type="number"
                    inputMode="numeric"
                    min="0"
                    placeholder="Min ₹"
                    value={filters.minPrice}
                    onChange={(event) => setFilter("minPrice", event.target.value)}
                  />
                  <input
                    type="number"
                    inputMode="numeric"
                    min="0"
                    placeholder="Max ₹"
                    aria-label="Maximum price"
                    value={filters.maxPrice}
                    onChange={(event) => setFilter("maxPrice", event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="filter-footer">
              <button type="button" className="reset-button" onClick={clearFilters}>
                <RefreshCw size={15} />
                Reset
              </button>
              <button type="button" className="apply-button" onClick={() => setFiltersOpen(false)}>
                Show {filteredProducts.length} results
              </button>
            </div>
          </aside>

          <section className="products-results">
            <div className="products-toolbar">
              <div>
                <h2>{category || "All products"}</h2>
                <p aria-live="polite">
                  {loading ? "Loading…" : `Showing ${filteredProducts.length} of ${products.length} products`}
                </p>
              </div>

              <div className="toolbar-actions">
                <button
                  type="button"
                  className="filter-toggle"
                  aria-expanded={filtersOpen}
                  aria-controls="product-filters"
                  onClick={() => setFiltersOpen(true)}
                >
                  <SlidersHorizontal size={17} />
                  Filters{filterCount > 0 && ` (${filterCount})`}
                </button>
                <div className="products-sort">
                  <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort products">
                    <option value="newest">Newest first</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                  </select>
                </div>
              </div>
            </div>

            {chips.length > 0 && (
              <div className="active-filters">
                {chips.map(([key, text, remove]) => (
                  <button key={key} type="button" onClick={remove} aria-label={`Remove filter ${text}`}>
                    {text} <X size={14} />
                  </button>
                ))}
                <button type="button" className="clear-all" onClick={clearFilters}>
                  Clear all
                </button>
              </div>
            )}

            {loading ? (
              <div className="products-grid" aria-hidden="true">
                {Array.from({ length: 6 }, (_, index) => (
                  <div key={index} className="skeleton-card" />
                ))}
              </div>
            ) : error ? (
              <div className="products-state" role="alert">
                <p>{error}</p>
                <button type="button" onClick={() => setReloadKey((key) => key + 1)}>
                  Try again
                </button>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="products-state">
                <Package size={42} />
                <h3>No products found</h3>
                <p>Try changing your search or filters.</p>
                <button type="button" onClick={clearFilters}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="products-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    added={addedProductId === product.id}
                    cartMessage={cartFeedback?.id === product.id ? cartFeedback.message : ""}
                    onAdd={handleAddToCart}
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}