import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import RazorpayPayment from "../components/RazorpayPayment";
import { useCart } from "../context/CartContext";
import { customerApiRequest, getCustomerToken } from "../services/customerApi";
import { calculateCartTotals, calculateLineTotals, cartFingerprint, getCartPaymentOptions } from "../utils/cartUtils";
import {
  checkoutRequestBody,
  clearPendingCheckout,
  createCheckoutAttempt,
  isDefinitiveCheckoutRejection,
  readPendingCheckout,
  savePendingCheckout
} from "../utils/checkoutRequest";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export default function Checkout() {
  const navigate = useNavigate();
  const {
    cart, cartBaseTotal, cartGstTotal, cartDeliveryTotal, cartGrandTotal,
    canPayCOD, canPayOnline, cartHasUnavailable, cartSyncState, cartSyncError,
    cartNotice, refreshCart, removeOrderedItems
  } = useCart();
  const [addresses, setAddresses] = useState([]);
  const [addressId, setAddressId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const placingRef = useRef(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);
  const [pendingAttempt, setPendingAttempt] = useState(() => readPendingCheckout(getCustomerToken()));
  const hasCart = cart.length > 0;
  const noPaymentAvailable = !canPayCOD && !canPayOnline;

  useEffect(() => {
    if (!canPayCOD && canPayOnline) setPaymentMethod("razorpay");
    else if (!canPayOnline && canPayCOD) setPaymentMethod("cod");
  }, [canPayCOD, canPayOnline]);

  useEffect(() => {
    // Clearing a successfully ordered cart must not redirect away from
    // the order confirmation screen.
    if (success) return;
    if (!getCustomerToken()) {
      navigate("/login?redirect=/checkout", { replace: true });
    } else if (!hasCart && !pendingAttempt) {
      navigate("/cart", { replace: true });
    }
  }, [navigate, hasCart, success, pendingAttempt]);

  useEffect(() => {
    if (success || !hasCart || !getCustomerToken()) return;
    let active = true;
    setLoading(true);
    void refreshCart();
    customerApiRequest("/customer/addresses")
      .then((data) => {
        if (!active) return;
        const rows = data.addresses || [];
        setAddresses(rows);
        const preferred = rows.find((a) => a.is_default) || rows[0];
        if (preferred) setAddressId(String(preferred.id));
      })
      .catch((e) => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [refreshCart, hasCart, success]);

  async function sendCheckoutAttempt(attempt) {
    try {
      const data = await customerApiRequest("/orders", {
        method: "POST",
        body: JSON.stringify(checkoutRequestBody(attempt))
      });
      if (!data.order?.order_number) {
        throw new Error("Order confirmation was not received.");
      }

      // Update the persisted cart before clearing the recoverable request.
      removeOrderedItems(attempt.items);
      clearPendingCheckout(attempt);
      setPendingAttempt(null);
      setSuccess({ ...data.order, replayed: Boolean(data.replayed) });
    } catch (error) {
      if (isDefinitiveCheckoutRejection(error)) {
        clearPendingCheckout(attempt);
        setPendingAttempt(null);
        setError(error.message);
        await refreshCart();
      } else {
        // Never generate a new request ID for an ambiguous result.
        // Retrying this exact payload retrieves any order that already committed.
        setError(error.data?.code === "CHECKOUT_REQUEST_CONFLICT"
          ? error.message
          : "Order confirmation could not be verified. Retry the same order or check My Orders.");
      }
    }
  }

  async function retryPendingOrder() {
    if (!pendingAttempt || placingRef.current || success) return;
    placingRef.current = true;
    setPlacing(true);
    setError("");
    try {
      await sendCheckoutAttempt(pendingAttempt);
    } finally {
      placingRef.current = false;
      setPlacing(false);
    }
  }

  async function placeOrder(e) {
    e.preventDefault();
    if (placingRef.current || success || pendingAttempt) return;
    setError("");
    if (cartHasUnavailable) {
      setError("Remove unavailable products from your cart before placing an order.");
      return;
    }
    if (noPaymentAvailable) {
      setError("Your cart contains products with incompatible payment restrictions. Please place separate orders.");
      return;
    }
    if ((paymentMethod === "cod" && !canPayCOD) || (paymentMethod === "razorpay" && !canPayOnline)) {
      setError("The selected payment method is not available for every product in your cart.");
      return;
    }
    if (!addressId) {
      setError("Please add a delivery address in your account before checkout.");
      return;
    }

    placingRef.current = true;
    setPlacing(true);
    try {
      // Re-fetch before sending the order. If prices, GST, quantity or
      // payment rules changed, let the customer review the new summary.
      const expected = cartFingerprint(cart);
      const refreshed = await refreshCart();
      if (!refreshed.ok) throw new Error(refreshed.message);
      if (cartFingerprint(refreshed.items) !== expected) {
        setError("Your cart changed. Review the updated order summary and place your order again.");
        return;
      }

      const options = getCartPaymentOptions(refreshed.items);
      if (refreshed.items.length === 0 || refreshed.items.some(item => item.unavailable) ||
          (paymentMethod === "cod" ? !options.canPayCOD : !options.canPayOnline)) {
        setError("This cart is no longer available for the selected payment method.");
        return;
      }

      const attempt = createCheckoutAttempt(getCustomerToken(), {
        address_id: Number(addressId),
        payment_method: paymentMethod,
        items: refreshed.items,
        expected_total: calculateCartTotals(refreshed.items).cartGrandTotal
      });
      savePendingCheckout(attempt);
      setPendingAttempt(attempt);
      await sendCheckoutAttempt(attempt);
    } catch (e) {
      setError(e.message);
    } finally {
      placingRef.current = false;
      setPlacing(false);
    }
  }

  const itemCount = cart.reduce((total, item) => total + Number(item.quantity || 0), 0);
  const isRazorpay = success?.payment_method === "razorpay";
  const isCancelled = success?.order_status === "cancelled";
  const needsPayment = isRazorpay && !isCancelled && ["pending", "failed"].includes(success.payment_status);
  const tone = isCancelled ? "is-cancelled" : needsPayment || (!success && pendingAttempt) ? "is-waiting" : "";
  const heroTitle = success
    ? (isCancelled ? "Order cancelled" : needsPayment ? "Almost there" : "Thank you!")
    : "Checkout";
  const heroText = success
    ? (isCancelled ? "See the details of this order below." : needsPayment ? "Complete your payment to finish this order." : "We've got your order.")
    : pendingAttempt ? "Let's confirm your last order request." : "Confirm your delivery details and payment preference.";

  const paymentChoices = [
    canPayCOD && { value: "cod", icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2" /><circle cx="12" cy="12" r="2.8" /><path d="M6 12h.01M18 12h.01" /></svg>, title: "Cash on Delivery", text: "Pay when your order arrives" },
    canPayOnline && { value: "razorpay", icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6.5 15h4" /></svg>, title: "Online payment (Razorpay)", text: "Verified before your order is confirmed" }
  ].filter(Boolean);

  return (
    <div className="checkout-page">
      <style>{styles}</style>
      <Navbar />

      <header className="checkout-hero">
        <div className="checkout-hero-inner">
          <div>
            <h1 className="checkout-title">{heroTitle}</h1>
            <p className="checkout-subtitle">
              {heroText}
            </p>
          </div>
          <ol className="checkout-progress" aria-label="Checkout progress">
            <li className="is-done"><span>✓</span>Cart</li>
            <li className={success ? "is-done" : "is-current"} aria-current={success ? undefined : "step"}>
              <span>{success ? "✓" : "2"}</span>Checkout
            </li>
            <li className={success ? "is-current" : ""} aria-current={success ? "step" : undefined}>
              <span>3</span>Confirmation
            </li>
          </ol>
        </div>
      </header>

      <main className="checkout-main">
        {success ? (
          <section className="checkout-panel checkout-result">
            <div className={`checkout-badge ${tone}`} aria-hidden="true">{isCancelled ? "✕" : needsPayment ? "!" : "✓"}</div>
            <h2>{isCancelled ? "Order cancelled" : success.payment_method === "razorpay"
              ? (success.payment_status === "paid" ? "Payment verified" : needsPayment ? "Order received — payment required" : "Order received")
              : (success.replayed ? "Previous order confirmed" : "Order request received")}</h2>
            <p className="checkout-muted">Your order number is</p>
            <p className="checkout-order-number">{success.order_number}</p>
            <div className="checkout-receipt">
              <div className="checkout-row"><span>Items subtotal</span><strong>{money(success.subtotal)}</strong></div>
              <div className="checkout-row"><span>Delivery charges</span><strong>{money(success.shipping_charge)}</strong></div>
              {isRazorpay && <div className="checkout-row"><span>Payment status</span><strong className="checkout-status">{success.payment_status}</strong></div>}
              <div className="checkout-row checkout-total"><strong>Order total</strong><strong>{money(success.total_amount)}</strong></div>
            </div>
            <p className="checkout-note">{success.replayed ? "This request had already been processed. No duplicate order was created." : "Your order has been placed with delivery charges calculated from the products in your cart."}</p>
            {isRazorpay && <div className="checkout-pay">
              {success.payment_status === "pending" && <p className="checkout-banner">Your stock is reserved. Complete payment below or resume it from My Orders. If you no longer want this order, cancel it from the order details.</p>}
              {success.order_status === "cancelled" && success.payment_status === "paid" && <p className="checkout-banner">Contact support to arrange your refund.</p>}
              <RazorpayPayment order={success} buttonClass="checkout-button"
                onUpdate={(patch) => setSuccess(previous => ({ ...previous, ...patch }))} />
            </div>}
            <div className="checkout-actions">
              <button onClick={() => navigate("/account/orders")} className={`checkout-button${needsPayment ? " is-secondary" : ""}`}>View my orders</button>
              <Link to="/products" className="checkout-link">Continue shopping</Link>
            </div>
          </section>
        ) : pendingAttempt ? (
          <section className="checkout-panel checkout-result">
            <div className={`checkout-badge ${tone}`} aria-hidden="true">{placing ? "…" : "!"}</div>
            <h2>{placing ? "Checking order confirmation…" : "Previous checkout needs confirmation"}</h2>
            <div className="checkout-receipt">
              <div className="checkout-row"><span>Items</span><strong>{pendingAttempt.items.reduce((total, item) => total + item.quantity, 0)}</strong></div>
              <div className="checkout-row"><span>Payment method</span><strong>{pendingAttempt.payment_method === "cod" ? "Cash on Delivery" : "Online payment"}</strong></div>
              <div className="checkout-row checkout-total"><strong>Order total</strong><strong>{money(pendingAttempt.expected_total)}</strong></div>
            </div>
            <p className="checkout-note">Retrying will use the same order request. If it was already placed, the original order will be returned.</p>
            {error && <p role="alert" className="checkout-error">{error}</p>}
            <div className="checkout-actions">
              <button type="button" className="checkout-button" disabled={placing} onClick={retryPendingOrder}>{placing ? "Please wait…" : "Retry same order"}</button>
              <Link to="/account/orders" className="checkout-link">Check My Orders</Link>
            </div>
          </section>
        ) : loading ? (
          <div className="checkout-grid" role="status" aria-label="Loading your saved addresses">
            <div className="checkout-panel checkout-skeleton"><i /><i /><i /></div>
            <div className="checkout-panel checkout-skeleton"><i /><i /><i /></div>
          </div>
        ) : (
          <form onSubmit={placeOrder} className="checkout-grid">
            <div className="checkout-column">
              <section className="checkout-panel">
                <div className="checkout-heading">
                  <span className="checkout-step">1</span>
                  <h2>Delivery address</h2>
                </div>
                {addresses.length ? (
                  <div className="checkout-options">
                    {addresses.map((a) => (
                      <label key={a.id} className={`checkout-option${addressId === String(a.id) ? " is-selected" : ""}`}>
                        <input type="radio" name="address" value={a.id} checked={addressId === String(a.id)} onChange={() => setAddressId(String(a.id))} />
                        <span className="checkout-option-body">
                          <span className="checkout-option-title">
                            {a.full_name}
                            {a.is_default ? <small className="checkout-default">Default</small> : null}
                          </span>
                          <span className="checkout-option-text">
                            {a.address_line1}{a.address_line2 ? `, ${a.address_line2}` : ""}, {a.city}, {a.state} - {a.pincode}
                          </span>
                          <span className="checkout-option-text">Mobile: {a.mobile}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="checkout-empty">You haven't saved a delivery address yet. Add one from your account, then return to checkout.</p>
                )}
                <Link to="/account" className="checkout-link checkout-manage">Manage delivery addresses →</Link>
              </section>

              <section className="checkout-panel">
                <div className="checkout-heading">
                  <span className="checkout-step">2</span>
                  <h2>Payment method</h2>
                </div>
                <div className="checkout-options">
                  {paymentChoices.map((p) => (
                    <label key={p.value} className={`checkout-option${paymentMethod === p.value ? " is-selected" : ""}`}>
                      <input type="radio" name="payment" value={p.value} checked={paymentMethod === p.value} onChange={() => setPaymentMethod(p.value)} />
                      <span className="checkout-icon" aria-hidden="true">{p.icon}</span>
                      <span className="checkout-option-body">
                        <span className="checkout-option-title">{p.title}</span>
                        <span className="checkout-option-text">{p.text}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {cartHasUnavailable && <p role="alert" className="checkout-error">Remove unavailable items from your cart before checkout.</p>}
                {!cartHasUnavailable && noPaymentAvailable && <p role="alert" className="checkout-error">Your cart has products with conflicting payment restrictions. Please place separate orders.</p>}
                <p className="checkout-note">Delivery charges are calculated automatically. Online payments are verified before orders can be confirmed.</p>
              </section>
            </div>

            <aside className="checkout-panel checkout-summary">
              <div className="checkout-heading checkout-summary-heading">
                <h2>Order summary</h2>
                <span className="checkout-count">{itemCount} {itemCount === 1 ? "item" : "items"}</span>
              </div>
              {cartSyncState === "checking" && <p role="status" className="checkout-banner">Checking latest prices and availability…</p>}
              {cartNotice && <p role="status" className="checkout-banner">{cartNotice}</p>}
              {cartSyncError && (
                <div role="alert" className="checkout-error">
                  <span>{cartSyncError}</span>
                  <button type="button" onClick={refreshCart} className="checkout-retry">Retry</button>
                </div>
              )}

              <div className="checkout-items">
                {cart.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <span className="checkout-thumb" aria-hidden="true">{String(item.name || "?").charAt(0).toUpperCase()}</span>
                    <span className="checkout-item-info">
                      {item.name} × {item.quantity}
                      <small>Delivery: {money(item.delivery_charge)} × {item.quantity}</small>
                    </span>
                    <strong>{item.unavailable ? "Unavailable" : money(calculateLineTotals(item).subtotal)}</strong>
                  </div>
                ))}
              </div>

              <div className="checkout-row">
                <span>Items subtotal</span><strong>{money(cartBaseTotal)}</strong>
              </div>
              {cartGstTotal > 0 && (
                <div className="checkout-row"><span>Additional GST</span><strong>{money(cartGstTotal)}</strong></div>
              )}
              <div className="checkout-row">
                <span>Delivery charges</span><strong>{money(cartDeliveryTotal)}</strong>
              </div>
              <div className="checkout-row checkout-total">
                <strong>Estimated total</strong><strong>{money(cartGrandTotal)}</strong>
              </div>
              <p className="checkout-note">
                GST is included where applicable. Delivery is charged per product and quantity. Unavailable items are excluded from totals.
              </p>
              {error && <p role="alert" className="checkout-error">{error}</p>}
              <button disabled={placing || !addresses.length || !addressId || noPaymentAvailable || cartHasUnavailable || cartSyncState !== "ready"} type="submit" className="checkout-button checkout-submit">
                {placing ? "Placing order…" : paymentMethod === "razorpay" ? "Reserve order & continue to payment" : "Place order →"}
              </button>
              <Link to="/cart" className="checkout-link checkout-back">← Back to cart</Link>
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}

const styles = `
.checkout-page { min-height: 100vh; background: #fbf6f5; color: #351b20; }
.checkout-page h2 { margin: 0; font-size: 19px; }

.checkout-hero { background: linear-gradient(120deg, #7f0c1b, #c91f32 60%, #e5485a); color: #fff; }
.checkout-hero-inner { box-sizing: border-box; max-width: 1050px; margin: 0 auto; padding: 34px 18px 62px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 20px; }
.checkout-title { margin: 0; color: #fff; font-size: 34px; letter-spacing: -.02em; }
.checkout-subtitle { margin: 6px 0 0; color: #ffe3e6; }
.checkout-progress { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; font-size: 13px; }
.checkout-progress li { display: flex; align-items: center; gap: 7px; padding: 6px 12px 6px 6px; border-radius: 99px; background: rgba(0,0,0,.18); }
.checkout-progress span { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: rgba(255,255,255,.22); font-weight: 700; }
.checkout-progress .is-current { background: #fff; color: #8f0f1f; font-weight: 700; }
.checkout-progress .is-current span { background: #c91f32; color: #fff; }

.checkout-main { box-sizing: border-box; position: relative; width: 100%; max-width: 1050px; margin: -34px auto 0; padding: 0 18px 70px; }
.checkout-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(280px, .9fr); gap: 22px; align-items: start; }
.checkout-column { display: grid; gap: 22px; min-width: 0; }
.checkout-panel { box-sizing: border-box; min-width: 0; overflow-wrap: anywhere; background: #fff; border: 1px solid #f3dfe1; border-radius: 20px; padding: 24px; box-shadow: 0 16px 40px rgba(110,20,30,.08); }
.checkout-summary { position: sticky; top: 90px; }

.checkout-heading { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
.checkout-step { display: grid; place-items: center; flex-shrink: 0; width: 34px; height: 34px; border-radius: 11px; background: #fdebed; color: #b0172a; font-weight: 800; }
.checkout-summary-heading { justify-content: space-between; }
.checkout-count { background: #fdebed; color: #9f1020; border-radius: 99px; padding: 4px 11px; font-size: 12px; font-weight: 700; white-space: nowrap; }

.checkout-options { display: grid; gap: 12px; }
.checkout-option { display: flex; align-items: flex-start; gap: 13px; padding: 16px; border: 2px solid #efe0e2; border-radius: 14px; cursor: pointer; transition: border-color .15s, background .15s, box-shadow .15s; }
.checkout-option:hover { border-color: #e6a4ac; }
.checkout-option.is-selected { border-color: #d5283a; background: #fff6f7; box-shadow: 0 0 0 4px rgba(213,40,58,.09); }
.checkout-option:has(input:focus-visible) { outline: 3px solid #351b20; outline-offset: 2px; }
.checkout-option input { flex-shrink: 0; width: 18px; height: 18px; margin: 2px 0 0; accent-color: #c91f32; }
.checkout-option-body { display: block; min-width: 0; }
.checkout-option-title { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; font-weight: 700; }
.checkout-option-text { display: block; margin-top: 4px; color: #795c60; font-size: 14px; line-height: 1.5; }
.checkout-default { background: #e3f5ea; color: #0f6e40; border-radius: 99px; padding: 2px 9px; font-size: 11px; }
.checkout-icon { font-size: 24px; line-height: 1; }
.checkout-empty { margin: 0; padding: 18px; border: 2px dashed #ecc5ca; border-radius: 14px; color: #795c60; }
.checkout-manage { display: inline-block; margin-top: 16px; font-weight: 700; font-size: 14px; }

.checkout-muted, .checkout-note { color: #795c60; }
.checkout-note { font-size: 12.5px; line-height: 1.55; }
.checkout-banner { background: #fff7e6; color: #7a5200; border-radius: 10px; padding: 10px 12px; font-size: 13px; }
.checkout-error { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; background: #fdecee; color: #9c1423; border: 1px solid #f6c3c9; border-radius: 10px; padding: 10px 12px; font-size: 14px; }
.checkout-retry { background: #fff; color: #9c1423; border: 1px solid #d5283a; border-radius: 8px; padding: 6px 14px; font-weight: 700; cursor: pointer; }

.checkout-items { margin-bottom: 14px; max-height: 260px; overflow-y: auto; }
.checkout-item { display: flex; align-items: center; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f3e6e8; }
.checkout-thumb { display: grid; place-items: center; flex-shrink: 0; width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #fde4e7, #fff3f4); color: #b0172a; font-weight: 800; }
.checkout-item-info { flex: 1; min-width: 0; font-weight: 600; }
.checkout-item-info small { display: block; margin-top: 4px; color: #795c60; font-weight: 400; }
.checkout-item > strong, .checkout-row > strong:last-child { white-space: nowrap; }
.checkout-row { display: flex; justify-content: space-between; gap: 12px; margin-top: 10px; }
.checkout-total { margin-top: 16px; padding-top: 16px; border-top: 2px dashed #eccdd1; font-size: 20px; color: #9f1020; }

.checkout-button { background: linear-gradient(135deg, #d5283a, #a9121f); color: #fff; border: 0; border-radius: 12px; padding: 14px 22px; font-size: 15px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 20px rgba(201,31,50,.28); transition: transform .15s, box-shadow .15s; }
.checkout-button:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 26px rgba(201,31,50,.36); }
.checkout-button:disabled { opacity: .5; cursor: not-allowed; box-shadow: none; }
.checkout-submit { width: 100%; margin-top: 4px; }
.checkout-link { color: #a31324; text-decoration: none; }
.checkout-link:hover { text-decoration: underline; }
.checkout-back { display: block; margin-top: 16px; text-align: center; font-size: 14px; }

.checkout-result { max-width: 520px; margin: 0 auto; text-align: center; padding: 36px 28px; }
.checkout-badge { display: grid; place-items: center; width: 72px; height: 72px; margin: 0 auto 16px; border-radius: 50%; background: #17925a; color: #fff; font-size: 36px; box-shadow: 0 0 0 10px #e3f5ea; animation: checkout-pop .45s ease-out; }
.checkout-badge.is-waiting { background: #b86e00; box-shadow: 0 0 0 10px #fff1d6; }
.checkout-badge.is-cancelled { background: #b42332; box-shadow: 0 0 0 10px #fdecee; }
.checkout-status { text-transform: capitalize; }
.checkout-pay { margin-bottom: 18px; }
.checkout-button.is-secondary { background: #fff; color: #a9121f; border: 2px solid #d5283a; box-shadow: none; }
.checkout-button.is-secondary:hover:not(:disabled) { box-shadow: none; background: #fff6f7; }
.checkout-order-number { display: inline-block; margin: 0; padding: 8px 18px; border: 2px dashed #e6a4ac; border-radius: 10px; font-size: 20px; font-weight: 800; letter-spacing: .04em; }
.checkout-receipt { text-align: left; background: #fbf6f5; border-radius: 14px; padding: 8px 18px 16px; margin: 22px 0; }
.checkout-actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 18px; }

.checkout-skeleton i { display: block; height: 58px; margin-bottom: 12px; border-radius: 12px; background: #f6e9ea; animation: checkout-pulse 1.1s ease-in-out infinite alternate; }
@keyframes checkout-pulse { to { opacity: .45; } }
@keyframes checkout-pop { from { transform: scale(.5); opacity: 0; } }

/* Original color theme */
.checkout-page { background: #ffffff; font-variant-numeric: tabular-nums; }
.checkout-title, .checkout-page h2, .checkout-total strong, .checkout-order-number { font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif; }
.checkout-hero { background: #fff; color: #351b20; }
.checkout-hero-inner { padding-top: 32px; padding-bottom: 22px; }
.checkout-title { color: #9f1020; letter-spacing: 0; }
.checkout-subtitle { color: #795c60; }
.checkout-progress li { background: #fff; border: 1px solid #f0cbd0; color: #795c60; }
.checkout-progress span { background: #fdebed; color: #9f1020; }
.checkout-progress .is-current { background: #c91f32; border-color: #c91f32; color: #fff; }
.checkout-progress .is-current span { background: #fff; color: #c91f32; }
.checkout-main { margin-top: 0; }
.checkout-panel { border-color: #f0cbd0; border-radius: 18px; box-shadow: 0 12px 30px rgba(110,20,30,.05); }
.checkout-step { border-radius: 50%; font-size: 14px; }
.checkout-option { border-width: 1px; border-color: #ead4d7; border-radius: 12px; }
.checkout-option.is-selected { border-color: #d5283a; background: #fff6f7; box-shadow: 0 0 0 1px #d5283a; }
.checkout-icon { display: flex; color: #c91f32; }
.checkout-row { align-items: baseline; }
.checkout-total { border-top: 1px solid #f0e1e3; font-size: 22px; }
.checkout-button { background: #c91f32; }
.checkout-button:hover:not(:disabled) { background: #a9121f; }
.checkout-button.is-secondary { color: #a31324; border: 1px solid #c91f32; }
.checkout-order-number { border: 1px solid #f0cbd0; }

@media (max-width: 760px) {
  .checkout-hero-inner { padding: 24px 14px 18px; }
  .checkout-title { font-size: 28px; }
  .checkout-progress { gap: 6px; font-size: 12px; }
  .checkout-main { padding: 0 12px 48px; }
  .checkout-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .checkout-column { gap: 16px; }
  .checkout-panel { padding: 17px; border-radius: 16px; }
  .checkout-summary { position: static; }
  .checkout-actions { flex-direction: column; align-items: stretch; }
  .checkout-button { min-height: 50px; }
}

@media (prefers-reduced-motion: reduce) {
  .checkout-page * { animation: none !important; transition: none !important; }
}
`;