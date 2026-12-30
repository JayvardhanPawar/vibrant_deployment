import { useEffect, useRef, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  ShoppingBag,
  ShoppingCart,
  Package,
  PlusCircle,
  ShieldCheck,
  UserRound,
  LogOut,
  Search,
  Menu,
  X,
  ChevronDown,
  BarChart3,
  Tag,
  ChartColumn,
  Bell,
  CheckCheck,
  History,
} from "lucide-react";

import {
  clearCustomerSession,
  getCustomerToken,
  customerApiRequest,
  subscribeCustomerSession,
} from "../services/customerApi";
import { apiRequest } from "../services/api";
import useAdminPermissions, { publishAdminAccess } from "../hooks/useAdminPermissions";

import { useCart } from "../context/CartContext";

const css = `
/* .navbar.navbar (2 classes) beats the old .navbar { height: 72px; padding: 0 7% }
   rule in index.css, which was squashing this header and making the second
   row overflow on top of the page content. */
.navbar.navbar {
  height: auto;
  min-height: 0;
  padding: 0;
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  width: 100%;
  box-sizing: border-box;
  /* force a vertical stack: top row, then nav row, then mobile menu */
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  margin: 0;
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--red-line);
  box-shadow: 0 6px 24px -14px rgba(179, 18, 31, 0.35);
  animation: nav-drop 0.7s var(--ease) both;
}

/* thin red accent line on very top */
.navbar::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--red-3), var(--red-1), #ff6b76, var(--red-1), var(--red-3));
  background-size: 200% 100%;
  animation: nav-line 6s linear infinite;
}

.navbar > .navbar-main,
.navbar > .navbar-navigation,
.navbar > .mobile-menu {
  width: 100%;
  box-sizing: border-box;
}

.navbar-main {
  max-width: 1440px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

/* ---------- BRAND ---------- */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
  min-width: 0;
}

.brand-logo {
  width: 45px;
  height: 45px;
  object-fit: contain;
}

.brand-name {
  font-size: 21px;
  font-weight: 800;
  color: #222;
  white-space: nowrap;
}

.brand-name span {
  color: #eb2525;
}

/* ---------- SEARCH ---------- */
.navbar-search {
  height: 46px;
  max-width: 490px;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 5px 0 15px;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 12px;
  color: var(--red-1);
  transition: border-color 0.3s ease, background 0.3s ease, box-shadow 0.4s var(--ease);
}

.navbar-search:hover {
  border-color: #eba5ab;
}

.navbar-search:focus-within {
  border-color: var(--red-1);
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.13), 0 14px 26px -16px rgba(225, 29, 46, 0.6);
}

.navbar-search svg {
  flex: none;
  transition: transform 0.4s var(--ease);
}

.navbar-search:focus-within svg {
  transform: scale(1.15) rotate(-8deg);
}

.navbar-search input,
.mobile-search input {
  min-width: 0;
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--red-3);
  font-family: inherit;
  font-size: 13.5px;
}

.navbar-search input::placeholder,
.mobile-search input::placeholder {
  color: #b48a8f;
}

.navbar-search input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.navbar-search button,
.mobile-search button {
  height: 36px;
  padding: 0 18px;
  border: 0;
  border-radius: 9px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}

.navbar-search button:hover,
.mobile-search button:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 18px -8px rgba(179, 18, 31, 0.9);
}

.navbar-search button:active,
.mobile-search button:active {
  transform: scale(0.96);
}

/* ---------- ACCOUNT ACTIONS ---------- */
.navbar-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
  flex-shrink: 0;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.25s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--red-1);
}

.nav-link svg {
  transition: transform 0.4s var(--ease);
}

.nav-link:hover svg {
  transform: translateY(-2px) scale(1.1);
}

.nav-button {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
}

.navbar-register {
  position: relative;
  overflow: hidden;
  padding: 11px 17px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 12px 22px -12px rgba(179, 18, 31, 0.9);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}

.navbar-register::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.45) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: nav-sheen 5s ease-in-out infinite 2s;
}

.navbar-register:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 26px -12px rgba(179, 18, 31, 1);
}

.nav-admin-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.nav-admin-link:hover {
  color: #ffffff;
  background: var(--red-1);
  border-color: var(--red-1);
}

/* ---------- CART ---------- */
.cart-nav-link {
  gap: 8px;
}

.cart-icon-wrap {
  position: relative;
  display: inline-flex;
}

.cart-count {
  position: absolute;
  top: -9px;
  right: -11px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
  border-radius: 20px;
  background: var(--red-1);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  animation: cart-pop 0.5s var(--ease);
}

/* ---------- SECOND NAV ROW ---------- */
.navbar-navigation {
  background: #fff6f6;
  border-top: 1px solid #f7e1e3;
}

.navbar-nav-links {
  max-width: 1440px;
  min-height: 46px;
  margin: 0 auto;
  padding: 0 5%;
  display: flex;
  align-items: center;
  gap: 34px;
}

.navbar-nav-links > a,
.nav-dropdown-trigger {
  position: relative;
  height: 46px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.25s ease;
}

/* animated underline */
.navbar-nav-links > a::after,
.nav-dropdown-trigger::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  border-radius: 3px 3px 0 0;
  background: var(--red-1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s var(--ease);
}

.navbar-nav-links > a:hover,
.navbar-nav-links > a.active,
.nav-dropdown-trigger:hover,
.nav-dropdown:hover .nav-dropdown-trigger {
  color: var(--red-1);
}

.navbar-nav-links > a:hover::after,
.navbar-nav-links > a.active::after,
.nav-dropdown:hover .nav-dropdown-trigger::after {
  transform: scaleX(1);
}

/* ---------- DROPDOWN ---------- */
.nav-dropdown {
  position: relative;
  height: 46px;
  display: flex;
  align-items: center;
}

.nav-dropdown-trigger svg {
  transition: transform 0.4s var(--ease);
}

.nav-dropdown:hover .nav-dropdown-trigger svg,
.nav-dropdown:focus-within .nav-dropdown-trigger svg {
  transform: rotate(180deg);
}

.nav-dropdown-menu {
  position: absolute;
  top: 100%;
  left: -12px;
  min-width: 232px;
  max-height: min(70vh, 560px);
  overflow-y: auto;
  padding: 9px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-top: 3px solid var(--red-1);
  border-radius: 4px 4px 14px 14px;
  box-shadow: 0 24px 40px -18px rgba(122, 11, 20, 0.45);
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity 0.3s ease, transform 0.4s var(--ease), visibility 0s linear 0.3s;
}

.nav-dropdown:hover .nav-dropdown-menu,
.nav-dropdown:focus-within .nav-dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-delay: 0s;
}

.nav-dropdown-menu a {
  position: relative;
  padding: 11px 14px;
  border-radius: 9px;
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease, background 0.25s ease, padding-left 0.35s var(--ease);
}

.nav-dropdown-menu a:hover {
  color: var(--red-1);
  background: var(--red-soft);
  padding-left: 20px;
}

/* ---------- MOBILE ---------- */
.mobile-cart-toggle {
  display: none;
  position: relative;
  flex: none;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border: 1px solid #f7c9ce;
  border-radius: 12px;
  background: #ffffff;
  color: var(--red-2);
  text-decoration: none;
  transition: background 0.3s ease, color 0.3s ease;
}
.mobile-cart-toggle:hover, .mobile-cart-toggle.active { background: var(--red-1); color: #ffffff; }
.mobile-cart-toggle .cart-count { top: -7px; right: -7px; }

.mobile-menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border: 1px solid #f7c9ce;
  border-radius: 12px;
  background: var(--red-soft);
  color: var(--red-2);
  cursor: pointer;
  transition: background 0.3s ease, color 0.3s ease, transform 0.3s var(--ease);
}

.mobile-menu-toggle:hover {
  background: var(--red-1);
  color: #ffffff;
}

.mobile-menu-toggle:active {
  transform: scale(0.92);
}

.mobile-menu-toggle svg {
  animation: icon-swap 0.35s var(--ease);
}

.mobile-menu {
  display: none;
}

.mobile-search {
  height: 46px;
  margin-bottom: 10px;
  padding: 0 6px 0 14px;
  display: flex;
  align-items: center;
  gap: 9px;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 12px;
  color: var(--red-1);
}

.mobile-search:focus-within {
  border-color: var(--red-1);
  background: #ffffff;
}

.mobile-menu > a,
.mobile-menu > button { box-sizing: border-box; }

.mobile-menu > a {
  min-height: 44px;
  padding: 10px 6px;
  line-height: 1.3;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid #f7e1e3;
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 650;
  text-decoration: none;
  transition: color 0.25s ease, padding-left 0.35s var(--ease);
}

.mobile-menu > a:hover {
  color: var(--red-1);
  padding-left: 12px;
}
.mobile-menu > a.sub { padding-left: 24px; color: var(--muted); font-size: 13px; font-weight: 600; }
.mobile-menu > a.sub:hover { padding-left: 30px; }
.mobile-menu-cart-count { margin-left: auto; min-width: 22px; padding: 2px 7px; border-radius: 999px; background: var(--red-1); color: #fff; font-size: 11px; font-weight: 800; text-align: center; }

.mobile-menu > button {
  width: 100%;
  min-height: 44px;
  padding: 11px 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-bottom: 1px solid #f7e1e3;
  background: transparent;
  color: var(--red-2);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}


/* ADMIN NOTIFICATIONS */
.nav-admin-notifications { position: relative; display: inline-flex; align-items: center; }
.nav-admin-notification-button { display:inline-flex; align-items:center; gap:7px; padding:8px 11px; border:1px solid #f3d3d6; border-radius:10px; background:#fff6f6; color:#b3121f; font:inherit; font-size:12px; font-weight:750; cursor:pointer; }
.nav-admin-notification-count { display:inline-flex; align-items:center; justify-content:center; min-width:19px; height:19px; padding:0 5px; border-radius:999px; background:#e11d2e; color:#fff; font-size:10px; font-weight:900; }
.nav-admin-notification-panel { position:absolute; top:calc(100% + 13px); right:0; z-index:1001; width:min(390px,calc(100vw - 24px)); max-height:440px; overflow:auto; padding:12px; border:1px solid #f3d3d6; border-radius:16px; background:#fff; color:#3b1f23; box-shadow:0 24px 60px -24px rgba(60,10,18,.4); }
.nav-admin-notification-head { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:4px 4px 10px; border-bottom:1px solid #f3d3d6; }
.nav-admin-notification-head strong { color:#7a0b14; font-size:14px; }
.nav-admin-notification-head button { border:0; background:transparent; color:#b3121f; font:inherit; font-size:11px; font-weight:800; cursor:pointer; }
.nav-admin-notification-head button:disabled { opacity:.45; cursor:default; }
.nav-admin-notification-empty { padding:24px 10px; color:#7c5b5f; text-align:center; font-size:12px; }
.nav-admin-notification-item { display:flex; width:100%; gap:10px; padding:11px 8px; border:0; border-bottom:1px solid #f6e7e9; border-radius:9px; background:#fff; color:#3b1f23; text-align:left; cursor:pointer; }
.nav-admin-notification-item:last-child { border-bottom:0; }
.nav-admin-notification-item:hover,.nav-admin-notification-item.unread { background:#fff5f6; }
.nav-admin-notification-dot { width:8px; height:8px; flex:none; margin-top:5px; border-radius:50%; background:#e11d2e; }
.nav-admin-notification-item.read .nav-admin-notification-dot { background:#d7c5c8; }
.nav-admin-notification-copy { display:grid; gap:3px; min-width:0; }
.nav-admin-notification-copy strong { color:#7a0b14; font-size:12px; }
.nav-admin-notification-copy span { color:#7c5b5f; font-size:11px; line-height:1.4; }
.nav-admin-notification-copy small { color:#9a7d81; font-size:10px; }
/* admin header */
.navbar-admin .navbar-main {
  min-height: 70px;
}

/* ---------- ADMIN SIDEBAR (desktop) ---------- */
.admin-sidebar { display: none; }

@media (min-width: 1151px) {
  body.has-admin-sidebar { padding-left: 264px; }

  .navbar-admin .navbar-navigation,
  .navbar-admin .brand,
  .navbar-admin .admin-header-link { display: none; }
  .navbar-admin .navbar-main { min-height: 64px; justify-content: flex-end; }

  .admin-sidebar {
    --red-1: #e11d2e;
    --red-2: #b3121f;
    --red-3: #7a0b14;
    --red-line: #f3d3d6;
    --ink: #3b1f23;
    --muted: #7c5b5f;
    --ease: cubic-bezier(0.22, 1, 0.36, 1);
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    z-index: 60;
    width: 264px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border-right: 1px solid var(--red-line);
    box-shadow: 10px 0 30px -24px rgba(179, 18, 31, 0.45);
  }
  .admin-sidebar::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, var(--red-3), var(--red-1), #ff6b76);
  }
  .admin-sidebar .brand { padding: 22px 20px 18px; border-bottom: 1px solid #f7e1e3; }
  .admin-sidebar-label {
    padding: 16px 22px 6px;
    color: #a58a8e;
    font-size: 10.5px;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }
  .admin-sidebar-nav {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 0 12px 12px;
    overflow-y: auto;
    scrollbar-width: thin;
    scrollbar-color: #f0b8bd transparent;
  }
  .admin-sidebar-nav a {
    position: relative;
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 10px 12px;
    border-radius: 10px;
    color: var(--ink);
    font-size: 13px;
    font-weight: 650;
    text-decoration: none;
    transition: background 0.25s ease, color 0.25s ease;
  }
  .admin-sidebar-nav a svg { flex: none; color: var(--muted); transition: color 0.25s ease; }
  .admin-sidebar-nav a:hover { background: #fff3f4; color: var(--red-1); }
  .admin-sidebar-nav a:hover svg { color: var(--red-1); }
  .admin-sidebar-nav a.active { background: #ffe9eb; color: var(--red-2); font-weight: 800; }
  .admin-sidebar-nav a.active svg { color: var(--red-1); }
  .admin-sidebar-nav a.active::before {
    content: "";
    position: absolute;
    left: -12px;
    top: 8px;
    bottom: 8px;
    width: 4px;
    border-radius: 0 4px 4px 0;
    background: var(--red-1);
  }
  .admin-sidebar-foot { padding: 12px; border-top: 1px solid #f7e1e3; display: grid; gap: 4px; }
  .admin-sidebar-user { padding: 6px 12px 10px; color: var(--muted); font-size: 12px; line-height: 1.4; }
  .admin-sidebar-user strong { display: block; color: var(--red-3); font-size: 13px; overflow-wrap: anywhere; }
  .admin-sidebar-foot a,
  .admin-sidebar-foot button {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    box-sizing: border-box;
    padding: 10px 12px;
    border: 0;
    border-radius: 10px;
    background: transparent;
    color: var(--ink);
    font: inherit;
    font-size: 13px;
    font-weight: 650;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: background 0.25s ease, color 0.25s ease;
  }
  .admin-sidebar-foot a:hover,
  .admin-sidebar-foot button:hover { background: #fff3f4; color: var(--red-1); }
  .admin-sidebar a:focus-visible,
  .admin-sidebar button:focus-visible { outline: 2px solid var(--red-1); outline-offset: 2px; }
}

/* ---------- KEYFRAMES ---------- */
@keyframes nav-drop {
  from { transform: translateY(-100%); opacity: 0; }
  to   { transform: none; opacity: 1; }
}

@keyframes nav-line {
  to { background-position: -200% 0; }
}

@keyframes nav-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}

@keyframes cart-pop {
  0%   { transform: scale(0.4); }
  60%  { transform: scale(1.35); }
  100% { transform: scale(1); }
}

@keyframes icon-swap {
  from { transform: rotate(-90deg) scale(0.6); opacity: 0; }
  to   { transform: none; opacity: 1; }
}

@keyframes menu-down {
  from { opacity: 0; transform: translateY(-12px); }
  to   { opacity: 1; transform: none; }
}

@keyframes menu-item-in {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: none; }
}

/* ---------- ADMIN LAYOUT ---------- */
.navbar-main > .nav-admin-notifications { margin-left: auto; }
.navbar-admin .navbar-main { gap: 16px; }
.navbar-admin .navbar-nav-links { justify-content: flex-start; gap: 22px; overflow-x: auto; scrollbar-width: thin; scrollbar-color: #f0b8bd transparent; }
.navbar-admin .navbar-nav-links > a { flex: none; flex-direction: row; gap: 7px; }
.navbar-nav-links, .navbar-main { min-width: 0; }
.mobile-menu > a.active { color: var(--red-1); }

/* Keep the expanded desktop navigation usable on medium-width laptops. */
@media (min-width: 1151px) and (max-width: 1320px) {
  .navbar-main { gap: 14px; padding-left: 2.5%; padding-right: 2.5%; }
  .navbar-search { max-width: 340px; }
  .navbar-actions { gap: 12px; }
  .navbar-nav-links { gap: 18px; }
}

/* ---------- TABLET: actions move into the menu ---------- */
@media (max-width: 1150px) {
  .navbar-main { gap: 16px; padding: 0 3%; }
  .navbar-nav-links { gap: 22px; padding: 0 3%; overflow-x: visible; }
  .navbar-actions,
  .navbar-admin .navbar-navigation { display: none; }
  .navbar-search { max-width: none; }
  .mobile-menu-toggle { display: inline-flex; flex-shrink: 0; }
  .mobile-cart-toggle { display: inline-flex; margin-left: auto; }
  .navbar:not(.navbar-admin) .mobile-menu-toggle { margin-left: 0; }
  .mobile-menu {
    display: flex;
    flex-direction: column;
    padding: 13px 3% 18px;
    background: #ffffff;
    border-top: 1px solid var(--red-line);
    max-height: calc(100vh - 80px);
    max-height: calc(100dvh - 80px);
    padding-bottom: max(18px, env(safe-area-inset-bottom));
    overflow-y: auto;
    overscroll-behavior: contain;
    animation: menu-down 0.3s var(--ease) both;
  }
  .mobile-menu > a, .mobile-menu > button { flex-shrink: 0; }
}

@media (min-width: 761px) {
  .mobile-search { display: none; }
}

@media (min-width: 761px) and (max-width: 1150px) {
  .navbar .mobile-menu {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 24px;
  }
}

/* ---------- PHONE ---------- */
@media (max-width: 760px) {
  .navbar-main,
  .navbar-admin .navbar-main { min-height: 65px; padding: 0 14px; gap: 10px; }
  .navbar-search,
  .navbar-navigation { display: none; }
  .brand-logo { width: 38px; height: 38px; }
  .brand-name { font-size: 18px; overflow: hidden; text-overflow: ellipsis; }
  .mobile-menu { padding: 13px 18px 18px; }
  .mobile-search { flex-shrink: 0; }
  .mobile-search input { font-size: 16px; }

  /* bell only; the panel spans the screen under the header */
  .nav-admin-notifications { position: static; }
  .nav-admin-notification-button { position: relative; width: 42px; height: 42px; justify-content: center; padding: 0; }
  .nav-admin-notification-label { display: none; }
  .nav-admin-notification-count { position: absolute; top: -6px; right: -6px; }
  .nav-admin-notification-panel { top: calc(100% + 8px); left: 12px; right: 12px; width: auto; max-height: 70vh; }
}

@media (max-width: 380px) {
  .navbar-main,
  .navbar-admin .navbar-main { padding: 0 10px; gap: 8px; }
  .brand { gap: 6px; }
  .brand-logo { width: 32px; height: 32px; }
  .brand-name { font-size: 16px; }
  .mobile-cart-toggle, .mobile-menu-toggle { width: 38px; height: 38px; }
}

/* ---------- ACCESSIBILITY ---------- */
.navbar a:focus-visible,
.navbar button:focus-visible,
.navbar input:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .navbar,
  .navbar *,
  .navbar::before,
  .navbar *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;

const ADMIN_LINKS = [
  { to: "/admin/homepage-banners", label: "Homepage Banners", icon: Package, exact: true, module: "homepage_banners" },
  { to: "/admin/dashboard", label: "Overview", icon: ChartColumn, exact: true, module: "dashboard" },
  { to: "/admin/products/add", label: "Add Product", icon: PlusCircle, exact: true, module: "products", action: "create" },
  { to: "/admin/products", label: "View All Products", icon: Package, exact: true, module: "products" },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag, module: "orders" },
  { to: "/admin/cod-collections", label: "COD Collections", icon: Package, module: "payments_cod" },
  { to: "/admin/returns", label: "Returns", icon: Package, module: "returns_replacements" },
  { to: "/admin/reports", label: "Reports", icon: BarChart3, module: "reports" },
  { to: "/admin/delivery-staff", label: "Delivery Staff", icon: UserRound, exact: true, module: "delivery_staff" },
  { to: "/admin/delivery-staff-report", label: "Delivery Staff Report", icon: ChartColumn, exact: true, module: "reports" },
  { to: "/admin/audit-logs", label: "Audit Logs", icon: History, exact: true, module: "audit_logs" },
  {
  to: "/admin/promotions",
  label: "Promotions",
  icon: Tag,
  exact: true,
  module: "promotions"
},
  { to: "/admin/admins", label: "Admin Management", icon: ShieldCheck, exact: true, module: "admin_management", masterOnly: true },
];

export default function Navbar({ admin = false }) {
  const location = useLocation();
  const navigate = useNavigate();

  const { cartCount, clearCart } = useCart();

  const [loggedIn, setLoggedIn] = useState(
    Boolean(getCustomerToken())
  );

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [adminNotifications, setAdminNotifications] = useState([]);
  const [adminUnreadCount, setAdminUnreadCount] = useState(0);
  const { admin: adminAccess, can: canView } = useAdminPermissions();
  const [adminNotificationsOpen, setAdminNotificationsOpen] = useState(false);

  useEffect(() => subscribeCustomerSession(() => {
    setLoggedIn(Boolean(getCustomerToken()));
  }), []);

  useEffect(() => {
    let mounted = true;

    setMobileMenuOpen(false);

    const token = getCustomerToken();
    if (!token) {
      setLoggedIn(false);
      return () => { mounted = false; };
    }

    customerApiRequest("/customer/me")
      .then((data) => {
        if (!mounted || getCustomerToken() !== token) return;

        localStorage.setItem("customer_data", JSON.stringify(data.customer));
        setLoggedIn(true);
      })
      .catch(() => {
        if (!mounted) return;

        // customerApi clears invalid sessions on HTTP 401. Temporary network
        // errors must not make a valid local session appear logged out.
        setLoggedIn(Boolean(getCustomerToken()));
      });

    return () => { mounted = false; };
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const onKey = (event) => { if (event.key === "Escape") setMobileMenuOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const query = window.matchMedia?.("(min-width: 1151px)");
    if (!query) return undefined;
    const onChange = (event) => { if (event.matches) setMobileMenuOpen(false); };
    query.addEventListener?.("change", onChange);
    return () => query.removeEventListener?.("change", onChange);
  }, []);

  useEffect(() => {
    if (!admin) return undefined;
    document.body.classList.add("has-admin-sidebar");
    return () => document.body.classList.remove("has-admin-sidebar");
  }, [admin]);

  const notificationRef = useRef(null);

  useEffect(() => {
    setAdminNotificationsOpen(false);
  }, [location.pathname]);


  useEffect(() => {
    if (!adminNotificationsOpen) return undefined;
    const close = (event) => {
      if (event.type === "keydown" ? event.key === "Escape" : !notificationRef.current?.contains(event.target)) {
        setAdminNotificationsOpen(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [adminNotificationsOpen]);

  useEffect(() => {
    if (!admin || !canView("notifications")) return undefined;
    let active = true;
    const load = async () => {
      try {
        const data = await apiRequest("/admin/notifications");
        if (!active) return;
        setAdminNotifications(data.notifications || []);
        setAdminUnreadCount(Number(data.unread_count || 0));
      } catch (error) {
        if (error.status !== 401) console.error("Admin notifications could not be loaded:", error.message);
      }
    };
    load();
    const timer = window.setInterval(load, 10000);
    return () => { active = false; window.clearInterval(timer); };
  }, [admin, adminAccess, canView]);

  async function openAdminNotification(item) {
    try {
      if (!Number(item.is_read)) {
        await apiRequest(`/admin/notifications/${item.id}/read`, { method: "PATCH" });
        setAdminNotifications((items) => items.map((n) => n.id === item.id ? { ...n, is_read: 1 } : n));
        setAdminUnreadCount((count) => Math.max(0, count - 1));
      }
    } catch (error) { console.error("Unable to mark notification as read:", error.message); }
    setAdminNotificationsOpen(false);
    if (item.reference_type === "return") navigate("/admin/returns");
    else if (item.reference_type === "order") navigate(`/admin/orders/${item.reference_id}`);
  }

  async function markAllAdminNotificationsRead() {
    try {
      await apiRequest("/admin/notifications/read-all", { method: "PATCH" });
      setAdminNotifications((items) => items.map((n) => ({ ...n, is_read: 1 })));
      setAdminUnreadCount(0);
    } catch (error) { console.error("Unable to mark notifications as read:", error.message); }
  }

  function formatAdminNotificationDate(value) {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  }

  function handleLogout() {
    clearCustomerSession();
    clearCart();
    setLoggedIn(false);
    setMobileMenuOpen(false);
    navigate("/");
  }

  function handleSearch(event) {
    event.preventDefault();

    const query = searchText.trim();

    if (!query) {
      navigate("/products");
      return;
    }

    navigate(`/products?search=${encodeURIComponent(query)}`);
    setMobileMenuOpen(false);
  }

  function closeMobileMenu() {
    setMobileMenuOpen(false);
  }

  const isActive = (path) => location.pathname === path;

  async function handleAdminLogout() {
    try {
      await apiRequest("/admin/logout", { method: "POST" });
      publishAdminAccess(null);
      navigate("/admin/login", { replace: true });
    } catch (error) {
      if (error.status === 401) { publishAdminAccess(null); navigate("/admin/login", {replace:true}); }
      else window.alert(error.message || "Logout could not be confirmed. Please retry.");
    }
  }

  const adminLinks = ADMIN_LINKS.filter(({ module, action = "view", masterOnly }) => canView(module, action) && (!masterOnly || adminAccess?.role === "master")).map(({ to, label, icon: Icon, exact }) => {
    const active = exact ? isActive(to) : location.pathname.startsWith(to);
    return (
      <Link key={to} to={to} className={active ? "active" : ""} onClick={closeMobileMenu}>
        <Icon size={16} /> {label}
      </Link>
    );
  });

  return (
    <>
    <header className={`navbar ${admin ? "navbar-admin" : ""}`}>
      <style>{css}</style>

      <div className="navbar-main">
       {/* BRAND */}
<Link to="/" className="brand" onClick={closeMobileMenu}>
  <img
    src="/Vlogo.png"
    alt="Vibrant Infotech"
    className="brand-logo"
  />

  <span className="brand-name">
    Vibrant<span>Infotech</span>
  </span>
</Link>

        {/* DESKTOP SEARCH */}
        {!admin && (
          <form className="navbar-search" onSubmit={handleSearch}>
            <Search size={19} />

            <input
              type="search"
              placeholder="Search printers, brands, models..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />

            <button type="submit">Search</button>
          </form>
        )}

        {admin && canView("notifications") && (
              <div className="nav-admin-notifications" ref={notificationRef}>
                <button type="button" className="nav-admin-notification-button" onClick={() => { setAdminNotificationsOpen((open) => !open); closeMobileMenu(); }} aria-label={`Notifications, ${adminUnreadCount} unread`} aria-expanded={adminNotificationsOpen}>
                  <Bell size={17} /> <span className="nav-admin-notification-label">Notifications</span>
                  {adminUnreadCount > 0 && <span className="nav-admin-notification-count">{adminUnreadCount > 99 ? "99+" : adminUnreadCount}</span>}
                </button>
                {adminNotificationsOpen && <div className="nav-admin-notification-panel">
                  <div className="nav-admin-notification-head"><strong>Notifications</strong><button type="button" onClick={markAllAdminNotificationsRead} disabled={adminUnreadCount === 0}><CheckCheck size={13} /> Mark all read</button></div>
                  {adminNotifications.length === 0 ? <div className="nav-admin-notification-empty">No notifications yet.</div> : adminNotifications.map((item) => <button type="button" key={item.id} className={`nav-admin-notification-item ${Number(item.is_read) ? "read" : "unread"}`} onClick={() => openAdminNotification(item)}><span className="nav-admin-notification-dot" /><span className="nav-admin-notification-copy"><strong>{item.title}</strong><span>{item.message}</span><small>{formatAdminNotificationDate(item.created_at)}</small></span></button>)}
                </div>}
              </div>
        )}

        {/* DESKTOP ACTIONS */}
        <div className="navbar-actions">
          {admin ? (
            <>
              <span className="nav-link" title="Signed-in administrator">{adminAccess?.username || "Admin"} · {adminAccess?.role === "master" ? "Master Admin" : "Normal Admin"}</span>
              <Link to="/" className="nav-link admin-header-link">
                <ShoppingBag size={17} /> View Website
              </Link>
              <button type="button" className="nav-link nav-button admin-header-link" onClick={handleAdminLogout}>
                <LogOut size={17} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/cart"
                className={`nav-link cart-nav-link ${
                  isActive("/cart") ? "active" : ""
                }`}
              >
                <span className="cart-icon-wrap">
                  <ShoppingCart size={21} />

                  {/* key restarts the pop animation whenever the count changes */}
                  <span className="cart-count" key={cartCount}>
                    {cartCount}
                  </span>
                </span>

                <span>Cart</span>
              </Link>

              {loggedIn ? (
                <>
                  <Link
                    to="/account"
                    className={`nav-link ${
                      isActive("/account") ? "active" : ""
                    }`}
                  >
                    <UserRound size={18} />
                    My Account
                  </Link>

                  <button
                    type="button"
                    className="nav-link nav-button"
                    onClick={handleLogout}
                  >
                    <LogOut size={17} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="nav-link">
                    Login
                  </Link>

                  <Link to="/register" className="navbar-register">
                    Create Account
                  </Link>
                </>
              )}

              {/* <Link to="/delivery/login" className="nav-link">
                <Package size={16} />
                Delivery Login
              </Link> */}

              {/* <Link to="/admin/login" className="nav-admin-link">
                <ShieldCheck size={16} />
                Admin
              </Link> */}
            </>
          )}
        </div>

        {/* MOBILE CART SHORTCUT (customer only) */}
        {!admin && (
          <Link
            to="/cart"
            className={`mobile-cart-toggle ${isActive("/cart") ? "active" : ""}`}
            aria-label={`Shopping cart, ${cartCount} items`}
            onClick={closeMobileMenu}
          >
            <ShoppingCart size={20} />
            <span className="cart-count" key={cartCount}>{cartCount}</span>
          </Link>
        )}

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => { setMobileMenuOpen((current) => !current); setAdminNotificationsOpen(false); }}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X size={25} key="x" />
          ) : (
            <Menu size={25} key="menu" />
          )}
        </button>
      </div>

      {/* MAIN NAVIGATION */}
      {!admin && (
        <div className="navbar-navigation">
          <nav className="navbar-nav-links">
            <Link
              to="/"
              className={isActive("/") ? "active" : ""}
              onClick={closeMobileMenu}
            >
              Home
            </Link>

            <Link
              to="/products"
              className={isActive("/products") ? "active" : ""}
              onClick={closeMobileMenu}
            >
              All Products
            </Link>

            <div className="nav-dropdown">
              <Link to="/products" className="nav-dropdown-trigger">
                Printers <ChevronDown size={15} />
              </Link>

              <div className="nav-dropdown-menu">
                <Link to="/products?category=Printers" onClick={closeMobileMenu}>All Printers</Link>
                <Link to="/products?category=Printers&technology=laser" onClick={closeMobileMenu}>Laser Printers</Link>
                <Link to="/products?category=Printers&technology=barcode" onClick={closeMobileMenu}>Barcode Printers</Link>
                <Link to="/products?category=Printers&functionType=multi" onClick={closeMobileMenu}>Multifunction Printers</Link>
                <Link to="/products?category=Printers&printerType=mono" onClick={closeMobileMenu}>Monochrome Printers</Link>
                <Link to="/products?category=Printers&printerType=colour" onClick={closeMobileMenu}>Colour Printers</Link>
                <Link to="/products?category=Printers&format=a3" onClick={closeMobileMenu}>A3 Printers</Link>
                <Link to="/products?category=Printers&format=a4" onClick={closeMobileMenu}>A4 Printers</Link>
              </div>
            </div>

            <Link to="/products?category=Toner%20Cartridges" onClick={closeMobileMenu}>
              Toner Cartridges
            </Link>

            <Link to="/products?category=Printer%20Accessories" onClick={closeMobileMenu}>
              Accessories
            </Link>

            <div className="nav-dropdown">
              <Link to="/products" className="nav-dropdown-trigger">
                More Supplies <ChevronDown size={15} />
              </Link>
              <div className="nav-dropdown-menu">
                <Link to="/products?category=Drum%20Units" onClick={closeMobileMenu}>Drum Units</Link>
                <Link to="/products?category=Printer%20Parts" onClick={closeMobileMenu}>Printer Parts</Link>
               
              </div>
            </div>

            <Link
              to="/products?view=brands"
              onClick={closeMobileMenu}
            >
              Brands
            </Link>

            <Link to="/contact" onClick={closeMobileMenu}>
              Support
            </Link>
          </nav>
        </div>
      )}

      {/* ADMIN LINKS: desktop row */}
      {admin && (
        <div className="navbar-navigation">
          <nav className="navbar-nav-links" aria-label="Admin">{adminLinks}</nav>
        </div>
      )}

      {/* ADMIN MOBILE MENU */}
      {admin && mobileMenuOpen && (
        <div className="mobile-menu">
          {adminLinks}
          <Link to="/" onClick={closeMobileMenu}>
            <ShoppingBag size={16} /> View Website
          </Link>
          <button type="button" onClick={handleAdminLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>
      )}

      {/* CUSTOMER MOBILE MENU */}
      {!admin && mobileMenuOpen && (
        <div className="mobile-menu">
          <form className="mobile-search" onSubmit={handleSearch}>
            <Search size={18} />

            <input
              type="search"
              placeholder="Search products..."
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />

            <button type="submit">Search</button>
          </form>

          <Link to="/" onClick={closeMobileMenu}>Home</Link>
          <Link to="/products" onClick={closeMobileMenu}>All Products</Link>

          <Link to="/products?category=Printers" onClick={closeMobileMenu}>All Printers</Link>
          <Link className="sub" to="/products?category=Printers&technology=laser" onClick={closeMobileMenu}>Laser Printers</Link>
          
          <Link className="sub" to="/products?category=Printers&technology=barcode" onClick={closeMobileMenu}>Barcode Printers</Link>
          <Link className="sub" to="/products?category=Printers&functionType=multi" onClick={closeMobileMenu}>Multifunction Printers</Link>
          <Link to="/products?category=Toner%20Cartridges" onClick={closeMobileMenu}>Toner Cartridges</Link>
          <Link to="/products?category=Drum%20Units" onClick={closeMobileMenu}>Drum Units</Link>
          <Link to="/products?category=Printer%20Parts" onClick={closeMobileMenu}>Printer Parts</Link>
          <Link to="/products?category=Printer%20Accessories" onClick={closeMobileMenu}>Printer Accessories</Link>
          

          <Link
            to="/products?view=brands"
            onClick={closeMobileMenu}
          >
            Brands
          </Link>

          <Link to="/contact" onClick={closeMobileMenu}>Support</Link>

          <Link to="/cart" onClick={closeMobileMenu}>
            <ShoppingCart size={16} /> Shopping Cart
            <span className="mobile-menu-cart-count">{cartCount}</span>
          </Link>

          {loggedIn ? (
            <>
              <Link to="/account" onClick={closeMobileMenu}>
                My Account
              </Link>

              <button type="button" onClick={handleLogout}>
                <LogOut size={17} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={closeMobileMenu}>Login</Link>
              <Link to="/register" onClick={closeMobileMenu}>
                Create Account
              </Link>
            </>
          )}

          {/* <Link to="/delivery/login" onClick={closeMobileMenu}>
            <Package size={17} /> Delivery Login
          </Link>

          <Link to="/admin/login" onClick={closeMobileMenu}>
            <ShieldCheck size={16} /> Admin Login
          </Link> */}
        </div>
      )}
    </header>

    {/* ADMIN SIDEBAR: desktop only (rendered outside the header so it can be fixed) */}
    {admin && (
      <aside className="admin-sidebar" aria-label="Admin sidebar">
        <Link to="/admin/dashboard" className="brand">
          <img src="/Vlogo.png" alt="Vibrant Infotech" className="brand-logo" />
          <span className="brand-name">Vibrant<span>Infotech</span></span>
        </Link>

        <div className="admin-sidebar-label">Menu</div>
        <nav className="admin-sidebar-nav" aria-label="Admin">{adminLinks}</nav>

        <div className="admin-sidebar-foot">
          <div className="admin-sidebar-user">
            <strong>{adminAccess?.username || "Admin"}</strong>
            {adminAccess?.role === "master" ? "Master Admin" : "Normal Admin"}
          </div>
          <Link to="/"><ShoppingBag size={17} /> View Website</Link>
          <button type="button" onClick={handleAdminLogout}><LogOut size={17} /> Logout</button>
        </div>
      </aside>
    )}
    </>
  );
}