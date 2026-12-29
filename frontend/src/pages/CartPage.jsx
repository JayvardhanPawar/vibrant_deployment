import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  ArrowRight,
  Truck,
} from "lucide-react";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { API_URL } from "../services/api";
import { calculateLineTotals, maxQuantity } from "../utils/cartUtils";

const css = `
.cart-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #fdebed;
  --line: #f1dcde;
  --ink: #2f1a1d;
  --muted: #75585c;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --sticky-top: 140px; /* match your Navbar height */
  min-height: 100vh;
  background: linear-gradient(180deg, #fff4f4 0, #fbf9f9 380px);
  color: var(--ink);
}
.cart-page *,
.cart-page *::before,
.cart-page *::after { box-sizing: border-box; }

.cart-page .cart-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(22px, 4vw, 44px) clamp(14px, 3vw, 24px) 72px;
}

/* ---------- Heading ---------- */
.cart-page .cart-heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  margin-bottom: 26px;
}
.cart-page .cart-heading h1 {
  margin: 0 0 6px;
  color: var(--red-3);
  font-size: clamp(1.65rem, 4vw, 2.4rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cart-page .cart-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}
.cart-page .cart-continue-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 18px;
  color: var(--red-2);
  background: #fff;
  border: 1px solid #eec1c5;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}
.cart-page .cart-continue-link:hover {
  color: #fff;
  background: var(--red-2);
}

/* ---------- Layout ---------- */
.cart-page .cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  gap: 24px;
}
.cart-page .cart-items {
  display: grid;
  gap: 14px;
}

/* ---------- Item ---------- */
.cart-page .cart-item {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr);
  grid-template-areas:
    "image info"
    "image footer";
  grid-template-rows: auto 1fr;
  column-gap: 20px;
  row-gap: 14px;
  padding: 18px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: 0 14px 32px -28px rgba(122, 11, 20, 0.6);
  animation: ca-rise 0.5s var(--ease) both;
  animation-delay: calc(min(var(--i, 0), 8) * 60ms);
  transition: border-color 0.2s, box-shadow 0.3s;
}
.cart-page .cart-item:hover {
  border-color: #e9b4b9;
  box-shadow: 0 22px 38px -28px rgba(122, 11, 20, 0.6);
}
.cart-page .cart-item-image {
  grid-area: image;
  align-self: start;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: #d49aa0;
  background: #ffffff;
  border-radius: 14px;
}
.cart-page .cart-item-image img {
  width: 100%;
  height: 100%;
  padding: 8px;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.cart-page .cart-item-info {
  grid-area: info;
  min-width: 0;
}
.cart-page .cart-item-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}
.cart-page .cart-item h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cart-page .cart-item h3 a {
  color: var(--ink);
  text-decoration: none;
}
.cart-page .cart-item h3 a:hover { color: var(--red-1); }

.cart-page .cart-remove-btn {
  flex: none;
  width: 38px;
  height: 38px;
  margin: -6px -6px 0 0;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.cart-page .cart-remove-btn:hover {
  color: var(--red-1);
  background: var(--red-soft);
}
.cart-page .cart-item-price {
  display: block;
  margin-top: 6px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 600;
}
.cart-page .cart-item-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.cart-page .cart-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: #f7f3f3;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}
.cart-page .cart-chip.is-low {
  background: var(--red-soft);
  color: var(--red-2);
}

/* ---------- Quantity + line total ---------- */
.cart-page .cart-item-footer {
  grid-area: footer;
  align-self: end;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.cart-page .cart-quantity {
  display: inline-flex;
  align-items: center;
  border: 1px solid #eec1c5;
  border-radius: 999px;
  overflow: hidden;
}
.cart-page .cart-quantity button {
  width: 40px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 0;
  background: #fff;
  color: var(--red-2);
  cursor: pointer;
  transition: background 0.2s;
}
.cart-page .cart-quantity button:hover:not(:disabled) { background: var(--red-soft); }
.cart-page .cart-quantity button:disabled {
  color: #cdbbbd;
  cursor: not-allowed;
}
.cart-page .cart-quantity span {
  min-width: 34px;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
}
.cart-page .cart-item-total {
  margin-left: auto;
  color: var(--red-2);
  font-size: 19px;
  font-weight: 800;
  white-space: nowrap;
}

/* ---------- Summary ---------- */
.cart-page .cart-summary {
  position: sticky;
  top: var(--sticky-top);
  padding: 24px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: 0 24px 48px -36px rgba(122, 11, 20, 0.65);
}
.cart-page .cart-summary h2 {
  margin: 0 0 18px;
  font-size: 19px;
  font-weight: 800;
}
.cart-page .cart-summary-row,
.cart-page .cart-summary-total {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.cart-page .cart-summary-row {
  margin: 12px 0;
  color: var(--muted);
  font-size: 14px;
}
.cart-page .cart-summary-row strong { color: var(--ink); }
.cart-page .cart-summary-total {
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px dashed #e8c3c7;
  font-weight: 700;
}
.cart-page .cart-summary-total strong {
  color: var(--red-1);
  font-size: 26px;
  letter-spacing: -0.02em;
}
.cart-page .cart-summary-note {
  display: flex;
  gap: 10px;
  margin: 18px 0;
  padding: 12px;
  color: var(--muted);
  background: #fff6f6;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.55;
}
.cart-page .cart-summary-note svg { flex: none; color: var(--red-2); }

/* ---------- Buttons ---------- */
.cart-page .cart-checkout-btn,
.cart-page .cart-shop-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 22px;
  color: #fff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-radius: 14px;
  box-shadow: 0 14px 24px -16px rgba(179, 18, 31, 0.95);
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.2s var(--ease), filter 0.2s;
}
.cart-page .cart-checkout-btn:hover,
.cart-page .cart-shop-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.07);
}
.cart-page .cart-checkout-btn:disabled {
  opacity: .55; cursor: not-allowed; border: 0; transform: none; filter: none;
}
.cart-page .cart-update-box {
  margin: 0 0 18px; padding: 12px 16px; background: #fff6f6;
  border: 1px solid var(--line); border-radius: 12px; color: var(--ink);
  font-size: 13px; line-height: 1.5;
}
.cart-page .cart-update-box button {
  background: white; border: 1px solid var(--red-2); color: var(--red-2);
  border-radius: 8px; padding: 7px 12px; font-weight: 700; cursor: pointer;
}
.cart-page .cart-mobile-bar { display: none; }

/* ---------- Empty ---------- */
.cart-page .cart-empty {
  min-height: 380px;
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: var(--muted);
  background: #fff;
  border: 1.5px dashed #eab4b9;
  border-radius: 24px;
  animation: ca-rise 0.5s var(--ease) both;
}
.cart-page .cart-empty-icon {
  width: 100px;
  height: 100px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: var(--red-1);
  background: var(--red-soft);
}
.cart-page .cart-empty h2 {
  margin: 20px 0 6px;
  color: var(--red-3);
  font-size: 22px;
}
.cart-page .cart-empty p { margin: 0 0 22px; }

@keyframes ca-rise {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}

.cart-page a:focus-visible,
.cart-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 2px;
}
.cart-page .cart-quantity button:focus-visible { outline-offset: -3px; }

/* ---------- Refined layout ---------- */
.cart-page { font-variant-numeric: tabular-nums; }
.cart-page .cart-heading h1,
.cart-page .cart-summary h2,
.cart-page .cart-empty h2,
.cart-page .cart-summary-total strong { font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif; }
.cart-page .cart-heading h1 { letter-spacing: 0; }
.cart-page .cart-heading-side { display: flex; flex-wrap: wrap; align-items: center; gap: 14px; }
.cart-page .cart-progress { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: 12.5px; }
.cart-page .cart-progress li { display: flex; align-items: center; gap: 7px; padding: 5px 12px 5px 5px; border: 1px solid var(--line); border-radius: 999px; background: #fff; color: var(--muted); }
.cart-page .cart-progress span { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: var(--red-soft); color: var(--red-2); font-weight: 800; }
.cart-page .cart-progress .is-current { background: var(--red-2); border-color: var(--red-2); color: #fff; font-weight: 700; }
.cart-page .cart-progress .is-current span { background: #fff; }
.cart-page .cart-update-box { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 14px; padding: 10px 12px 10px 16px; background: #fff; }
.cart-page .cart-update-box p { flex: 1 1 200px; margin: 0; }
.cart-page .cart-update-box.is-alert { background: var(--red-soft); border-color: #e9b4b9; color: var(--red-3); }
.cart-page .cart-item-image { border: 1px solid var(--line); }
.cart-page .cart-item-price { color: var(--ink); }
.cart-page .cart-item-footer { padding-top: 12px; border-top: 1px solid var(--line); }
.cart-page .cart-summary-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 18px; }
.cart-page .cart-summary-head h2 { margin: 0; }
.cart-page .cart-summary-head span { padding: 4px 11px; border-radius: 999px; background: var(--red-soft); color: var(--red-2); font-size: 12px; font-weight: 700; white-space: nowrap; }
.cart-page .cart-summary-row { align-items: baseline; }
.cart-page .cart-summary-total { align-items: baseline; border-top-style: solid; }

/* ---------- Tablet and below ---------- */
@media (max-width: 900px) {
  .cart-page .cart-layout { grid-template-columns: minmax(0, 1fr); }
  .cart-page .cart-summary { position: static; }
  .cart-page .cart-mobile-bar {
    position: sticky;
    bottom: 10px;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    z-index: 20;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
    padding: 10px 10px 10px 18px;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 20px;
    box-shadow: 0 16px 40px -14px rgba(122, 11, 20, 0.45);
  }
  .cart-page .cart-mobile-bar small {
    display: block;
    color: var(--muted);
    font-size: 11px;
  }
  .cart-page .cart-mobile-bar strong {
    color: var(--red-1);
    font-size: 19px;
  }
}

/* ---------- Phones ---------- */
@media (max-width: 600px) {
  .cart-page .cart-item {
    grid-template-columns: 84px minmax(0, 1fr);
    grid-template-areas:
      "image info"
      "footer footer";
    column-gap: 12px;
    padding: 14px;
  }
  .cart-page .cart-item h3 { font-size: 14.5px; }
  .cart-page .cart-item-footer {
    padding-top: 12px;
    border-top: 1px solid var(--line);
  }
  .cart-page .cart-summary { padding: 18px; }
  .cart-page .cart-progress { display: none; }
  .cart-page .cart-summary .cart-checkout-btn { display: none; }
}
@media (max-width: 360px) {
  .cart-page .cart-item { grid-template-columns: 64px minmax(0, 1fr); }
  .cart-page .cart-mobile-bar { padding-left: 12px; }
  .cart-page .cart-mobile-bar .cart-checkout-btn { padding: 0 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .cart-page *,
  .cart-page *::before,
  .cart-page *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", {
    maximumFractionDigits: 2,
  })}`;

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartBaseTotal,
    cartGstTotal,
    cartDeliveryTotal,
    cartGrandTotal,
    cartHasUnavailable,
    canPayCOD,
    canPayOnline,
    cartSyncState,
    cartSyncError,
    cartNotice,
    refreshCart,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const grandTotal = cartGrandTotal;
  const itemLabel = cartCount === 1 ? "item" : "items";

  useEffect(() => { void refreshCart(); }, [refreshCart]);

  const incompatiblePayments = !cartHasUnavailable && !canPayCOD && !canPayOnline;
  const checkoutDisabled = cartSyncState !== "ready" || cartHasUnavailable || incompatiblePayments;

  return (
    <div className="cart-page">
      <style>{css}</style>
      <Navbar />

      <main className="cart-container">
        <div className="cart-heading">
          <div>
            <h1>Shopping Cart</h1>
            <p>
              {cartCount} {itemLabel} in your cart
            </p>
          </div>

          <div className="cart-heading-side">
            {cart.length > 0 && (
              <ol className="cart-progress" aria-label="Checkout progress">
                <li className="is-current" aria-current="step"><span>1</span>Cart</li>
                <li><span>2</span>Checkout</li>
                <li><span>3</span>Confirmation</li>
              </ol>
            )}
            <Link to="/" className="cart-continue-link">
              <ArrowLeft size={17} />
              Continue Shopping
            </Link>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">
              <ShoppingCart size={44} />
            </div>
            <h2>Your cart is empty</h2>
            <p>Explore our printers and printing supplies.</p>

            <Link to="/" className="cart-shop-btn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className={`cart-update-box${cartSyncError || cartHasUnavailable || incompatiblePayments ? " is-alert" : ""}`}>
              {cartSyncState === "checking" ? (
                <span role="status">Checking current prices and stock…</span>
              ) : (
                <>
                  {cartSyncError && <p role="alert">{cartSyncError}</p>}
                  {cartNotice && <p role="status">{cartNotice}</p>}
                  {cartHasUnavailable && <p role="alert">Remove unavailable products before checkout.</p>}
                  {incompatiblePayments && <p role="alert">These products require different payment methods. Place separate orders.</p>}
                  {cartSyncState === "ready" && !cartNotice && !cartHasUnavailable && !incompatiblePayments && (
                    <p>Cart checked against the current product catalogue.</p>
                  )}
                  <button type="button" onClick={refreshCart}>Refresh cart</button>
                </>
              )}
            </div>
            <div className="cart-layout">
              <section className="cart-items" aria-label="Cart items">
                {cart.map((item, index) => {
                  const lowStock = item.stock_quantity <= 5;
                  const line = calculateLineTotals(item);

                  return (
                    <article
                      className="cart-item"
                      key={item.id}
                      style={{ "--i": index }}
                    >
                      <div className="cart-item-image">
                        {item.image_type ? (
                          <img
                            src={`${API_URL}/products/${item.id}/image`}
                            alt={item.name}
                            loading="lazy"
                          />
                        ) : (
                          <ShoppingCart size={32} />
                        )}
                      </div>

                      <div className="cart-item-info">
                        <div className="cart-item-top">
                          <h3>
                            <Link to={`/products/${item.id}`}>{item.name}</Link>
                          </h3>

                          <button
                            type="button"
                            className="cart-remove-btn"
                            onClick={() => removeFromCart(item.id)}
                            aria-label={`Remove ${item.name}`}
                            title="Remove"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>

                        <span className="cart-item-price">
                          {money(item.price)} each{Number(item.price_includes_gst) === 0 ? " (excl. GST)" : ""}
                        </span>

                        <div className="cart-item-meta">
                          <span
                            className={`cart-chip${lowStock ? " is-low" : ""}`}
                          >
                            {item.unavailable || (lowStock
                              ? `Only ${item.stock_quantity} left`
                              : `${item.stock_quantity} available`)}
                          </span>

                          <span className="cart-chip">
                            <Truck size={13} />
                            {Number(item.delivery_charge) > 0
                              ? `${money(item.delivery_charge)} per unit`
                              : "Free delivery"}
                          </span>
                        </div>
                      </div>

                      <div className="cart-item-footer">
                        <div className="cart-quantity">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            disabled={Boolean(item.unavailable) || item.quantity <= 1}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={15} />
                          </button>

                          <span aria-live="polite">{item.quantity}</span>

                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={Boolean(item.unavailable) || item.quantity >= maxQuantity(item)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={15} />
                          </button>
                        </div>

                        <strong className="cart-item-total">
                          {item.unavailable ? "Unavailable" : money(line.subtotal)}
                        </strong>
                      </div>
                    </article>
                  );
                })}
              </section>

              <aside className="cart-summary">
                <div className="cart-summary-head">
                  <h2>Order Summary</h2>
                  <span>{cartCount} {itemLabel}</span>
                </div>

                <div className="cart-summary-row">
                  <span>
                    Items subtotal
                  </span>
                  <strong>{money(cartBaseTotal)}</strong>
                </div>

                {cartGstTotal > 0 && (
                  <div className="cart-summary-row">
                    <span>Additional GST</span><strong>{money(cartGstTotal)}</strong>
                  </div>
                )}

                <div className="cart-summary-row">
                  <span>Delivery charges</span>
                  <strong>
                    {cartDeliveryTotal > 0 ? money(cartDeliveryTotal) : "Free"}
                  </strong>
                </div>

                <div className="cart-summary-total">
                  <span>Estimated total</span>
                  <strong>{money(grandTotal)}</strong>
                </div>

                <p className="cart-summary-note">
                  <Truck size={17} />
                  GST is included where applicable. Delivery charges are calculated
                  per product and quantity. Unavailable items are excluded from totals.
                </p>

                {checkoutDisabled ? (
                  <button type="button" className="cart-checkout-btn" disabled>Proceed to Checkout <ArrowRight size={17} /></button>
                ) : (
                  <Link to="/checkout" className="cart-checkout-btn">Proceed to Checkout <ArrowRight size={17} /></Link>
                )}
              </aside>
            </div>

            <div className="cart-mobile-bar">
              <div>
                <small>Estimated total</small>
                <strong>{money(grandTotal)}</strong>
              </div>

              {checkoutDisabled ? (
                <button type="button" className="cart-checkout-btn" disabled>Checkout <ArrowRight size={17} /></button>
              ) : (
                <Link to="/checkout" className="cart-checkout-btn">Checkout <ArrowRight size={17} /></Link>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}