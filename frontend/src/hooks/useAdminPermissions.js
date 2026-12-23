import { useMemo } from "react";

export function readAdminAccess() {
  try {
    return JSON.parse(localStorage.getItem("admin_access") || "null");
  } catch {
    return null;
  }
}

export default function useAdminPermissions() {
  return useMemo(() => {
    const admin = readAdminAccess();
    const isMaster = admin?.role === "master";
    const can = (moduleKey, action = "view") => isMaster || admin?.permissions?.[moduleKey]?.[action] === true;
    return { admin, isMaster, can };
  }, []);
}
