import React from "react";
import { Link } from "react-router-dom";
import Logo from "./../../assets/Logos/AlgoMate.png";
import Youtube from "./../../assets/Icons/youtube.svg";
import Instagram from "./../../assets/Icons/instagram.svg";
import Linkedin from "./../../assets/Icons/linkedin.svg";
import Facebook from "./../../assets/Icons/facebook.svg";
import "./chrome.css";
import "./logo.css";

// Add your real profile URLs here. Icons without a URL are shown but not clickable.
const SOCIALS = [
  { name: "LinkedIn", icon: Linkedin, href: "" },
  { name: "Instagram", icon: Instagram, href: "" },
  { name: "YouTube", icon: Youtube, href: "" },
  { name: "Facebook", icon: Facebook, href: "" },
];

const COLUMNS = [
  {
    title: "Learn",
    links: [
      { to: "/course/dsa_in_cpp", label: "DSA in C++" },
      { to: "/course/dsa_in_java", label: "DSA in Java" },
      { to: "/course/dsa_in_python", label: "DSA in Python" },
      { to: "/course/system_design", label: "System design" },
      { to: "/course/fullstack", label: "Full stack" },
    ],
  },
  {
    title: "Practice",
    links: [
      { to: "/sheet", label: "Practice sheet" },
      { to: "/contests", label: "Weekly contests" },
      { to: "/mentorSearch", label: "Mentors" },
      { to: "/resumeAnalyzer", label: "Resume AI" },
      { to: "/store", label: "Coin store" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/aboutUs", label: "About us" },
      { to: "/contactUs", label: "Contact us" },
      { to: "/privacyPolicy", label: "Privacy policy" },
      { to: "/termsAndConditions", label: "Terms and conditions" },
    ],
  },
];

function Footer() {
  return (
    <footer className="am-footer">
      <div className="am-footer__inner">
        <div className="am-footer__brand">
          <Link to="/" className="am-brand" aria-label="AlgoMate home">
            <img src={Logo} alt="" className="logo am-logo" />
            <span>AlgoMate</span>
          </Link>
          <p>
            Practice coding problems, join weekly contests and learn with
            mentors, all in one place.
          </p>
          <div className="am-socials">
            {SOCIALS.map(({ name, icon, href }) =>
              href ? (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={name}
                >
                  <img src={icon} alt="" />
                </a>
              ) : (
                <span key={name} title={name}>
                  <img src={icon} alt={name} />
                </span>
              )
            )}
          </div>
        </div>

        {COLUMNS.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h3>{title}</h3>
            <ul>
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="am-footer__bottom">
        <div>
          <span>
            © {new Date().getFullYear()} AlgoMate. GLA University, Mathura,
            Uttar Pradesh, India.
          </span>
          <span>Made for learners who love to code.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
