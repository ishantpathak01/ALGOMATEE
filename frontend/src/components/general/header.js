import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import Logo from "./../../assets/Logos/AlgoMate.png";
import { useAppContext } from "../../context/userContext";
import { avatarFor, onAvatarError } from "../../utils/avatar";
import "./chrome.css";
import "./logo.css";

const MENUS = [
  {
    label: "Courses",
    items: [
      { to: "/course/dsa_in_cpp", label: "DSA in C++", sub: "Data structures and algorithms" },
      { to: "/course/dsa_in_java", label: "DSA in Java", sub: "Data structures and algorithms" },
      { to: "/course/dsa_in_python", label: "DSA in Python", sub: "Data structures and algorithms" },
      { to: "/course/system_design", label: "System design", sub: "Design scalable systems" },
      { to: "/course/fullstack", label: "Full stack", sub: "Frontend and backend development" },
    ],
  },
  {
    label: "Explore",
    items: [
      { to: "/mentorSearch", label: "Mentors", sub: "Chat or book a doubt session" },
      { to: "/resumeAnalyzer", label: "Resume AI", sub: "Get feedback on your resume" },
      { to: "/store", label: "Coin store", sub: "Spend the coins you earn" },
    ],
  },
  {
    label: "Practice",
    items: [
      { to: "/sheet", label: "Practice sheet", sub: "DSA problems by topic" },
      { to: "/contests", label: "Weekly contests", sub: "Compete and win coins" },
    ],
  },
];

function Header() {
  const { user } = useAppContext();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location.pathname]);

  const hidden =
    location.pathname.startsWith("/user/assessment/") ||
    location.pathname.startsWith("/notesEditor");

  const profilePath =
    user?.Type === "Mentor" ? "/dashboard/mentor/profile" : "/dashboard/user/profile";

  const menuActive = (m) => m.items.some((i) => location.pathname.startsWith(i.to));

  return (
    <header id="header" className={`am-header ${hidden ? "is-hidden" : ""}`}>
      <div className="am-header__bar">
        <Link to="/" className="am-brand" aria-label="AlgoMate home">
          <img src={Logo} alt="" className="logo am-logo" />
          <span>AlgoMate</span>
        </Link>

        <nav className="am-nav" aria-label="Main">
          {MENUS.map((m) => (
            <div key={m.label} className={`am-item ${menuActive(m) ? "is-active" : ""}`}>
              <button aria-haspopup="true">
                {m.label}
                <ChevronDown size={15} />
              </button>
              <div className="am-menu">
                {m.items.map((i) => (
                  <Link key={i.to} to={i.to}>
                    {i.label}
                    <small>{i.sub}</small>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className={`am-item ${location.pathname.startsWith("/contests") ? "is-active" : ""}`}>
            <Link to="/contests">
              Contests <span className="am-live" aria-hidden="true" />
            </Link>
          </div>
        </nav>

        <div className="am-actions">
          {user ? (
            <Link to={profilePath} className="am-profile">
              <img src={avatarFor(user?.Picture, user?.Name)} onError={onAvatarError(user?.Name)} alt="" />
              <span>{user.Name.split(" ")[0]}</span>
            </Link>
          ) : (
            <Link to="/auth/user" className="am-cta">Get Started</Link>
          )}
          <button
            className="am-burger"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`am-drawer ${open ? "is-open" : ""}`}>
        {MENUS.map((m) => (
          <React.Fragment key={m.label}>
            <h4>{m.label}</h4>
            {m.items.map((i) => (
              <Link key={i.to} to={i.to}>{i.label}</Link>
            ))}
          </React.Fragment>
        ))}
        <Link to={user ? profilePath : "/auth/user"} className="am-cta">
          {user ? "Your profile" : "Get Started"}
        </Link>
      </div>
    </header>
  );
}

export default Header;
