import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronsLeft,
  ChevronsRight,
  LogOut,
  Menu,
  X,
  Home,
  Code2,
  Trophy,
  ShoppingBag,
  Users,
  FileText,
} from "lucide-react";
import Logo from "../../../assets/Logos/AlgoMate.png";
import { avatarFor, onAvatarError } from "../../../utils/avatar";

const COLLAPSE_KEY = "algomate_sidebar_collapsed";

const QUICK_LINKS = [
  { to: "/", label: "Home", icon: Home },
  { to: "/sheet", label: "Practice", icon: Code2 },
  { to: "/contests", label: "Contests", icon: Trophy },
  { to: "/store", label: "Store", icon: ShoppingBag },
  { to: "/mentorSearch", label: "Mentors", icon: Users },
  { to: "/resumeAnalyzer", label: "Resume AI", icon: FileText },
];

const readCollapsed = () => {
  try {
    return localStorage.getItem(COLLAPSE_KEY) === "1";
  } catch (e) {
    return false;
  }
};

/**
 * Shared layout for Student, Mentor and Admin workspaces.
 * Items: [{ id, label, icon, section?, badge?, end? }]
 * Route mode (default): item ids are paths relative to basePath.
 * Controlled mode: pass activeId + onSelect (used by the admin console).
 */
