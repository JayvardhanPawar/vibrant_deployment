import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { apiRequest } from "./services/api";
import { CartProvider } from "./context/CartContext";
import ResetPassword from "./pages/ResetPassword";
import Home from "./pages/Home";
import DeliveryResetPassword from "./pages/DeliveryResetPassword";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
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
    ["reports", "Reports", "/admin/reports"], ["audit_logs", "Audit Logs", "/admin/audit-logs"]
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
  const [admin, setAdmin] = useState(null);
  useEffect(() => {
    let mounted = true;
    apiRequest("/admin/me")
      .then((data) => {
        if (!mounted) return;
        const currentAdmin = data.admin || {};
        setAdmin(currentAdmin);
        localStorage.setItem("admin_session_active", "1");
        localStorage.setItem("admin_access", JSON.stringify(currentAdmin));
        const moduleAccess = anyModuleKeys?.length
          ? anyModuleKeys.some((key) => currentAdmin.role === "master" || currentAdmin.permissions?.[key]?.view === true)
          : (!moduleKey || currentAdmin.role === "master" || currentAdmin.permissions?.[moduleKey]?.view === true);
        const permitted = moduleAccess && (!masterOnly || currentAdmin.role === "master");
        setStatus(permitted ? "valid" : "denied");
      })
      .catch(() => {
        if (mounted) {
          localStorage.removeItem("admin_session_active");
          localStorage.removeItem("admin_access");
          setStatus("invalid");
        }
      });
    return () => { mounted = false; };
  }, [moduleKey, anyModuleKeys, masterOnly]);
  if (status === "checking") return <div style={{ padding: 32, textAlign: "center" }}>Checking admin access...</div>;
  if (status === "denied") return <AccessDenied admin={admin} />;
  return status === "valid" ? children : <Navigate to="/admin/login" replace />;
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
  return <CartProvider><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/products/:id" element={<ProductDetail />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/checkout" element={<Checkout />} />

    <Route path="/login" element={<CustomerLogin />} />
    <Route path="/register" element={<CustomerRegister />} />
    <Route path="/account" element={<CustomerAccount />} />
    <Route path="/account/orders" element={<CustomerOrders />} />
    <Route path="/account/orders/:id" element={<CustomerOrderDetail />} />
    <Route path="/contact" element={<Contact />} />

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
