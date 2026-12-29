import { useRef, useState } from "react";
import { customerApiRequest } from "../services/customerApi";

let scriptPromise;
let activeCheckout = false;

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    const finish = (error) => {
      clearTimeout(timer);
      script.onload = script.onerror = null;
      if (error) {
        script.remove();
        reject(error);
      } else resolve();
    };
    const timer = setTimeout(() => finish(new Error("Payment checkout took too long to load. Please retry.")), 15000);
    script.onload = () => finish(window.Razorpay ? null : new Error("Payment checkout is unavailable."));
    script.onerror = () => finish(new Error("Unable to load Razorpay. Check your connection and try again."));
    document.head.appendChild(script);
  }).catch((error) => {
    scriptPromise = null;
    throw error;
  });
  return scriptPromise;
}

function session(orderId, openCheckout) {
  return customerApiRequest(`/payments/razorpay/orders/${orderId}/session`, {
    method: "POST", body: JSON.stringify({ open_checkout: openCheckout })
  });
}

async function openRazorpay(orderId, checkout) {
  await loadRazorpay();
  return new Promise((resolve, reject) => {
    let verifying = false;
    let finished = false;
    const settle = (error, value) => {
      if (finished) return;
      finished = true;
      if (error) reject(error);
      else resolve(value);
    };
    const instance = new window.Razorpay({
      ...checkout,
      name: "Vibrant Infotech",
      handler: async (response) => {
        if (finished || verifying) return;
        verifying = true;
        try {
          const result = await customerApiRequest(`/payments/razorpay/orders/${orderId}/verify`, {
            method: "POST",
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            })
          });
          settle(null, result);
        } catch (error) { settle(error); }
      },
      modal: {
        ondismiss: async () => {
          if (finished || verifying) return;
          // A closed popup is not proof of failed payment. Ask the backend.
          try { settle(null, await session(orderId, false)); }
          catch (error) { settle(error); }
        }
      },
      theme: { color: "#c91f32" }
    });
    // Razorpay handles failed payment attempts inside its modal. Only a
    // verified capture or a server reconciliation updates our payment status.
    instance.open();
  });
}

export function canResumePayment(order) {
  return order?.payment_method === "razorpay" &&
    order.payment_status === "pending" &&
    ["pending_confirmation", "pending_review"].includes(order.order_status) &&
    order.quote_response === "approved";
}

export default function RazorpayPayment({ order, onUpdate, buttonClass = "" }) {
  const lock = useRef(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  if (!canResumePayment(order)) return null;

  async function handlePayment(openCheckout) {
    if (lock.current || activeCheckout) return;
    lock.current = true;
    activeCheckout = true;
    setBusy(true);
    setNotice("");
    setError("");
    try {
      let result = await session(order.id, openCheckout);
      if (result.state === "checkout" && openCheckout) {
        result = await openRazorpay(order.id, result.checkout);
      }
      if (result.state === "paid") {
        setNotice(result.order_status === "cancelled"
          ? "Payment received for a cancelled order. Contact support for your refund."
          : "Payment verified successfully.");
      } else if (result.state === "processing") {
        setNotice("Payment is being processed. Do not pay again if money has been deducted. Check payment status shortly.");
      } else if (result.state === "cancelled" || result.state === "refunded") {
        setNotice("This order is no longer payable.");
      } else {
        setNotice("Payment is still pending. You can resume this same order.");
      }
      if (result.payment_status && result.order_status) {
        onUpdate?.({ payment_status: result.payment_status, order_status: result.order_status });
      }
    } catch (err) {
      setError(err.message + " Check payment status before attempting another payment, especially if money was deducted.");
    } finally {
      activeCheckout = false;
      lock.current = false;
      setBusy(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 8, marginTop: 10 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        <button type="button" className={buttonClass} disabled={busy} onClick={() => handlePayment(true)}>
          {busy ? "Please wait…" : "Pay securely"}
        </button>
        <button type="button" className={buttonClass} disabled={busy} onClick={() => handlePayment(false)}>
          Check payment status
        </button>
      </div>
      {notice && <small role="status">{notice}</small>}
      {error && <small role="alert" style={{ color: "#a41929" }}>{error}</small>}
    </div>
  );
}