function DashboardShell({
  roleLabel,
  basePath,
  items,
  activeId,
  onSelect,
  user,
  onLogout,
  headerActions,
  showQuickLinks = true,
  children,
}) {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(readCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(COLLAPSE_KEY, collapsed ? "1" : "0");
    } catch (e) {}
  }, [collapsed]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, activeId]);

  const isActive = (item) => {
    if (activeId !== undefined) return activeId === item.id;
    const target = item.id ? `${basePath}/${item.id}` : basePath;
    if (!item.id) return location.pathname.replace(/\/$/, "") === basePath;
    return location.pathname === target || location.pathname.startsWith(`${target}/`);
  };

  const activeItem = items.find(isActive);

  const handleSelect = (item) => {
    if (onSelect) onSelect(item.id);
    else navigate(item.id ? `${basePath}/${item.id}` : basePath);
  };

  const sections = items.reduce((acc, item) => {
    const key = item.section || "Workspace";
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const renderNav = (isCollapsed) => (
    <nav aria-label={`${roleLabel} navigation`} className="flex flex-1 flex-col gap-6 overflow-y-auto am-scroll px-3 py-4">
      {Object.entries(sections).map(([section, sectionItems]) => (
        <div key={section} className="flex flex-col gap-1">
          {!isCollapsed && <p className="am-eyebrow px-3 pb-1 text-gray-500">{section}</p>}
          {sectionItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item);
            return (
              <button
                key={item.id || "overview"}
                type="button"
                onClick={() => handleSelect(item)}
                title={isCollapsed ? item.label : undefined}
                aria-current={active ? "page" : undefined}
                className={`group relative flex w-full items-center gap-3 rounded-xl py-2.5 text-sm font-medium transition-colors ${
                  isCollapsed ? "justify-center px-0" : "px-3"
                } ${
                  active
                    ? "bg-brand-500/10 text-gray-50"
                    : "text-gray-400 hover:bg-ink-600/70 hover:text-gray-100"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`active-pill-${roleLabel}`}
                    className="absolute inset-0 rounded-xl border border-brand-500/30 bg-brand-500/10"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                )}
                <Icon
                  className={`relative h-[18px] w-[18px] shrink-0 transition-colors ${
                    active ? "text-brand-300" : "text-gray-500 group-hover:text-gray-200"
                  }`}
                  aria-hidden="true"
                />
                {!isCollapsed && <span className="relative truncate">{item.label}</span>}
                {!isCollapsed && item.badge ? (
                  <span className="relative ml-auto rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                    {item.badge}
                  </span>
                ) : null}
                {isCollapsed && item.badge ? (
                  <span className="absolute right-3 top-2 h-1.5 w-1.5 rounded-full bg-amber-400" />
                ) : null}
              </button>
            );
          })}
        </div>
      ))}
    </nav>
  );

  const renderBrand = (isCollapsed) => (
    <div className={`flex h-16 shrink-0 items-center border-b border-line ${isCollapsed ? "justify-center px-2" : "gap-3 px-5"}`}>
      <Link to="/" className="flex items-center gap-3" aria-label="AlgoMate home">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line-strong bg-ink-600">
          <img src={Logo} alt="" className="h-6 w-6" />
        </span>
        {!isCollapsed && (
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-tight text-gray-50">AlgoMate</span>
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-brand-300">{roleLabel}</span>
          </span>
        )}
      </Link>
    </div>
  );

  const renderUser = (isCollapsed) => (
    <div className="shrink-0 border-t border-line p-3">
      {user && (
        <div className={`mb-2 flex items-center gap-3 rounded-xl p-2 ${isCollapsed ? "justify-center" : "bg-ink-700/60"}`}>
          <img
            src={avatarFor(user?.Picture, user?.Name)}
            onError={onAvatarError(user?.Name)}
            alt={user?.Name ? `${user.Name} avatar` : "Profile avatar"}
            className="h-9 w-9 shrink-0 rounded-full border border-line-strong object-cover"
          />
          {!isCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-gray-100">{user?.Name}</p>
              <p className="truncate text-xs text-gray-500">{user?.Email}</p>
            </div>
          )}
        </div>
      )}
      <button
        type="button"
        onClick={onLogout}
        title={isCollapsed ? "Log out" : undefined}
        className={`flex w-full items-center gap-3 rounded-xl py-2.5 text-sm font-medium text-gray-400 transition-colors hover:bg-red-500/10 hover:text-red-300 ${
          isCollapsed ? "justify-center" : "px-3"
        }`}
      >
        <LogOut className="h-[18px] w-[18px]" aria-hidden="true" />
        {!isCollapsed && <span>Log out</span>}
      </button>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-ink font-sans text-gray-100">
      {/* Desktop sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: collapsed ? 76 : 264 }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="relative z-30 hidden shrink-0 flex-col border-r border-line bg-ink-800 lg:flex"
      >
        {renderBrand(collapsed)}
        {renderNav(collapsed)}
        {renderUser(collapsed)}
        <button
          type="button"
          onClick={() => setCollapsed((c) => !c)}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="absolute -right-3 top-20 flex h-6 w-6 items-center justify-center rounded-full border border-line-strong bg-ink-600 text-gray-300 shadow-panel transition-colors hover:bg-brand-500 hover:text-gray-50"
        >
          {collapsed ? <ChevronsRight className="h-3.5 w-3.5" /> : <ChevronsLeft className="h-3.5 w-3.5" />}
        </button>
      </motion.aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="scrim"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-40 bg-ink/70 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              key="drawer"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-line bg-ink-800 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
            >
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="absolute right-3 top-4 rounded-lg p-2 text-gray-400 hover:bg-ink-600 hover:text-gray-100"
              >
                <X className="h-5 w-5" />
              </button>
              {renderBrand(false)}
              {renderNav(false)}
              {renderUser(false)}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="z-20 flex h-16 shrink-0 items-center gap-3 border-b border-line bg-ink-800/80 px-4 backdrop-blur-xl md:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="rounded-lg p-2 text-gray-300 hover:bg-ink-600 lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 flex-col leading-tight">
            <span className="am-eyebrow hidden text-gray-500 sm:block">{roleLabel} workspace</span>
            <h1 className="truncate font-display text-base font-semibold text-gray-50 md:text-lg">
              {activeItem?.label || "Dashboard"}
            </h1>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {showQuickLinks && (
              <nav aria-label="Platform" className="hidden items-center gap-1 xl:flex">
                {QUICK_LINKS.map(({ to, label, icon: Icon }) => (
                  <Link
                    key={to}
                    to={to}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-gray-400 transition-colors hover:bg-ink-600 hover:text-gray-100"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {label}
                  </Link>
                ))}
              </nav>
            )}
            {headerActions}
            {user && (
              <img
                src={avatarFor(user?.Picture, user?.Name)}
                onError={onAvatarError(user?.Name)}
                alt=""
                className="h-8 w-8 rounded-full border border-line-strong object-cover"
              />
            )}
          </div>
        </header>

        <main className="am-workspace am-scroll flex-1 overflow-y-auto">
          <motion.div
            key={activeId !== undefined ? activeId : location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-full max-w-[1440px] p-4 md:p-6 lg:p-8"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

export default DashboardShell;
