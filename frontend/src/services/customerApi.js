import { API_URL } from "./api";

const CUSTOMER_TOKEN_KEY = "customer_token";
const CUSTOMER_DATA_KEY = "customer_data";
const SESSION_EVENT = "customer-session-changed";

const PUBLIC_CUSTOMER_ENDPOINTS = new Set([
  "/customer/login", "/customer/register",
  "/customer/forgot-password", "/customer/reset-password"
]);

export function getCustomerToken() {
  return localStorage.getItem(CUSTOMER_TOKEN_KEY);
}

// A same-tab event and the storage event keep navigation and route guards
// in sync when a customer signs in or out.
export function subscribeCustomerSession(listener) {
  function onStorage(event) {
    if (event.key === CUSTOMER_TOKEN_KEY || event.key === null) listener();
  }

  window.addEventListener(SESSION_EVENT, listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SESSION_EVENT, listener);
    window.removeEventListener("storage", onStorage);
  };
}

function notifySessionChange() {
  window.dispatchEvent(new Event(SESSION_EVENT));
}

function removeCustomerSession() {
  localStorage.removeItem(CUSTOMER_TOKEN_KEY);
  localStorage.removeItem(CUSTOMER_DATA_KEY);
  notifySessionChange();
}

// Keep post-login redirects within the customer-facing application.
export function getCustomerRedirect(value) {
  if (typeof value !== "string" || !value.startsWith("/") ||
      value.startsWith("//") || value.includes("\\") ||
      /[\u0000-\u001f\u007f]/.test(value)) return "/";

  const pathname = value.split(/[?#]/, 1)[0];
  if (!["/", "/cart", "/checkout", "/account", "/account/orders",
        "/products", "/contact"].includes(pathname) &&
      !/^\/account\/orders\/\d+$/.test(pathname) &&
      !/^\/products\/\d+$/.test(pathname)) return "/";

  return value;
}

export function saveCustomerSession(token, customer) {
  if (typeof token !== "string" || !token || !customer || typeof customer !== "object") {
    throw new Error("Customer authentication details are missing");
  }

  const previousToken = getCustomerToken();
  localStorage.setItem(CUSTOMER_TOKEN_KEY, token);
  localStorage.setItem(CUSTOMER_DATA_KEY, JSON.stringify(customer));
  if (previousToken !== token) notifySessionChange();
}

export async function clearCustomerSession() {
  const token = getCustomerToken();

  // Clear the browser session immediately, even if the server is offline.
  removeCustomerSession();

  if (!token) return;

  try {
    await fetch(`${API_URL}/customer/logout`, {
      method: "POST",
      credentials: "include",
      headers: { Authorization: `Bearer ${token}` }
    });
  } catch {
    // Logout auditing is best effort; the browser session is already gone.
  }
}

export async function customerApiRequest(endpoint, options = {}) {
  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const isPublic = PUBLIC_CUSTOMER_ENDPOINTS.has(normalizedEndpoint.split("?")[0]);
  const headers = { ...(options.headers || {}) };
  const token = isPublic ? null : getCustomerToken();

  if (token) headers.Authorization = `Bearer ${token}`;

  if (options.body && typeof options.body === "string" && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_URL}${normalizedEndpoint}`, {
    ...options,
    credentials: "include",
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    // An old request must never sign out a newer session.
    if (response.status === 401 && !isPublic && token &&
        getCustomerToken() === token) {
      removeCustomerSession();
    }

    const error = new Error(data.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  if (!isPublic && token && getCustomerToken() !== token) {
    throw new Error("Your customer session changed. Please try again.");
  }

  return data;
}