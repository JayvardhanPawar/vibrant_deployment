import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";
import { customerApiRequest, getCustomerToken } from "../services/customerApi";

const money = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, cartDeliveryTotal, clearCart } = useCart();
  const [addresses, setAddresses] = useState([]);
  const [addressId, setAddressId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const canPayCOD = cart.every((item) => ["cod", "both", undefined, null, ""].includes(item.payment_availability));
  const canPayOnline = cart.every((item) => ["online", "both", undefined, null, ""].includes(item.payment_availability));
  const noPaymentAvailable = !canPayCOD && !canPayOnline;

  useEffect(() => {
    if (!canPayCOD && canPayOnline && paymentMethod === "cod") setPaymentMethod("razorpay");
    else if (!canPayOnline && canPayCOD && paymentMethod === "razorpay") setPaymentMethod("cod");
  }, [canPayCOD, canPayOnline, paymentMethod]);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    if (!getCustomerToken()) {
      navigate("/login?redirect=/checkout", { replace: true });
      return;
    }
    if (!cart.length) {
      navigate("/cart", { replace: true });
      return;
    }
    customerApiRequest("/customer/addresses")
      .then((data) => {
        const rows = data.addresses || [];
        setAddresses(rows);
        const preferred = rows.find((a) => a.is_default) || rows[0];
        if (preferred) setAddressId(String(preferred.id));
      })
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, [navigate, cart.length]);

  async function placeOrder(e) {
    e.preventDefault();
    setError("");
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
    setPlacing(true);
    try {
      const data = await customerApiRequest("/orders", {
        method: "POST",
        body: JSON.stringify({
          address_id: Number(addressId),
          payment_method: paymentMethod,
          items: cart.map((item) => ({ id: item.id, quantity: item.quantity }))
        })
      });
      clearCart();
      setSuccess(data.order);
    } catch (e) {
      setError(e.message);
    } finally {
      setPlacing(false);
    }
  }

  return (
    <div className="checkout-page">
      <style>{styles}</style>
      <Navbar />
      <main className="checkout-main">
        <h1 className="checkout-title">Checkout</h1>
        <p className="checkout-muted">Confirm your delivery details and payment preference.</p>

        {loading ? <p>Loading your saved addresses…</p> : success ? (
          <section className="checkout-panel">
            <h2>Order request received</h2>
            <p>Your order number is <strong>{success.order_number}</strong>.</p>
            <p>Items subtotal: <strong>{money(success.subtotal)}</strong></p>
            <p>Delivery charges: <strong>{money(success.shipping_charge)}</strong></p>
            <p>Order total: <strong>{money(success.total_amount)}</strong></p>
            <p>Your order has been placed with the delivery charge calculated from the products in your cart.</p>
            <div className="checkout-actions">
              <button onClick={() => navigate("/account/orders")} className="checkout-button">View my orders</button>
              <Link to="/products" className="checkout-link">Continue shopping</Link>
            </div>
          </section>
        ) : (
          <form onSubmit={placeOrder} className="checkout-grid">
            <section className="checkout-panel">
              <h2>1. Delivery address</h2>
              {addresses.length ? addresses.map((a) => (
                <label key={a.id} className={`checkout-address${addressId === String(a.id) ? " is-selected" : ""}`}>
                  <input type="radio" name="address" value={a.id} checked={addressId === String(a.id)} onChange={() => setAddressId(String(a.id))} />
                  <span>
                    <strong>{a.full_name} · {a.mobile}</strong><br />
                    {a.address_line1}{a.address_line2 ? `, ${a.address_line2}` : ""}, {a.city}, {a.state} - {a.pincode}
                    {a.is_default ? <small className="checkout-default">Default address</small> : null}
                  </span>
                </label>
              )) : (
                <p>You haven't saved a delivery address yet. Add one from your account, then return to checkout.</p>
              )}
              <Link to="/account" className="checkout-link">Manage delivery addresses</Link>

              <h2 className="checkout-payment-title">2. Payment method</h2>
              {canPayCOD && (
                <label className="checkout-choice">
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === "cod"} onChange={() => setPaymentMethod("cod")} />
                  <span>Cash on Delivery</span>
                </label>
              )}
              {canPayOnline && (
                <label className="checkout-choice">
                  <input type="radio" name="payment" value="razorpay" checked={paymentMethod === "razorpay"} onChange={() => setPaymentMethod("razorpay")} />
                  <span>Online payment (Razorpay) — available after shipping quote</span>
                </label>
              )}
              {noPaymentAvailable && <p role="alert" className="checkout-error">Your cart has products with conflicting payment restrictions. Please place separate orders.</p>}
              <p className="checkout-note">Shipping charges are confirmed manually by our team. Online payment is not collected until the final amount is confirmed.</p>
            </section>

            <aside className="checkout-panel">
              <h2>Order summary</h2>
              {cart.map((item) => (
                <div key={item.id} className="checkout-item">
                  <span>
                    {item.name} × {item.quantity}
                    <small className="checkout-item-delivery">
                      Delivery: {money(item.delivery_charge)} × {item.quantity}
                    </small>
                  </span>
                  <strong>{money(item.price * item.quantity)}</strong>
                </div>
              ))}
              <div className="checkout-row">
                <span>Subtotal</span><strong>{money(cartTotal)}</strong>
              </div>
              <div className="checkout-row">
                <span>Delivery charges</span><strong>{money(cartDeliveryTotal)}</strong>
              </div>
              <div className="checkout-row checkout-total">
                <strong>Estimated total</strong><strong>{money(cartTotal + cartDeliveryTotal)}</strong>
              </div>
              <p className="checkout-note">
                Delivery is calculated as each product's delivery charge multiplied by its quantity.
              </p>
              {error && <p role="alert" className="checkout-error">{error}</p>}
              <button disabled={placing || !addresses.length || noPaymentAvailable} type="submit" className="checkout-button checkout-submit">
                {placing ? "Placing order…" : "Place order"}
              </button>
              <Link to="/cart" className="checkout-link checkout-back">Back to cart</Link>
            </aside>
          </form>
        )}
      </main>
    </div>
  );
}

