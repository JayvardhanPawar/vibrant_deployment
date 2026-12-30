import { Fragment, useEffect, useState } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { apiRequest } from "./services/api";
import useAdminPermissions, { publishAdminAccess } from "./hooks/useAdminPermissions";
import { getCustomerToken, subscribeCustomerSession } from "./services/customerApi";
import { CartProvider } from "./context/CartContext";
import ResetPassword from "./pages/ResetPassword";
import Home from "./pages/Home";
import AdminHomepageBanners from "./pages/AdminHomepageBanners";
import PromotionPopup from "./components/home/PromotionPopup";
import DeliveryResetPassword from "./pages/DeliveryResetPassword";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import AdminPromotions from "./pages/AdminPromotions";
import Contact from "./pages/Contact";
import CustomerForgotPassword from "./pages/CustomerForgotPassword";
import DeliveryForgotPassword from "./pages/DeliveryForgotPassword";
import AdminDeliveryStaffReport from "./pages/AdminDeliveryStaffReport";
import AdminLogin from "./pages/AdminLogin";
import AdminOverview from "./pages/AdminOverview";
import AdminDashboard from "./pages/AdminDashboard";
import AdminOrders from "./pages/AdminOrders";
import AdminReturns from "./pages/AdminReturns";
import AdminOrderDetail from "./pages/AdminOrderDetail";
import AdminCODCollections from "./pages/AdminCODCollections";
import AdminDeliveryStaff from "./pages/AdminDeliveryStaff";
import ReportsDashboard from "./pages/ReportsDashboard";
import AdminAuditLogs from "./pages/AdminAuditLogs";
import AdminManagement from "./pages/AdminManagement";

import CustomerLogin from "./pages/CustomerLogin";
import CustomerRegister from "./pages/CustomerRegister";
import CustomerAccount from "./pages/CustomerAccount";
import Checkout from "./pages/Checkout";
import CustomerOrders from "./pages/CustomerOrders";
import CustomerOrderDetail from "./pages/CustomerOrderDetail";

import DeliveryLogin from "./pages/DeliveryLogin";
import DeliveryDashboard from "./pages/DeliveryDashboard";

const ORDER_DETAIL_MODULES = ["orders", "returns_replacements", "refunds", "payments_cod"];

// Admin route guard checks both the current cookie session and module access.
function AccessDenied({ admin }) {
  const destinations = [
    ["dashboard", "Overview", "/admin/dashboard"], ["products", "Products", "/admin/products"],
    ["orders", "Orders", "/admin/orders"], ["returns_replacements", "Returns", "/admin/returns"],
    ["delivery_staff", "Delivery Staff", "/admin/delivery-staff"], ["payments_cod", "COD Collections", "/admin/cod-collections"],
    ["reports", "Reports", "/admin/reports"], ["homepage_banners", "Homepage Banners", "/admin/homepage-banners"], ["audit_logs", "Audit Logs", "/admin/audit-logs"]
  ].filter(([key]) => admin?.role === "master" || admin?.permissions?.[key]?.view === true);
  return <div style={{ minHeight: "55vh", display: "grid", placeItems: "center", padding: 24, textAlign: "center" }}>
    <div><h2 style={{ color: "#7a0b14" }}>Access restricted</h2><p>Your admin account does not have permission to open this module.</p>
      <p>Open a module assigned to your account:</p>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12 }}>{destinations.map(([key, label, path]) => <a key={key} href={path}>{label}</a>)}</div>
    </div>
  </div>;
}

function ProtectedRoute({ children, moduleKey, anyModuleKeys, masterOnly = false }) {
  const [status, setStatus] = useState("checking");
  const [retry, setRetry] = useState(0);
  const { admin, can, isMaster } = useAdminPermissions();
  useEffect(() => {
    let mounted = true, controller = null;
    setStatus("checking");
    const refresh = async (quiet = false) => {
      if (!mounted || (quiet && document.hidden) || controller) return;
      controller = new AbortController();
      try {
        const result = await apiRequest("/admin/me", { signal: controller.signal, cache: "no-store" });
        if (!mounted) return;
        if (!result.admin?.id) throw new Error("Invalid admin session response.");
        publishAdminAccess(result.admin);
        setStatus("valid");
      } catch (error) {
        if (!mounted) return;
        publishAdminAccess(null);
        setStatus(error.status === 401 || error.status === 403 ? "invalid" : "unavailable");
      } finally { controller = null; }
    };
    refresh();
    const timer = setInterval(() => refresh(true), 30000);
    const focus = () => refresh(true);
    window.addEventListener("focus", focus);
    document.addEventListener("visibilitychange", focus);
    return () => { mounted = false; controller?.abort(); clearInterval(timer); window.removeEventListener("focus",focus); document.removeEventListener("visibilitychange",focus); };
  }, [moduleKey, anyModuleKeys, masterOnly, retry]);
  if (status === "checking") return <div style={{padding:32,textAlign:"center"}}>Checking admin access...</div>;
  if (status === "unavailable") return <div style={{padding:32,textAlign:"center"}}><p>Unable to verify admin access. Please retry.</p><button onClick={()=>setRetry(v=>v+1)}>Retry</button></div>;
  if (status === "invalid" || !admin) return <Navigate to="/admin/login" replace />;
  const permitted = (!masterOnly || isMaster) && (anyModuleKeys?.length ? anyModuleKeys.some(key=>can(key)) : !moduleKey || can(moduleKey));
  return permitted ? children : <AccessDenied admin={admin} />;
}

