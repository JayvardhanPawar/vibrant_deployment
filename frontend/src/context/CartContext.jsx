import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { apiRequest } from "../services/api";
import {
  addCartItem,
  calculateCartTotals,
  changeCartQuantity,
  getCartPaymentOptions,
  normalizeSavedCart,
  reconcileCart
} from "../utils/cartUtils";

const CartContext = createContext(null);
const STORAGE_KEY = "printstore_cart";

function getSavedCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return normalizeSavedCart(saved ? JSON.parse(saved) : []);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(getSavedCart);
  const cartRef = useRef(cart);
  const pendingRefresh = useRef(null);
  const [cartSyncState, setCartSyncState] = useState("idle");
  const [cartSyncError, setCartSyncError] = useState("");
  const [cartNotice, setCartNotice] = useState("");

  // All mutations go through the ref so asynchronous catalogue refreshes
  // cannot overwrite an item added or removed while the request is running.
  const updateCart = useCallback((updater) => {
    const next = updater(cartRef.current);
    cartRef.current = next;
    setCart(next);
    return next;
  }, []);

  useEffect(() => {
    try {
      if (cart.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Cart remains usable in memory if browser storage is unavailable.
    }
  }, [cart]);

  function addToCart(product) {
    const result = addCartItem(cartRef.current, product);
    if (result.ok) {
      updateCart(() => result.items);
      setCartSyncState("idle");
    }
    return result;
  }

  function updateQuantity(id, quantity) {
    updateCart((current) => changeCartQuantity(current, id, quantity));
  }

  function removeFromCart(id) {
    updateCart((current) => current.filter((item) => item.id !== Number(id)));
  }

  function clearCart() {
    updateCart(() => []);
    setCartNotice("");
    setCartSyncError("");
    setCartSyncState("idle");
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* use in-memory cart */ }
  }

  // Remove only the products/quantities in the completed order. A recovered
  // order must not empty unrelated items added while confirmation was pending.
  function removeOrderedItems(orderedItems) {
    const quantities = new Map(orderedItems.map(item => [Number(item.id), Number(item.quantity)]));
    const next = updateCart((current) => current.flatMap((item) => {
      const ordered = quantities.get(item.id) || 0;
      const remaining = item.quantity - ordered;
      return remaining > 0 ? [{ ...item, quantity: remaining }] : [];
    }));
    try {
      if (next.length) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    } catch { /* keep in-memory cart usable */ }
    setCartNotice("");
    setCartSyncError("");
    setCartSyncState("idle");
  }

  const refreshCart = useCallback(() => {
    if (pendingRefresh.current) return pendingRefresh.current;
    if (!cartRef.current.length) {
      setCartSyncState("ready");
      setCartSyncError("");
      return Promise.resolve({ ok: true, items: [], notices: [] });
    }

    setCartSyncState("checking");
    setCartSyncError("");

    pendingRefresh.current = (async () => {
      try {
        const data = await apiRequest("/products", { cache: "no-store" });
        if (!Array.isArray(data.products)) throw new Error("Invalid catalogue response");
        const result = reconcileCart(cartRef.current, data.products);
        updateCart(() => result.items);
        setCartNotice(result.notices.join(" "));
        setCartSyncState("ready");
        return { ok: true, ...result };
      } catch {
        const message = "Unable to verify current product availability and prices. Please refresh your cart and try again.";
        setCartSyncError(message);
        setCartSyncState("error");
        return { ok: false, message, items: cartRef.current, notices: [] };
      } finally {
        pendingRefresh.current = null;
      }
    })();
    return pendingRefresh.current;
  }, [updateCart]);

  const totals = calculateCartTotals(cart);
  const paymentOptions = getCartPaymentOptions(cart);
  const cartHasUnavailable = cart.some((item) => Boolean(item.unavailable));

  return (
    <CartContext.Provider value={{
      cart, ...totals, ...paymentOptions,
      cartHasUnavailable, cartSyncState, cartSyncError, cartNotice,
      addToCart, updateQuantity, removeFromCart, clearCart, removeOrderedItems, refreshCart
    }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