const styles = `
.checkout-page { min-height: 100vh; background: #ffffff; color: #351b20; }
.checkout-main { box-sizing: border-box; width: 100%; max-width: 1050px; margin: 0 auto; padding: 36px 18px 70px; }
.checkout-title { color: #9f1020; }
.checkout-muted { color: #795c60; }
.checkout-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(280px, .8fr); gap: 22px; align-items: start; }
.checkout-panel { box-sizing: border-box; min-width: 0; overflow-wrap: anywhere; background: #fff; border: 1px solid #f0cbd0; border-radius: 18px; padding: 22px; box-shadow: 0 12px 30px rgba(110,20,30,.05); }
.checkout-address, .checkout-choice { display: flex; gap: 10px; border: 1px solid #ead4d7; cursor: pointer; }
.checkout-address { padding: 14px; border-width: 2px; border-radius: 12px; margin-bottom: 10px; }
.checkout-address.is-selected { border-color: #d5283a; }
.checkout-choice { align-items: center; padding: 12px; border-radius: 10px; margin: 8px 0; }
.checkout-address input, .checkout-choice input { flex-shrink: 0; }
.checkout-address span, .checkout-choice span { min-width: 0; }
.checkout-default { display: block; color: #13804a; }
.checkout-payment-title { margin-top: 28px; }
.checkout-note { color: #795c60; font-size: 13px; }
.checkout-item { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f0e1e3; }
.checkout-item > span { min-width: 0; }
.checkout-item > strong, .checkout-row > strong:last-child { white-space: nowrap; }
.checkout-item-delivery { display: block; color: #795c60; margin-top: 4px; }
.checkout-row { display: flex; justify-content: space-between; gap: 12px; margin-top: 10px; }
.checkout-total { margin-top: 12px; padding-top: 12px; border-top: 1px solid #f0e1e3; font-size: 17px; }
.checkout-error { color: #b42332; }
.checkout-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.checkout-button { background: #c91f32; color: #fff; border: 0; border-radius: 10px; padding: 12px 18px; font-weight: 700; cursor: pointer; }
.checkout-button:disabled { opacity: .6; cursor: not-allowed; }
.checkout-submit { width: 100%; }
.checkout-link { color: #a31324; }
.checkout-back { display: block; margin-top: 14px; }

@media (max-width: 760px) {
  .checkout-main { padding: 24px 14px 48px; }
  .checkout-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .checkout-panel { padding: 16px; border-radius: 14px; }
  .checkout-actions { flex-direction: column; align-items: stretch; text-align: center; }
  .checkout-button { min-height: 48px; }
}
`;