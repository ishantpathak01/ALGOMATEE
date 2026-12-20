import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Code2,
  FileText,
  GraduationCap,
  LayoutGrid,
  ListChecks,
  MessageCircle,
  Monitor,
  Search,
  ShoppingBag,
  Trophy,
  Users,
} from "lucide-react";
import { SmartToyOutlined, KeyboardArrowUp } from "@mui/icons-material";
import { useAppContext } from "../context/userContext";
import Courses from "./../components/courses";
import FAQSection from "../components/general/FAQs";
import GetInTouch from "../components/general/getInTouch";
import ChatbotModal from "../components/general/chattingAgent";
import CompanySlider from "../components/general/slider";
import WeeklyContestBanner from "../components/contest/weeklyContestBanner";
import ContestWinners from "../components/contest/contestWinners";
import Logo from "./../assets/Logos/AlgoMate.png";

import "./homepage.css";

function Reveal({ children, className = "", delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

const PREVIEW_TABS = ["All topics", "Arrays", "Strings", "Trees", "Graphs", "DP"];

const PREVIEW_ROWS = [
  { title: "Two Sum", topic: "Arrays", level: "Easy", done: true },
  { title: "Longest Substring Without Repeating Characters", topic: "Strings", level: "Medium", done: true },
  { title: "Validate Binary Search Tree", topic: "Trees", level: "Medium", done: false },
  { title: "Number of Islands", topic: "Graphs", level: "Medium", done: false },
  { title: "Edit Distance", topic: "DP", level: "Hard", done: false },
];

const PREVIEW_NAV = [
  { icon: LayoutGrid, label: "Dashboard" },
  { icon: ListChecks, label: "Practice sheet", active: true },
  { icon: Trophy, label: "Contests" },
  { icon: Users, label: "Mentors" },
  { icon: FileText, label: "Resume AI" },
];

const FEATURES = [
  {
    to: "/sheet",
    icon: ListChecks,
    title: "Practice sheet",
    text: "Solve DSA problems topic by topic in a built-in code editor and track what you have finished.",
    size: "wide",
  },
  {
    to: "/contests",
    icon: Trophy,
    title: "Weekly contests",
    text: "Compete live, climb the leaderboard and earn coins for every contest.",
  },
  {
    to: "/mentorSearch",
    icon: Users,
    title: "1:1 mentors",
    text: "Chat with a mentor or book a video session when you are stuck on a problem.",
  },
  {
    to: "/resumeAnalyzer",
    icon: FileText,
    title: "Resume AI",
    text: "Upload your resume and get clear feedback on what to improve.",
  },
  {
    to: "/store",
    icon: ShoppingBag,
    title: "Coin store",
    text: "Spend the coins you earn from practice and contests.",
  },
  {
    to: "#explore",
    icon: BookOpen,
    title: "Courses and articles",
    text: "Learn C++, Java, Python, system design and full stack from mentor-written material.",
    size: "wide",
  },
];

function Homepage() {
  const { user } = useAppContext();
  const [showScroll, setShowScroll] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY > 200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const primaryCta = user
    ? {
        to:
          user?.Type === "Mentor"
            ? "/dashboard/mentor/profile"
            : "/dashboard/user/profile",
        label: "Open your dashboard",
      }
    : { to: "/auth/user", label: "Start coding free" };

  return (
    <div className="hp">
      {/* ================= HERO ================= */}
      <section className="hp-hero">
        <div className="hp-glow" aria-hidden="true" />
        <div className="hp-arc hp-arc--outer" aria-hidden="true" />
        <div className="hp-arc hp-arc--inner" aria-hidden="true" />

        <span className="hp-chip hp-chip--code" aria-hidden="true"><Code2 size={22} /></span>
        <span className="hp-chip hp-chip--cap" aria-hidden="true"><GraduationCap size={22} /></span>
        <span className="hp-chip hp-chip--screen" aria-hidden="true"><Monitor size={22} /></span>
        <span className="hp-chip hp-chip--chat" aria-hidden="true"><MessageCircle size={22} /></span>

        <div className="hp-hero__inner">
          <motion.p
            className="hp-pill"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Practice. Compete. Get mentored.
          </motion.p>

          <motion.h1
            className="hp-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
          >
            Master Coding and DSA
            <span className="hp-title__serif">with AlgoMate</span>
          </motion.h1>

          <motion.p
            className="hp-lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
          >
            AlgoMate brings everything you need to get better at coding into
            one place: a DSA practice sheet, weekly contests, expert mentors,
            courses in C++, Java and Python, and resume feedback.
          </motion.p>

          <motion.div
            className="hp-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
          >
            <Link to="/sheet" className="hp-btn hp-btn--dark">
              Free resources
            </Link>
            <Link to={primaryCta.to} className="hp-btn hp-btn--primary">
              {primaryCta.label}
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hp-preview"
          aria-hidden="true"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          <aside className="hp-preview__side">
            <div className="hp-preview__brand">
              <img src={Logo} alt="" />
              <span>AlgoMate</span>
            </div>
            <ul>
              {PREVIEW_NAV.map(({ icon: Icon, label, active }) => (
                <li key={label} className={active ? "is-active" : ""}>
                  <Icon size={16} />
                  {label}
                </li>
              ))}
            </ul>
          </aside>

          <div className="hp-preview__main">
            <div className="hp-preview__bar">
              <span>Dashboard</span>
              <span className="hp-preview__sep">/</span>
              <span className="hp-preview__here">Practice sheet</span>
              <div className="hp-preview__search">
                <Search size={14} />
                Search problems
              </div>
            </div>
            <h2>Practice sheet</h2>
            <p>Pick a topic, solve in the editor and track your progress.</p>
            <div className="hp-preview__tabs">
              {PREVIEW_TABS.map((t, i) => (
                <span key={t} className={i === 0 ? "is-active" : ""}>{t}</span>
              ))}
            </div>
            <div className="hp-preview__rows">
              {PREVIEW_ROWS.map((r, i) => (
                <motion.div
                  className="hp-row"
                  key={r.title}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, delay: 0.8 + i * 0.12 }}
                >
                  <span className={`hp-row__tick ${r.done ? "is-done" : ""}`} />
                  <span className="hp-row__title">{r.title}</span>
                  <span className="hp-row__topic">{r.topic}</span>
                  <span className={`hp-level hp-level--${r.level.toLowerCase()}`}>{r.level}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="hp-section hp-section--tight">
        <WeeklyContestBanner />
        <ContestWinners />
      </section>

      <section className="hp-section">
        <Reveal className="hp-head">
          <h2>Everything you need to become a better coder</h2>
          <p>
            Learn a topic, practise it, get it checked by a mentor and prove it
            in a contest without leaving the platform.
          </p>
        </Reveal>
        <div className="hp-bento">
          {FEATURES.map(({ to, icon: Icon, title, text, size }, i) => {
            const body = (
              <>
                <span className="hp-card__icon"><Icon size={20} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="hp-card__go">Open <ArrowRight size={15} /></span>
              </>
            );
            return (
              <Reveal
                key={title}
                delay={(i % 3) * 0.08}
                className={`hp-cell ${size === "wide" ? "hp-cell--wide" : ""}`}
              >
                {to.startsWith("#") ? (
                  <a href={to} className="hp-card">{body}</a>
                ) : (
                  <Link to={to} className="hp-card">{body}</Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="explore" className="hp-section hp-legacy">
        <Courses />
      </section>

      <section className="hp-section hp-legacy">
        <CompanySlider />
      </section>

      <section className="hp-section">
        <Reveal className="hp-cta">
          <div className="hp-glow hp-glow--cta" aria-hidden="true" />
          <h2>
            Solve your first problem
            <span className="hp-title__serif"> today</span>
          </h2>
          <p>Open the practice sheet, pick a language and run your code.</p>
          <div className="hp-actions">
            <Link to={primaryCta.to} className="hp-btn hp-btn--primary">
              {primaryCta.label}
              <ArrowRight size={18} />
            </Link>
            <Link to="/mentorSearch" className="hp-btn hp-btn--dark">
              Find a mentor
            </Link>
          </div>
        </Reveal>
      </section>

      <section className="hp-section hp-legacy">
        <FAQSection />
        <GetInTouch />
      </section>

      <div className="hp-fab">
        {showScroll && (
          <button onClick={scrollToTop} className="hp-fab__btn" aria-label="Scroll to top">
            <KeyboardArrowUp />
          </button>
        )}
        <button
          onClick={() => setIsChatOpen(!isChatOpen)}
          className="hp-fab__btn hp-fab__btn--chat"
          aria-label="Open AI assistant"
        >
          <SmartToyOutlined />
        </button>
      </div>
      <ChatbotModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
    </div>
  );
}

export default Homepage;
