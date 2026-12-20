import React, { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronsLeft, ChevronsRight, LogOut } from "lucide-react";
import { useAppContext } from "../../context/userContext";
import { avatarFor, onAvatarError } from "../../utils/avatar";
import "./dashboard-theme.css";

/**
 * Shared layout for the student and mentor dashboards.
 * navItems: [{ id, label, icon }] where id is the route segment after /dashboard/<role>/
 */
function DashShell({ navItems, roleLabel, onLogout }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAppContext();
  const [collapsed, setCollapsed] = useState(
    () => typeof window !== "undefined" && window.innerWidth < 768
  );

  // /dashboard/<role>/<section>/...  ->  section
  const section = location.pathname.split("/")[3];
  const width = collapsed ? 76 : 264;

  return (
    <div className="am-dash am-shell">
      <motion.aside
        className={`am-side ${collapsed ? "is-collapsed" : ""}`}
        initial={false}
        animate={{ width }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="am-side__top">
          {!collapsed && (
            <span className="am-side__role">{roleLabel} dashboard</span>
          )}
          <button
            className="am-side__toggle"
            onClick={() => setCollapsed((c) => !c)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronsRight size={16} /> : <ChevronsLeft size={16} />}
          </button>
        </div>

        <div className="am-side__user">
          <img
            className="am-side__avatar"
            src={avatarFor(user?.Picture, user?.Name)}
            onError={onAvatarError(user?.Name)}
            alt=""
          />
          <AnimatePresence initial={false}>
            {!collapsed && (
              <motion.div
                className="am-side__text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                <p className="am-side__name">{user?.Name}</p>
                <p className="am-side__mail">{user?.Email}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="am-side__nav" aria-label={`${roleLabel} dashboard`}>
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              className={`am-side__item ${section === id ? "is-active" : ""}`}
              onClick={() => navigate(`/dashboard/${roleLabel === "Mentor" ? "mentor" : "user"}/${id}`)}
              title={collapsed ? label : undefined}
              aria-current={section === id ? "page" : undefined}
            >
              <Icon size={20} />
              {!collapsed && <span>{label}</span>}
            </button>
          ))}
        </nav>

        <div className="am-side__foot">
          <button
            className="am-side__item am-side__logout"
            onClick={onLogout}
            title={collapsed ? "Log out" : undefined}
          >
            <LogOut size={20} />
            {!collapsed && <span>Log out</span>}
          </button>
        </div>
      </motion.aside>

      <motion.main
        className="am-main"
        initial={false}
        animate={{ marginLeft: width }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="am-main__inner">
          <Outlet />
        </div>
      </motion.main>
    </div>
  );
}

export default DashShell;
