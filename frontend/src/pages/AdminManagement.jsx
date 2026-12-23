import { useCallback, useEffect, useMemo, useState } from "react";
import { Eye, EyeOff, Pencil, RefreshCw, ShieldCheck, UserCheck, UserPlus, UserX, Users } from "lucide-react";
import Navbar from "../components/Navbar";
import { apiRequest } from "../services/api";

const ACTIONS = [
  { key: "can_view", label: "View" },
  { key: "can_create", label: "Create" },
  { key: "can_edit", label: "Edit" },
  { key: "can_delete", label: "Delete" }
];

const blankPermission = (module_key) => ({ module_key, can_view: false, can_create: false, can_edit: false, can_delete: false });

const styles = `
.am-page{min-height:100vh;background:#fdf8f8;color:#3b1f23;font-family:"DM Sans",system-ui,sans-serif}
.am-page *{box-sizing:border-box}
.am-wrap{max-width:1280px;margin:auto;padding:28px 5% 70px}
.am-hero{padding:28px 30px;border-radius:22px;color:#fff;background:radial-gradient(480px 240px at 90% 0,rgba(255,255,255,.2),transparent 70%),linear-gradient(135deg,#e11d2e,#b3121f 55%,#7a0b14)}
.am-hero h1{margin:0;color:#fff;font-size:31px;letter-spacing:-.02em}
.am-hero p{margin:6px 0 0;color:rgba(255,255,255,.88)}
.am-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:16px 0 18px}
.am-stat{display:flex;align-items:center;gap:13px;padding:16px;background:#fff;border:1px solid #f1dcde;border-radius:16px}
.am-stat i{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:13px;background:#ffffff;color:#b3121f}
.am-stat strong{display:block;font-size:23px;line-height:1.1}
.am-stat span{font-size:12.5px;color:#85666a}
.am-card{background:#fff;border:1px solid #f1dcde;border-radius:18px;padding:22px;margin-bottom:18px;box-shadow:0 18px 36px -30px #7a0b14}
.am-title{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px}
.am-title h2{display:flex;align-items:center;gap:9px;margin:0;font-size:18px;color:#70202a}
.am-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:0 14px;border:1px solid #efd4d7;border-radius:11px;background:#fff;color:#7a0b14;font:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .2s,transform .2s,box-shadow .2s}
.am-btn:hover:not(:disabled){background:#ffffff;transform:translateY(-1px)}
.am-btn.primary{background:linear-gradient(135deg,#e11d2e,#b3121f);border-color:#b3121f;color:#fff;box-shadow:0 12px 20px -12px #b3121f}
.am-btn.danger{color:#b3121f}
.am-btn:disabled{opacity:.55;cursor:wait}
.am-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.am-field label{display:block;font-size:12.5px;font-weight:750;color:#79585d;margin-bottom:6px}
.am-field input{width:100%;height:46px;border:1.5px solid #eed7da;border-radius:11px;padding:0 13px;font:inherit;background:#fffafa}
.am-field input:focus{outline:0;border-color:#e11d2e;background:#fff;box-shadow:0 0 0 4px rgba(225,29,46,.12)}
.am-password{position:relative}
.am-password input{padding-right:48px}
.am-password button{position:absolute;right:5px;top:5px;width:36px;height:36px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:#8b6c70;cursor:pointer}
.am-note{font-size:12.5px;color:#8b6c70;margin:10px 0 0}
.am-sub{margin:24px 0 12px;font-size:15px;color:#70202a}
.am-permissions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:11px}
.am-module{border:1.5px solid #f1e1e3;border-radius:14px;padding:13px;min-width:0;transition:border-color .2s,background .2s}
.am-module.on{border-color:#eba5ab;background:#fff7f8}
.am-module-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:11px;font-weight:800;color:#6e2730}
.am-module-head button{border:0;background:none;color:#b3121f;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
.am-actions{display:flex;gap:7px;flex-wrap:wrap}
.am-chip{position:relative;cursor:pointer}
.am-chip input{position:absolute;opacity:0;width:1px;height:1px}
.am-chip span{display:inline-block;padding:6px 13px;border:1px solid #e9cdd1;border-radius:99px;background:#fff;font-size:12px;font-weight:700;color:#76575b}
.am-chip input:checked+span{background:#b3121f;border-color:#b3121f;color:#fff}
.am-chip input:focus-visible+span,.am-btn:focus-visible,.am-password button:focus-visible,.am-module-head button:focus-visible{outline:2px solid #e11d2e;outline-offset:2px}
.am-form-footer{display:flex;gap:10px;justify-content:flex-end;margin-top:20px}
.am-alert{padding:13px 15px;border-radius:12px;margin:16px 0;background:#fff0f1;border:1px solid #efc4c9;color:#9b1725;font-weight:600}
.am-success{background:#effaf2;border-color:#c7e8cf;color:#176b34}
.am-table-wrap{overflow:auto}
.am-table{width:100%;border-collapse:collapse;min-width:680px}
.am-table th,.am-table td{text-align:left;padding:13px 12px;border-bottom:1px solid #f3e5e7;font-size:13px}
.am-table th{color:#87676b;background:#fff7f8;font-size:11px;text-transform:uppercase;letter-spacing:.05em}
.am-table tbody tr:hover{background:#fffafa}
.am-user{display:flex;align-items:center;gap:11px}
.am-avatar{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:50%;background:linear-gradient(135deg,#e11d2e,#7a0b14);color:#fff;font-weight:800;text-transform:uppercase}
.am-user small{display:block;color:#987d80;font-size:11px}
.am-role{display:inline-flex;padding:5px 10px;border-radius:99px;background:#fcebed;color:#a21a28;font-size:11px;font-weight:800}
.am-role.master{background:#eeeafe;color:#5940a4}
.am-status{display:inline-flex;align-items:center;gap:6px;font-weight:750}
.am-status::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.am-status.off{color:#b3121f}.am-status.on{color:#18834a}
.am-row-actions{display:flex;gap:7px}
.am-empty{padding:28px;text-align:center;color:#987d80}
@media(max-width:700px){
.am-wrap{padding:18px 14px 50px}.am-hero{padding:22px 20px}.am-hero h1{font-size:25px}
.am-stats{gap:8px}.am-stat{flex-direction:column;text-align:center;gap:6px;padding:12px 6px}
.am-card{padding:16px}.am-grid{grid-template-columns:1fr}
.am-form-footer{flex-direction:column-reverse}
.am-table{min-width:0;display:block}.am-table thead{display:none}
.am-table tbody,.am-table tr,.am-table td{display:block}
.am-table tr{border:1px solid #f1dcde;border-radius:14px;margin-bottom:10px;padding:6px 4px}
.am-table td{border:0;padding:7px 10px}
}
`;

