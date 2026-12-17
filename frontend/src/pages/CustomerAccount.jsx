import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Phone,
  Edit3,
  Save,
  X,
  LogOut,
  ShieldCheck,
  MapPin,
  Plus,
  Home,
  Briefcase,
  Trash2,
  Star,
  Pencil,
  ShoppingBag,
  ChevronRight
} from "lucide-react";

import Navbar from "../components/Navbar";

import {
  customerApiRequest,
  getCustomerToken,
  clearCustomerSession,
  saveCustomerSession
} from "../services/customerApi";

const css = `
.ac {
  --red: #c91f32;
  --red-dark: #9f1020;
  --soft: #fff0f1;
  --line: #efdfe1;
  --ink: #2b171b;
  --muted: #7d6468;
  min-height: 100vh;
  background: #fbf7f7;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.ac *, .ac *::before, .ac *::after { box-sizing: border-box; }
.ac-wrap { max-width: 1040px; margin: 0 auto; padding: 32px 18px 72px; }
.ac-head { margin-bottom: 22px; }
.ac-head h1 { margin: 0 0 4px; font-size: clamp(26px, 4vw, 34px); line-height: 1.15; letter-spacing: -0.03em; }
.ac-muted, .ac-head p { margin: 0; color: var(--muted); font-size: 13.5px; line-height: 1.5; }

.ac-layout { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 18px; align-items: start; }
.ac-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.ac-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 22px; }
.ac-card-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 18px; }
.ac-card h2 { margin: 0 0 2px; font-size: 18px; letter-spacing: -0.01em; }
.ac-card h3 { margin: 0; font-size: 15px; }

/* buttons */
.ac-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  padding: 10px 16px; border-radius: 10px; border: 1px solid var(--red);
  background: var(--red); color: #fff;
  font: inherit; font-size: 13.5px; font-weight: 700; line-height: 1;
  text-decoration: none; cursor: pointer; transition: background .2s, border-color .2s;
}
.ac-btn:hover:not(:disabled) { background: var(--red-dark); border-color: var(--red-dark); }
.ac-btn.ghost { background: #fff; color: var(--red-dark); border-color: #e5bfc3; }
.ac-btn.ghost:hover:not(:disabled) { background: var(--soft); border-color: var(--red); }
.ac-btn:disabled { opacity: .65; cursor: not-allowed; }
.ac-btn.block { width: 100%; }
.ac-text-btn {
  display: inline-flex; align-items: center; gap: 5px; padding: 4px 0;
  border: 0; background: none; color: var(--red-dark);
  font: inherit; font-size: 12.5px; font-weight: 700; text-decoration: none; cursor: pointer;
}
.ac-text-btn:hover { text-decoration: underline; }
.ac-text-btn.quiet { color: var(--muted); }
.ac :is(a, button):focus-visible { outline: 2px solid var(--red); outline-offset: 2px; }

/* profile */
.ac-profile { text-align: center; }
.ac-avatar {
  width: 72px; height: 72px; margin: 0 auto 12px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--soft); color: var(--red-dark); font-size: 24px; font-weight: 800;
}
.ac-profile h2 { overflow-wrap: anywhere; }
.ac-info { list-style: none; margin: 18px 0; padding: 16px 0 0; border-top: 1px solid var(--line); display: grid; gap: 12px; text-align: left; }
.ac-info li { display: flex; align-items: center; gap: 10px; font-size: 13.5px; overflow-wrap: anywhere; min-width: 0; }
.ac-info svg { flex: none; color: var(--red); }
.ac-info .ac-verified { margin-left: auto; color: #136b39; }
.ac-profile > .ac-text-btn { margin-top: 14px; }

/* forms */
.ac-form { display: grid; gap: 12px; text-align: left; }
.ac-form label { display: grid; gap: 6px; font-size: 12.5px; font-weight: 700; min-width: 0; }
.ac-form input:not([type="checkbox"]), .ac-form select {
  width: 100%; height: 44px; padding: 0 12px;
  border: 1px solid #e2cdd0; border-radius: 10px; background: #fff;
  color: var(--ink); font: inherit; font-size: 14px; font-weight: 500;
}
.ac-form :is(input, select):focus { outline: 2px solid var(--red); outline-offset: 1px; }
.ac-form input:disabled { background: #f6f1f2; color: var(--muted); cursor: not-allowed; }
.ac-form .ac-check { display: flex; align-items: center; gap: 9px; font-size: 13.5px; font-weight: 600; }
.ac-check input { width: 17px; height: 17px; margin: 0; accent-color: var(--red); }
.ac-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.ac-address-form { margin-bottom: 18px; padding: 18px; border-radius: 12px; background: #fdf9f9; border: 1px solid var(--line); }
.ac-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.ac-wide { grid-column: 1 / -1; }

/* orders */
.ac-orders { list-style: none; margin: 0; padding: 0; }
.ac-order { padding: 15px 0; border-top: 1px solid var(--line); }
.ac-order:last-child { padding-bottom: 0; }
.ac-order-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 16px; }
.ac-no { font-size: 14.5px; font-weight: 800; overflow-wrap: anywhere; }
.ac-amount { font-size: 16px; font-weight: 800; }
.ac-badge {
  display: inline-block; margin-left: 8px; padding: 5px 9px; border-radius: 999px;
  background: #eef4ff; color: #2455a6; font-size: 11.5px; font-weight: 700; line-height: 1; text-transform: capitalize;
}
.ac-badge.good { background: #eaf7ef; color: #136b39; }
.ac-badge.bad { background: var(--soft); color: var(--red-dark); }
.ac-badge.warn { background: #fff6df; color: #855700; }
.ac-notice { margin: 10px 0 0; padding: 10px 12px; border-radius: 10px; background: #fff6df; color: #6f4b0c; font-size: 12.5px; }

/* addresses */
.ac-addresses { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr)); gap: 12px; }
.ac-address { display: flex; flex-direction: column; padding: 16px; border: 1px solid var(--line); border-radius: 12px; overflow-wrap: anywhere; }
.ac-address.default { border-color: var(--red); background: #fffafa; }
.ac-type { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; color: var(--muted); font-size: 12.5px; font-weight: 700; text-transform: capitalize; }
.ac-type > span:first-child { display: inline-flex; align-items: center; gap: 6px; }
.ac-default { display: inline-flex; align-items: center; gap: 4px; padding: 4px 9px; border-radius: 999px; background: var(--red); color: #fff; font-size: 11px; }
.ac-address p { margin: 3px 0 0; color: var(--muted); font-size: 13px; line-height: 1.55; }
.ac-address-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: auto; padding-top: 14px; }

/* states */
.ac-alert { margin-bottom: 18px; padding: 13px 16px; border-radius: 12px; font-size: 13.5px; font-weight: 600; }
.ac-alert.error { background: var(--soft); border: 1px solid #f7c9ce; color: var(--red-dark); }
.ac-alert.success { background: #eaf7ef; border: 1px solid #bfe3cc; color: #136b39; }
.ac-empty { padding: 28px 16px; text-align: center; border: 1.5px dashed #e8cdd0; border-radius: 12px; }
.ac-empty svg { color: var(--red); }
.ac-empty h3 { margin: 8px 0 4px; }
.ac-empty .ac-btn { margin-top: 14px; }
.ac-skel { height: 220px; border-radius: 16px; background: linear-gradient(90deg, #fff, #fbeced, #fff); background-size: 200% 100%; animation: ac-shimmer 1.4s linear infinite; }
@keyframes ac-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

@media (max-width: 800px) {
  .ac-layout { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 520px) {
  .ac-wrap { padding: 20px 12px 56px; }
  .ac-card { padding: 16px; }
  .ac-address-form { padding: 14px; }
  .ac-grid-2 { grid-template-columns: minmax(0, 1fr); }
  .ac-actions > * { flex: 1 1 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .ac * { animation: none !important; transition: none !important; }
}
`;

