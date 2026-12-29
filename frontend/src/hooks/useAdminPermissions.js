import { useMemo, useSyncExternalStore } from "react";

let currentAccess = null;
let serialized = "null";

const subscribers = new Set();

export function readAdminAccess() {
  return currentAccess;
}

export function publishAdminAccess(admin) {
  const next =
    admin?.id && ["admin", "master"].includes(admin.role)
      ? admin
      : null;

  const value = JSON.stringify(next);

  try {
    localStorage.removeItem("admin_access");
    localStorage.removeItem("admin_token");

    if (next) {
      localStorage.setItem("admin_session_active", "1");
    } else {
      localStorage.removeItem("admin_session_active");
    }
  } catch {
    // Cookie-based authentication remains unaffected.
  }

  if (value === serialized) return;

  currentAccess = next;
  serialized = value;

  subscribers.forEach((listener) => listener());
}

function subscribe(listener) {
  subscribers.add(listener);

  return () => subscribers.delete(listener);
}

export default function useAdminPermissions() {
  const admin = useSyncExternalStore(
    subscribe,
    readAdminAccess,
    () => null
  );

  return useMemo(() => {
    const isMaster = admin?.role === "master";

    const can = (module, action = "view") =>
      isMaster ||
      (module !== "admin_management" &&
        Object.hasOwn(admin?.permissions || {}, module) &&
        admin.permissions[module]?.[action] === true);

    return { admin, isMaster, can };
  }, [admin]);
}