export default function AdminManagement() {
  const [modules, setModules] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const permissionMap = useMemo(() => new Map(permissions.map((item) => [item.module_key, item])), [permissions]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const [moduleData, adminData] = await Promise.all([
        apiRequest("/admin/modules"),
        apiRequest("/admin/admins")
      ]);
      setModules(moduleData.modules || []);
      setAdmins(adminData.admins || []);
      setPermissions((current) => current.length ? current : (moduleData.modules || []).map((module) => blankPermission(module.module_key)));
    } catch (err) {
      setError(err.message || "Unable to load admin management data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const initialLoad = async () => {
      try {
        const [moduleData, adminData] = await Promise.all([
          apiRequest("/admin/modules"),
          apiRequest("/admin/admins")
        ]);
        if (!active) return;
        setModules(moduleData.modules || []);
        setAdmins(adminData.admins || []);
        setPermissions((current) => current.length ? current : (moduleData.modules || []).map((module) => blankPermission(module.module_key)));
      } catch (err) {
        if (active) setError(err.message || "Unable to load admin management data.");
      } finally {
        if (active) setLoading(false);
      }
    };
    initialLoad();
    return () => { active = false; };
  }, []);

  function resetForm() {
    setEditingId(null);
    setUsername("");
    setPassword("");
    setShowPassword(false);
    setPermissions(modules.map((module) => blankPermission(module.module_key)));
  }

  function beginEdit(admin) {
    setEditingId(admin.id);
    setUsername(admin.username);
    setPassword("");
    const existing = new Map((admin.permissions || []).map((item) => [item.module_key, item]));
    setPermissions(modules.map((module) => ({ ...blankPermission(module.module_key), ...(existing.get(module.module_key) || {}) })));
    setNotice("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updatePermission(moduleKey, action, checked) {
    setPermissions((current) => {
      const base = current.length ? current : modules.map((module) => blankPermission(module.module_key));
      return base.map((item) => {
        if (item.module_key !== moduleKey) return item;
        const next = { ...item, [action]: checked };
        if (action === "can_view" && !checked) {
          next.can_create = false; next.can_edit = false; next.can_delete = false;
        }
        if (checked && action !== "can_view") next.can_view = true;
        return next;
      });
    });
  }

  function toggleModule(moduleKey, checked) {
    ACTIONS.forEach((action) => updatePermission(moduleKey, action.key, checked));
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true); setError(""); setNotice("");
    try {
      const payload = { username: username.trim(), permissions };
      if (password) payload.password = password;
      if (editingId) {
        await apiRequest(`/admin/admins/${editingId}`, { method: "PATCH", body: JSON.stringify(payload) });
        setNotice("Admin account and permissions updated.");
      } else {
        if (!password) throw new Error("Set a password of at least 12 characters.");
        payload.password = password;
        await apiRequest("/admin/admins", { method: "POST", body: JSON.stringify(payload) });
        setNotice("Normal Admin created successfully.");
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err.message || "Unable to save admin account.");
    } finally { setSaving(false); }
  }

  async function deactivate(admin) {
    if (!window.confirm(`Deactivate ${admin.username}? They will immediately lose access.`)) return;
    setError(""); setNotice("");
    try {
      await apiRequest(`/admin/admins/${admin.id}`, { method: "DELETE" });
      setNotice(`${admin.username} has been deactivated.`);
      if (editingId === admin.id) resetForm();
      await load();
    } catch (err) { setError(err.message || "Unable to deactivate admin."); }
  }

  async function activate(admin) {
    setError(""); setNotice("");
    try {
      await apiRequest(`/admin/admins/${admin.id}`, { method: "PATCH", body: JSON.stringify({ is_active: true }) });
      setNotice(`${admin.username} has been reactivated.`);
      await load();
    } catch (err) { setError(err.message || "Unable to activate admin."); }
  }

  const activeCount = admins.filter((admin) => admin.is_active).length;
  const stats = [
    { label: "Total admins", value: admins.length, icon: Users },
    { label: "Active", value: activeCount, icon: UserCheck },
    { label: "Inactive", value: admins.length - activeCount, icon: UserX },
  ];

  return <div className="am-page"><style>{styles}</style><Navbar admin />
    <main className="am-wrap">
      <header className="am-hero">
        <h1>Admin Management</h1>
        <p>Create Normal Admin accounts and assign module-wise access.</p>
      </header>
      <div className="am-stats">
        {stats.map(({ label, value, icon: Icon }) => <div className="am-stat" key={label}>
          <i><Icon size={21} /></i>
          <div><strong>{loading ? "–" : value}</strong><span>{label}</span></div>
        </div>)}
      </div>
      {error && <div className="am-alert" role="alert">{error}</div>}
      {notice && <div className="am-alert am-success" role="status">{notice}</div>}

      <section className="am-card">
        <div className="am-title"><h2><UserPlus size={19} />{editingId ? `Edit ${admins.find((a) => a.id === editingId)?.username || "Normal Admin"}` : "Create Normal Admin"}</h2></div>
        <form onSubmit={submit}>
          <div className="am-grid">
            <div className="am-field"><label htmlFor="am-username">Username</label><input id="am-username" value={username} onChange={(event) => setUsername(event.target.value)} minLength={3} maxLength={80} required placeholder="e.g. order.manager" /></div>
            <div className="am-field"><label htmlFor="am-password">{editingId ? "New password (optional)" : "Password (minimum 12 characters)"}</label><div className="am-password"><input id="am-password" type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} minLength={editingId && !password ? undefined : 12} required={!editingId} autoComplete="new-password" placeholder={editingId ? "Leave blank to keep current password" : "Set a secure password"} /><button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></div>
          </div>
          <p className="am-note">New accounts are always created as Normal Admin. Master Admin status cannot be assigned from this screen.</p>
          <h3 className="am-sub">Module permissions</h3>
          <div className="am-permissions">
            {modules.map((module) => {
              const current = permissionMap.get(module.module_key) || blankPermission(module.module_key);
              const any = ACTIONS.some((action) => current[action.key]);
              const all = ACTIONS.every((action) => current[action.key]);
              return <div className={`am-module ${any ? "on" : ""}`} key={module.module_key}>
                <div className="am-module-head">{module.module_name}<button type="button" onClick={() => toggleModule(module.module_key, !all)}>{all ? "Clear" : "Select all"}</button></div>
                <div className="am-actions">{ACTIONS.map((action) => <label className="am-chip" key={action.key}>
                  <input type="checkbox" checked={Boolean(current[action.key])} onChange={(event) => updatePermission(module.module_key, action.key, event.target.checked)} /><span>{action.label}</span>
                </label>)}</div>
              </div>;
            })}
          </div>
          <div className="am-form-footer">
            {editingId && <button className="am-btn" type="button" onClick={resetForm}>Cancel edit</button>}
            <button className="am-btn primary" type="submit" disabled={saving || loading}><ShieldCheck size={16} />{saving ? "Saving..." : editingId ? "Save changes" : "Create Normal Admin"}</button>
          </div>
        </form>
      </section>

      <section className="am-card">
        <div className="am-title"><h2><Users size={19} />Existing administrators</h2><button className="am-btn" type="button" onClick={load} disabled={loading}><RefreshCw size={15} /> Refresh</button></div>
        {loading ? <div className="am-empty">Loading administrators...</div> : admins.length === 0 ? <div className="am-empty">No administrator accounts found.</div> : <div className="am-table-wrap"><table className="am-table"><thead><tr><th>Username</th><th>Role</th><th>Status</th><th>Permissions</th><th>Actions</th></tr></thead><tbody>
          {admins.map((admin) => <tr key={admin.id}>
            <td><div className="am-user"><span className="am-avatar" aria-hidden="true">{String(admin.username).charAt(0)}</span><div><strong>{admin.username}</strong><small>ID: {admin.id}</small></div></div></td>
            <td><span className={`am-role ${admin.role === "master" ? "master" : ""}`}>{admin.role === "master" ? "Master Admin" : "Normal Admin"}</span></td>
            <td><span className={`am-status ${admin.is_active ? "on" : "off"}`}>{admin.is_active ? "Active" : "Inactive"}</span></td>
            <td>{admin.role === "master" ? "Full access" : `${(admin.permissions || []).filter((p) => p.can_view || p.can_create || p.can_edit || p.can_delete).length} module(s) assigned`}</td>
            <td>{admin.role === "master" ? <span style={{ color: "#987d80", fontSize: 12 }}>Protected account</span> : <div className="am-row-actions">
              <button className="am-btn" type="button" onClick={() => beginEdit(admin)}><Pencil size={14} /> Edit</button>
              {admin.is_active
                ? <button className="am-btn danger" type="button" onClick={() => deactivate(admin)}><UserX size={14} /> Deactivate</button>
                : <button className="am-btn" type="button" onClick={() => activate(admin)}><ShieldCheck size={14} /> Activate</button>}
            </div>}</td>
          </tr>)}
        </tbody></table></div>}
      </section>
    </main>
  </div>;
}