const formatOrderMoney = (value) =>
  value == null
    ? "—"
    : `₹${Number(value).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const formatOrderStatus = (value) =>
  String(value || "pending").replaceAll("_", " ");

const statusTone = (value) => {
  const s = String(value || "pending").toLowerCase();
  if (s === "delivered") return "good";
  if (["cancelled", "canceled", "failed", "delivery_failed", "rejected"].includes(s)) return "bad";
  if (["pending", "placed", "processing", "pending_payment"].includes(s)) return "warn";
  return "";
};

const emptyAddress = {
  full_name: "",
  mobile: "",
  address_line1: "",
  address_line2: "",
  city: "",
  state: "",
  pincode: "",
  address_type: "home",
  is_default: false
};

export default function CustomerAccount() {
  const navigate = useNavigate();

  const [customer, setCustomer] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState("");

  const [profileForm, setProfileForm] = useState({
    full_name: "",
    mobile: ""
  });

  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [editingProfile, setEditingProfile] = useState(false);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);

  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingAddress, setSavingAddress] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Load profile and addresses
  async function loadAccount() {
    try {
      const [profileData, addressData] = await Promise.all([
        customerApiRequest("/customer/me"),
        customerApiRequest("/customer/addresses")
      ]);

      setCustomer(profileData.customer);
      setAddresses(addressData.addresses || []);

      // Load order history independently so an order API issue does not
      // prevent the profile and saved addresses from appearing.
      setOrdersLoading(true);
      setOrdersError("");
      customerApiRequest("/orders/mine")
        .then((ordersData) => setOrders(ordersData.orders || []))
        .catch((orderError) => setOrdersError(orderError.message || "Unable to load orders."))
        .finally(() => setOrdersLoading(false));

      setProfileForm({
        full_name: profileData.customer.full_name || "",
        mobile: profileData.customer.mobile || ""
      });

      const oldCustomer = JSON.parse(
        localStorage.getItem("customer_data") || "{}"
      );

      saveCustomerSession(
        getCustomerToken(),
        { ...oldCustomer, ...profileData.customer }
      );

    } catch (err) {
      if (
        err.message.toLowerCase().includes("token") ||
        err.message.toLowerCase().includes("session")
      ) {
        clearCustomerSession();
        navigate("/login", { replace: true });
        return;
      }

      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!getCustomerToken()) {
      navigate("/login", { replace: true });
      return;
    }

    loadAccount();
  }, []);

  // Update profile form
  function handleProfileChange(event) {
    setProfileForm({
      ...profileForm,
      [event.target.name]: event.target.value
    });
  }

  // Save profile
  async function handleProfileSave(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    setSavingProfile(true);

    try {
      const data = await customerApiRequest("/customer/me", {
        method: "PUT",
        body: JSON.stringify(profileForm)
      });

      setCustomer(data.customer);

      const oldCustomer = JSON.parse(
        localStorage.getItem("customer_data") || "{}"
      );

      saveCustomerSession(
        getCustomerToken(),
        { ...oldCustomer, ...data.customer }
      );

      setProfileForm({
        full_name: data.customer.full_name,
        mobile: data.customer.mobile || ""
      });

      setEditingProfile(false);
      setSuccess("Profile updated successfully.");

    } catch (err) {
      setError(err.message);
    } finally {
      setSavingProfile(false);
    }
  }

  function cancelProfileEdit() {
    setProfileForm({
      full_name: customer.full_name || "",
      mobile: customer.mobile || ""
    });

    setEditingProfile(false);
    setError("");
  }

  // Open new address form
  function openNewAddress() {
    setEditingAddressId(null);
    setAddressForm({
      ...emptyAddress,
      full_name: customer.full_name || "",
      mobile: customer.mobile || "",
      is_default: addresses.length === 0
    });

    setShowAddressForm(true);
    setError("");
    setSuccess("");
  }

  // Open existing address for editing
  function openEditAddress(address) {
    setEditingAddressId(address.id);

    setAddressForm({
      full_name: address.full_name || "",
      mobile: address.mobile || "",
      address_line1: address.address_line1 || "",
      address_line2: address.address_line2 || "",
      city: address.city || "",
      state: address.state || "",
      pincode: address.pincode || "",
      address_type: address.address_type || "home",
      is_default: Boolean(address.is_default)
    });

    setShowAddressForm(true);
    setError("");
    setSuccess("");
  }

  function handleAddressChange(event) {
    const { name, value, type, checked } = event.target;

    setAddressForm({
      ...addressForm,
      [name]: type === "checkbox" ? checked : value
    });
  }

  // Save new or edited address
  async function handleAddressSave(event) {
    event.preventDefault();

    setError("");
    setSuccess("");
    setSavingAddress(true);

    try {
      const endpoint = editingAddressId
        ? `/customer/addresses/${editingAddressId}`
        : "/customer/addresses";

      const data = await customerApiRequest(endpoint, {
        method: editingAddressId ? "PUT" : "POST",
        body: JSON.stringify(addressForm)
      });

      setSuccess(data.message);
      setShowAddressForm(false);
      setEditingAddressId(null);
      setAddressForm(emptyAddress);

      await loadAddresses();

    } catch (err) {
      setError(err.message);
    } finally {
      setSavingAddress(false);
    }
  }

  async function loadAddresses() {
    const data = await customerApiRequest("/customer/addresses");
    setAddresses(data.addresses || []);
  }

  // Set default address
  async function handleSetDefault(id) {
    setError("");
    setSuccess("");

    try {
      const data = await customerApiRequest(
        `/customer/addresses/${id}/default`,
        { method: "PATCH" }
      );

      await loadAddresses();
      setSuccess(data.message);

    } catch (err) {
      setError(err.message);
    }
  }

  // Delete address
  async function handleDeleteAddress(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this address?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const data = await customerApiRequest(
        `/customer/addresses/${id}`,
        { method: "DELETE" }
      );

      await loadAddresses();
      setSuccess(data.message);

    } catch (err) {
      setError(err.message);
    }
  }

  function cancelAddressForm() {
    setShowAddressForm(false);
    setEditingAddressId(null);
    setAddressForm(emptyAddress);
    setError("");
  }

  function handleLogout() {
    clearCustomerSession();
    navigate("/", { replace: true });
  }

  function getAddressIcon(type) {
    if (type === "home") return <Home size={18} />;
    if (type === "work") return <Briefcase size={18} />;
    return <MapPin size={18} />;
  }

  if (loading) {
    return (
      <div className="ac">
        <style>{css}</style>
        <Navbar />
        <main className="ac-wrap" aria-busy="true" aria-label="Loading your account">
          <div className="ac-skel" />
        </main>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="ac">
        <style>{css}</style>
        <Navbar />
        <main className="ac-wrap">
          <div className="ac-alert error" role="alert">
            {error || "Unable to load your account."}
          </div>
        </main>
      </div>
    );
  }

  const initials = String(customer.full_name || "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <div className="ac">
      <style>{css}</style>
      <Navbar />

      <main className="ac-wrap">
        <header className="ac-head">
          <h1>My Account</h1>
          <p>Manage your profile, orders and delivery addresses.</p>
        </header>

        {error && <div className="ac-alert error" role="alert">{error}</div>}
        {success && <div className="ac-alert success" role="status">{success}</div>}

        <div className="ac-layout">
          {/* Profile */}
          <aside className="ac-card ac-profile" aria-label="Personal information">
            {!editingProfile ? (
              <>
                <div className="ac-avatar" aria-hidden="true">{initials}</div>
                <h2>{customer.full_name}</h2>
                <p className="ac-muted">
                  Customer since {new Date(customer.created_at).toLocaleDateString("en-IN")}
                </p>

                <ul className="ac-info">
                  <li>
                    <Mail size={16} /> {customer.email}
                    <ShieldCheck size={16} className="ac-verified" />
                  </li>
                  <li><Phone size={16} /> {customer.mobile || "Mobile not added"}</li>
                </ul>

                <button
                  type="button"
                  className="ac-btn ghost block"
                  onClick={() => {
                    setEditingProfile(true);
                    setError("");
                    setSuccess("");
                  }}
                >
                  <Edit3 size={15} /> Edit profile
                </button>
              </>
            ) : (
              <form onSubmit={handleProfileSave} className="ac-form">
                <h2>Edit profile</h2>
                <label>
                  Full Name
                  <input
                    name="full_name"
                    value={profileForm.full_name}
                    onChange={handleProfileChange}
                    maxLength={150}
                    required
                    autoFocus
                  />
                </label>
                <label>
                  Email Address
                  <input value={customer.email} disabled />
                </label>
                <label>
                  Mobile Number
                  <input
                    name="mobile"
                    type="tel"
                    value={profileForm.mobile}
                    onChange={handleProfileChange}
                    maxLength={20}
                    placeholder="Enter mobile number"
                  />
                </label>
                <button className="ac-btn block" disabled={savingProfile}>
                  <Save size={15} />
                  {savingProfile ? "Saving..." : "Save Changes"}
                </button>
                <button type="button" className="ac-btn ghost block" onClick={cancelProfileEdit}>
                  <X size={15} /> Cancel
                </button>
              </form>
            )}

            <button type="button" className="ac-text-btn quiet" onClick={handleLogout}>
              <LogOut size={15} /> Logout
            </button>
          </aside>

          <div className="ac-main">
            {/* Recent orders */}
            <section className="ac-card">
              <div className="ac-card-head">
                <div>
                  <h2>Recent Orders</h2>
                  <p className="ac-muted">
                    {ordersLoading
                      ? "Loading your recent orders..."
                      : `${orders.length} order(s) placed`}
                  </p>
                </div>
                <Link to="/account/orders" className="ac-btn ghost">
                  View all <ChevronRight size={15} />
                </Link>
              </div>

              {ordersLoading ? null : ordersError ? (
                <div className="ac-alert error" role="alert">{ordersError}</div>
              ) : orders.length === 0 ? (
                <div className="ac-empty">
                  <ShoppingBag size={28} />
                  <h3>No orders yet</h3>
                  <p className="ac-muted">Your placed orders and delivery updates will appear here.</p>
                  <Link to="/products" className="ac-btn">Start Shopping</Link>
                </div>
              ) : (
                <ul className="ac-orders">
                  {orders.slice(0, 3).map((order) => (
                    <li className="ac-order" key={order.id}>
                      <div className="ac-order-row">
                        <div>
                          <span className="ac-no">{order.order_number}</span>
                          <span className={`ac-badge ${statusTone(order.order_status)}`}>
                            {formatOrderStatus(order.order_status)}
                          </span>
                        </div>
                        {order.total_amount != null && (
                          <span className="ac-amount">{formatOrderMoney(order.total_amount)}</span>
                        )}
                      </div>

                      <p className="ac-muted">
                        {order.created_at
                          ? new Date(order.created_at).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric"
                            })
                          : "Date unavailable"}
                        {" · "}
                        {String(order.payment_method || "").toUpperCase()} {formatOrderStatus(order.payment_status)}
                      </p>

                      <div className="ac-order-row">
                        <span className="ac-muted">
                          Items {formatOrderMoney(order.subtotal)}
                          {(order.shipping_status === "quoted" || Number(order.shipping_charge) > 0) &&
                            ` · Delivery ${formatOrderMoney(order.shipping_charge)}`}
                        </span>
                        <Link
                          to={`/account/orders/${order.id}`}
                          className="ac-text-btn"
                          aria-label={`View details for order ${order.order_number}`}
                        >
                          View details <ChevronRight size={14} />
                        </Link>
                      </div>

                      {order.shipping_status === "quoted" && order.quote_response === "pending" && (
                        <p className="ac-notice">
                          Shipping quote received. Open the order to approve or reject it.
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Delivery addresses */}
            <section className="ac-card">
              <div className="ac-card-head">
                <div>
                  <h2>Delivery Addresses</h2>
                  <p className="ac-muted">{addresses.length} saved address(es)</p>
                </div>
                {!showAddressForm && addresses.length > 0 && (
                  <button type="button" className="ac-btn" onClick={openNewAddress}>
                    <Plus size={16} /> Add Address
                  </button>
                )}
              </div>

              {showAddressForm && (
                <form
                  key={editingAddressId || "new"}
                  onSubmit={handleAddressSave}
                  className="ac-form ac-address-form"
                >
                  <h3>{editingAddressId ? "Edit Address" : "Add New Address"}</h3>

                  <div className="ac-grid-2">
                    <label>
                      Full Name *
                      <input name="full_name" value={addressForm.full_name} onChange={handleAddressChange} maxLength={150} required autoFocus />
                    </label>
                    <label>
                      Mobile Number *
                      <input name="mobile" type="tel" value={addressForm.mobile} onChange={handleAddressChange} maxLength={20} required />
                    </label>
                    <label className="ac-wide">
                      House / Flat / Building *
                      <input name="address_line1" value={addressForm.address_line1} onChange={handleAddressChange} maxLength={255} required />
                    </label>
                    <label className="ac-wide">
                      Street / Area / Landmark
                      <input name="address_line2" value={addressForm.address_line2} onChange={handleAddressChange} maxLength={255} />
                    </label>
                    <label>
                      City *
                      <input name="city" value={addressForm.city} onChange={handleAddressChange} maxLength={100} required />
                    </label>
                    <label>
                      State *
                      <input name="state" value={addressForm.state} onChange={handleAddressChange} maxLength={100} required />
                    </label>
                    <label>
                      PIN Code *
                      <input name="pincode" value={addressForm.pincode} onChange={handleAddressChange} maxLength={10} inputMode="numeric" required />
                    </label>
                    <label>
                      Address Type
                      <select name="address_type" value={addressForm.address_type} onChange={handleAddressChange}>
                        <option value="home">Home</option>
                        <option value="work">Work</option>
                        <option value="other">Other</option>
                      </select>
                    </label>
                  </div>

                  <label className="ac-check">
                    <input type="checkbox" name="is_default" checked={addressForm.is_default} onChange={handleAddressChange} />
                    Set as default delivery address
                  </label>

                  <div className="ac-actions">
                    <button className="ac-btn" disabled={savingAddress}>
                      <Save size={15} />
                      {savingAddress ? "Saving..." : "Save Address"}
                    </button>
                    <button type="button" className="ac-btn ghost" onClick={cancelAddressForm} disabled={savingAddress}>
                      <X size={15} /> Cancel
                    </button>
                  </div>
                </form>
              )}

              {addresses.length === 0 && !showAddressForm && (
                <div className="ac-empty">
                  <MapPin size={28} />
                  <h3>No delivery addresses yet</h3>
                  <p className="ac-muted">Add an address for faster checkout and delivery.</p>
                  <button type="button" className="ac-btn" onClick={openNewAddress}>
                    <Plus size={15} /> Add Your First Address
                  </button>
                </div>
              )}

              <div className="ac-addresses">
                {addresses.map((address) => (
                  <article
                    className={`ac-address${address.is_default ? " default" : ""}`}
                    key={address.id}
                  >
                    <div className="ac-type">
                      <span>{getAddressIcon(address.address_type)} {address.address_type}</span>
                      {Boolean(address.is_default) && (
                        <span className="ac-default"><Star size={11} /> Default</span>
                      )}
                    </div>

                    <h3>{address.full_name}</h3>
                    <p>{address.address_line1}</p>
                    {address.address_line2 && <p>{address.address_line2}</p>}
                    <p>{address.city}, {address.state} - {address.pincode}</p>
                    <p>Mobile: {address.mobile}</p>

                    <div className="ac-address-actions">
                      <button type="button" className="ac-text-btn" onClick={() => openEditAddress(address)}>
                        <Pencil size={13} /> Edit
                      </button>
                      {!Boolean(address.is_default) && (
                        <button type="button" className="ac-text-btn" onClick={() => handleSetDefault(address.id)}>
                          <Star size={13} /> Set default
                        </button>
                      )}
                      <button type="button" className="ac-text-btn quiet" onClick={() => handleDeleteAddress(address.id)}>
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}