function CustomerProtectedRoute({ children }) {
  const location = useLocation();
  const [token, setToken] = useState(getCustomerToken);

  useEffect(() => {
    const sync = () => setToken(getCustomerToken());
    const unsubscribe = subscribeCustomerSession(sync);
    sync();
    return unsubscribe;
  }, []);

  if (!token) {
    const destination = `${location.pathname}${location.search}${location.hash}`;
    return <Navigate to={`/login?redirect=${encodeURIComponent(destination)}`} replace />;
  }

  // Remount the protected screen if another customer signs in in a second tab.
  return <Fragment key={token}>{children}</Fragment>;
}

function DeliveryProtectedRoute({ children }) {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    let mounted = true;
    apiRequest("/delivery/me")
      .then(() => { if (mounted) setStatus("valid"); })
      .catch(() => { if (mounted) setStatus("invalid"); });
    return () => { mounted = false; };
  }, []);
  if (status === "checking") return <div style={{ padding: 32, textAlign: "center" }}>Checking delivery session...</div>;
  return status === "valid" ? children : <Navigate to="/delivery/login" replace />;
}

export default function App() {
  return <CartProvider>
    <PromotionPopup />
    <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:id" element={<ProductDetail />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/checkout" element={<CustomerProtectedRoute><Checkout /></CustomerProtectedRoute>} />

    <Route path="/login" element={<CustomerLogin />} />
    <Route path="/register" element={<CustomerRegister />} />
    <Route path="/account" element={<CustomerProtectedRoute><CustomerAccount /></CustomerProtectedRoute>} />
    <Route path="/account/orders" element={<CustomerProtectedRoute><CustomerOrders /></CustomerProtectedRoute>} />
    <Route path="/account/orders/:id" element={<CustomerProtectedRoute><CustomerOrderDetail /></CustomerProtectedRoute>} />
    <Route path="/contact" element={<Contact />} />
<Route
  path="/admin/promotions"
  element={
    <ProtectedRoute moduleKey="promotions">
      <AdminPromotions />
    </ProtectedRoute>
  }
/>
    <Route path="/admin/login" element={<AdminLogin />} />
    <Route path="/admin/dashboard" element={<ProtectedRoute moduleKey="dashboard"><AdminOverview /></ProtectedRoute>} />
    <Route path="/admin/products/add" element={<ProtectedRoute moduleKey="products"><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/products" element={<ProtectedRoute moduleKey="products"><AdminDashboard /></ProtectedRoute>} />
    <Route path="/admin/orders" element={<ProtectedRoute moduleKey="orders"><AdminOrders /></ProtectedRoute>} />
    <Route path="/admin/returns" element={<ProtectedRoute moduleKey="returns_replacements"><AdminReturns /></ProtectedRoute>} />
    <Route path="/admin/orders/:id" element={<ProtectedRoute anyModuleKeys={ORDER_DETAIL_MODULES}><AdminOrderDetail /></ProtectedRoute>} />
    <Route path="/admin/delivery-staff" element={<ProtectedRoute moduleKey="delivery_staff"><AdminDeliveryStaff /></ProtectedRoute>} />
    <Route
  path="/admin/delivery-staff-report"
  element={
    <ProtectedRoute moduleKey="reports">
      <AdminDeliveryStaffReport />
    </ProtectedRoute>
  }
/>
    <Route path="/admin/cod-collections" element={<ProtectedRoute moduleKey="payments_cod"><AdminCODCollections /></ProtectedRoute>} />
    <Route path="/admin/homepage-banners" element={<ProtectedRoute moduleKey="homepage_banners"><AdminHomepageBanners /></ProtectedRoute>} />
    <Route path="/admin/reports" element={<ProtectedRoute moduleKey="reports"><ReportsDashboard /></ProtectedRoute>} />
    <Route path="/admin/audit-logs" element={<ProtectedRoute moduleKey="audit_logs"><AdminAuditLogs /></ProtectedRoute>} />
    <Route path="/admin/admins" element={<ProtectedRoute moduleKey="admin_management" masterOnly><AdminManagement /></ProtectedRoute>} />

    <Route path="/delivery/login" element={<DeliveryLogin />} />
    <Route path="/delivery/dashboard" element={<DeliveryProtectedRoute><DeliveryDashboard /></DeliveryProtectedRoute>} />
<Route path="/reset-password" element={<ResetPassword />} />
<Route
  path="/delivery/reset-password"
  element={<DeliveryResetPassword />}
/>
<Route
  path="/delivery/forgot-password"
  element={<DeliveryForgotPassword />}
  
/>
<Route
  path="/forgot-password"
  element={<CustomerForgotPassword />}
/>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes></CartProvider>;
}
