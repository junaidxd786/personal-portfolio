import React, { useState, useEffect, useRef } from "react";
import { Agentation } from "agentation";
import "./App.css";

/* ─────────── DATA ─────────── */
const IMGS = {
  about: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
  avatar1: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80",
  avatar2: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
  avatar3: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
  avatar4: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
  avatar5: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  proj1: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
  proj2: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80",
  proj3: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=900&q=80",
  proj4: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80",
  contact: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
};

const NAV_LINKS = [
  { label: "HOME", id: "section-hero" },
  { label: "ABOUT", id: "section-about" },
  { label: "WORK", id: "section-projects" },
  { label: "SERVICES", id: "section-expertise" },
  { label: "TECH", id: "section-techstack" },
  { label: "REVIEWS", id: "section-testimonials" },
  { label: "CONTACT", id: "section-contact" },
];

const PROJECTS = [
  { id: 1, tag: "WEB APP", title: "Pulse — Analytics Dashboard", desc: "Real-time analytics platform with live data streaming, dynamic visualizations, and role-based access control.", img: "proj1", techs: ["React", "Next.js", "Supabase"], status: "LIVE" },
  { id: 2, tag: "MOBILE APP", title: "Bazaar — E-Commerce App", desc: "A full-featured cross-platform e-commerce app delivering native performance on iOS and Android.", img: "proj2", techs: ["Flutter", "Dart", "Firebase"], status: "LIVE" },
  { id: 3, tag: "MOBILE APP", title: "Chattr — Real-time Chat", desc: "End-to-end encrypted messaging with group channels, file sharing, and voice notes.", img: "proj3", techs: ["Flutter", "Supabase", "WebSocket"], status: "BETA" },
  { id: 4, tag: "AI AGENT", title: "NeuralFlow — AI Automation", desc: "A multi-agent orchestration system with autonomous task planning and persistent vector memory.", img: "proj4", techs: ["Python", "LangChain", "FastAPI"], status: "LIVE" },
];

const TESTIMONIALS = [
  { quote: "This developer's work is simply exceptional — a perfect blend of clean code, thoughtful architecture, and beautiful visual aesthetics.", name: "Sarah Al-Rashid", role: "CEO, TechStart Dubai", avatar: "avatar1", rating: 5 },
  { quote: "Muhammad delivered our mobile app two weeks ahead of schedule. The attention to detail and performance optimization was outstanding.", name: "James Chen", role: "CTO, FinVault", avatar: "avatar2", rating: 5 },
  { quote: "Working with MJ felt like having a senior engineer embedded in our team. His AI agent solution completely transformed our workflow.", name: "David Okonkwo", role: "Founder, DataPulse AI", avatar: "avatar3", rating: 5 },
  { quote: "The e-commerce platform he built handles 10k+ daily users effortlessly. Reliable, scalable, and beautifully designed.", name: "Amira Hassan", role: "Director, Luxe Marketplace", avatar: "avatar4", rating: 5 },
  { quote: "From concept to deployment in record time. Muhammad's full-stack expertise and proactive communication made the entire project seamless.", name: "Robert Kim", role: "VP Engineering, CloudSync", avatar: "avatar5", rating: 5 },
];

const EXPERTISE = [
  { num: "01", title: "Full-Stack Web Dev", desc: "Production-ready web apps with Next.js, React, and TypeScript — from responsive frontends to scalable REST APIs." },
  { num: "02", title: "Mobile App Development", desc: "Cross-platform apps with Flutter and Dart — pixel-perfect UIs, smooth 60fps animations, and offline-first architecture." },
  { num: "03", title: "AI Agent Engineering", desc: "Autonomous AI systems with Python and LangChain — capable of multi-step reasoning, tool use, and persistent memory." },
  { num: "04", title: "Backend Architecture", desc: "Scalable backends with Supabase and PostgreSQL — real-time subscriptions, row-level security, and zero-downtime migrations." },
];

const TECH_STACK = [
  { name: "Flutter", color: "#54C5F8", icon: <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M14.314 0L2.3 12 6 15.7 21.7 0h-7.386z" fill="#54C5F8" /><path d="M14.314 11.998L6.3 20l3.7 3.7 1.985-1.985 5.715-5.715-3.386-4.002z" fill="#01579B" /><path d="M6.3 20l5.835-1.345-2.149-2.175L6.3 20z" fill="#29B6F6" /><path d="M14.314 11.998l3.386 4.002-5.55 5.55L8.2 22.002l6.114-10.004z" fill="#54C5F8" /></svg> },
  { name: "Dart", color: "#00B4AB", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M4.105 4.105S9.158 1.58 11.684 1.58c2.527 0 5.263.504 5.263.504l-5.14 5.14H4.105V4.105zM4.105 19.895S1.58 14.843 1.58 12.316c0-2.527.504-5.263.504-5.263l5.14 5.14v7.702H4.105zM19.895 4.105h-7.702l-5.14-5.14S9.159-1.58 12.316-1.58c2.527 0 5.263.504 5.263.504l2.316 5.181zM19.895 19.895v-7.702l5.14-5.14s.504 2.736.504 5.263c0 2.527-2.527 5.157-2.527 5.157l-3.117 2.422z" fill="#00B4AB" /></svg> },
  { name: "Python", color: "#FFD43B", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.887S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.031v-2.868s-.109-3.402 3.349-3.402h5.769s3.24.052 3.24-3.13V3.25S18.28 0 11.914 0zm-3.21 1.874a1.047 1.047 0 1 1 0 2.095 1.047 1.047 0 0 1 0-2.095z" fill="#FFD43B" /><path d="M12.087 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752H12v-.826h8.134S24 18.21 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.031v2.868s.109 3.402-3.349 3.402H9.448s-3.24-.052-3.24 3.13V20.75S5.721 24 12.087 24zm3.21-1.874a1.047 1.047 0 1 1 0-2.095 1.047 1.047 0 0 1 0 2.095z" fill="#4584B6" /></svg> },
  { name: "Next.js", color: "#FFFFFF", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.052.54-.052.479 0 .558.019.683.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" fill="white" /></svg> },
  { name: "React", color: "#61DAFB", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><circle cx="12" cy="11.955" r="2.1" fill="#61DAFB" /><path d="M12 7.2c3.627 0 7.02.515 9.57 1.36 2.996 1.005 4.83 2.566 4.83 3.395 0 .87-1.94 2.512-5.102 3.54C18.65 16.39 15.416 16.8 12 16.8c-3.412 0-6.642-.41-9.29-1.305C-.37 14.47-2.4 12.828-2.4 11.955c0-.826 1.838-2.385 4.83-3.394C4.98 7.715 8.374 7.2 12 7.2z" stroke="#61DAFB" strokeWidth="1.2" fill="none" /><path d="M8.25 9.577c1.81-3.15 3.96-5.697 5.908-7.228C16.36.459 18.367-.074 19.048.35c.7.435.944 2.558.267 5.494-.535 2.318-1.647 5.02-3.138 7.623-1.494 2.607-3.178 4.91-4.81 6.468-1.985 1.893-3.942 2.72-4.683 2.28-.76-.45-.958-2.724-.19-5.817.545-2.194 1.568-4.668 2.755-6.801z" stroke="#61DAFB" strokeWidth="1.2" fill="none" /><path d="M8.253 14.36c-1.81-3.152-2.897-6.353-3.028-8.895-.152-2.998.77-4.81 1.5-5.156.752-.36 2.726.397 4.795 2.29 1.573 1.458 3.118 3.598 4.455 6.045 1.34 2.451 2.28 4.934 2.64 7.083.45 2.7-.064 4.673-.793 5.02-.712.337-2.594-.364-4.596-2.207-1.463-1.363-3.008-3.38-4.973-6.18z" stroke="#61DAFB" strokeWidth="1.2" fill="none" /></svg> },
  { name: "TypeScript", color: "#3178C6", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><rect width="24" height="24" rx="3" fill="#3178C6" /><path d="M13.19 14.856v1.718c.28.143.61.25.99.323.382.073.78.11 1.198.11.408 0 .793-.04 1.157-.12.364-.079.683-.21.957-.393.274-.182.49-.42.65-.712.159-.293.238-.65.238-1.073 0-.31-.046-.582-.138-.815a1.891 1.891 0 0 0-.39-.616 2.827 2.827 0 0 0-.614-.48 6.24 6.24 0 0 0-.8-.376 9.54 9.54 0 0 1-.52-.231 2.01 2.01 0 0 1-.352-.228.88.88 0 0 1-.208-.267.752.752 0 0 1-.069-.327c0-.113.023-.214.07-.303a.62.62 0 0 1 .196-.225.914.914 0 0 1 .303-.14 1.43 1.43 0 0 1 .387-.049c.1 0 .207.008.322.025.114.016.228.042.342.078.113.036.223.082.329.137.106.056.202.12.288.193V10.53a4.06 4.06 0 0 0-.847-.215 6.168 6.168 0 0 0-.972-.072c-.403 0-.784.046-1.145.137-.36.092-.677.234-.949.428a2.08 2.08 0 0 0-.641.726c-.157.29-.236.632-.236 1.025 0 .508.144.94.433 1.295.288.355.718.653 1.29.894l.546.224c.19.08.356.16.498.241.142.081.254.17.336.268a.532.532 0 0 1 .123.348.685.685 0 0 1-.065.298.576.576 0 0 1-.196.23.99.99 0 0 1-.326.15 1.675 1.675 0 0 1-.454.055c-.303 0-.608-.058-.914-.175a3.236 3.236 0 0 1-.84-.494zM9.765 11.28H11.7V9.9H6V11.28h1.927V18h1.838V11.28z" fill="white" /></svg> },
  { name: "Supabase", color: "#3ECF8E", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.003.025.037 7.484c.015.986 1.261 1.41 1.875.637l9.262-11.652c1.093-1.375.113-3.403-1.648-3.403h-9.58L11.9 1.036z" fill="#3ECF8E" /></svg> },
];

const MARQUEE_ROW1 = ["SKETCH", "—", "DESIGN", "—", "DEVELOPMENT", "—", "LAUNCH", "—"];
const MARQUEE_ROW2 = ["MOBILE", "—", "WEB", "—", "AI AGENTS", "—", "BACKEND", "—"];

/* ─────────── HOOKS ─────────── */
function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const handler = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [ids]);
  return active;
}

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useCountUp(target, isVisible, duration = 1400) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!isVisible) return;
    const num = parseInt(target, 10);
    let start = 0;
    const increment = Math.ceil(num / (duration / 16));
    const timer = setInterval(() => {
      start += increment;
      if (start >= num) { setCount(num); clearInterval(timer); }
      else setCount(start);
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target, duration]);
  return count;
}

/* ─────────── ICONS ─────────── */
function ArrowIcon({ color = "#000", size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

function DiagArrow({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5">
      <path d="M7 17L17 7M17 7H7M17 7V17" />
    </svg>
  );
}

function ChevronLeft({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 18l-6-6 6-6" />
    </svg>
  );
}

function ChevronRight({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 18l6-6-6-6" />
    </svg>
  );
}

/* Tick / checkmark SVG accent */
function TickMark({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M4 17L13 26L28 8" stroke="#F39C12" strokeWidth="3.5"
        strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ─────────── REVEAL WRAPPER ─────────── */
function Reveal({ children, delay = 0, className = "", style = {} }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={`reveal ${visible ? "revealed" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

/* ─────────── HEADER ─────────── */
function Header() {
  const sectionIds = NAV_LINKS.map((l) => l.id);
  const active = useScrollSpy(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, menuOpen ? 350 : 0);
  };

  return (
    <>
      <header className={`header ${scrolled ? "header--scrolled" : ""}`}>
        <div className="logo" onClick={() => scrollTo("section-hero")}>
          <span className="diamond" />
          MJ<span className="dot">.</span>
        </div>
        <nav>
          {NAV_LINKS.map((link) => (
            <button key={link.id} onClick={() => scrollTo(link.id)}
              className={`nav-btn ${active === link.id ? "nav-btn--active" : ""}`}>
              {link.label}
            </button>
          ))}
        </nav>
        <button className="cv-btn" onClick={() => window.open("#", "_blank")}>
          DOWNLOAD CV
        </button>
        <button className={`hamburger ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        {NAV_LINKS.map((link, i) => (
          <button key={link.id} className="mobile-nav-btn f-display"
            style={{
              transitionDelay: menuOpen ? `${i * 45}ms` : "0ms",
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? "translateY(0)" : "translateY(16px)",
              transition: "opacity .35s, transform .35s"
            }}
            onClick={() => scrollTo(link.id)}>
            {link.label}
          </button>
        ))}
        <div className="mobile-menu-footer f-display">MJ. PORTFOLIO 2025</div>
      </div>
    </>
  );
}

/* ─────────── HERO BACKGROUND ─────────── */
function HeroBackground() {
  return (
    <div className="hero-bg">
      {/* Dot grid */}
      <div className="hero-dot-grid" />

      {/* Concentric rings */}
      <div className="hero-ring hero-ring-1" />
      <div className="hero-ring hero-ring-2" />
      <div className="hero-ring hero-ring-3" />
      <div className="hero-ring-spin" />
      <div className="hero-ring-spin-rev" />

      {/* Horizontal / vertical accent lines */}
      <div className="hero-hline hero-hline-1" />
      <div className="hero-hline hero-hline-2" />
      <div className="hero-vline hero-vline-1" />
      <div className="hero-vline hero-vline-2" />

      {/* Scan line */}
      <div className="hero-scan" />

      <span className="hero-side-label hero-side-label-l"></span>
      <span className="hero-side-label hero-side-label-r"></span>
    </div>
  );
}

/* ─────────── ABOUT ─────────── */
function StatItem({ val, suffix, label }) {
  const [ref, visible] = useInView(0.3);
  const num = useCountUp(val, visible);
  return (
    <div ref={ref} className="stat-item">
      <span className="f-display stat-val">
        {num}<span>{suffix}</span>
      </span>
      <div className="stat-divider" />
      <span className="stat-lbl">{label}</span>
    </div>
  );
}

function About() {
  return (
    <section id="section-about" className="sp" style={{ background: "var(--bg-alt)" }}>
      <div className="mw about-grid">
        <Reveal>
          <div className="section-num f-display">01</div>
          <p className="section-label">HELLO</p>
          <h2 className="f-display section-heading">I'M JUNAID</h2>

          <div className="about-tags">
            {["Full-Stack Dev", "Flutter Engineer", "AI Agent Builder", "Pakistan 🇵🇰"].map((t) => (
              <span key={t} className="about-tag">{t}</span>
            ))}
          </div>

          <div className="body-text" style={{ marginBottom: 36, maxWidth: 580 }}>
            <p style={{ marginBottom: 14 }}>
              My journey didn't begin with a desire to write code — it started with a drive to solve problems. Over time, that drive evolved into a genuine love for the craft of engineering solutions that actually make a difference.
            </p>
            <p style={{ marginBottom: 14 }}>
              Today, I'm a Full-Stack Developer and AI Agent Engineer based in Pakistan. If you have an idea, I can bring it to life — whether it lives on a phone, a browser, or runs quietly in the background doing the thinking for you.
            </p>
            <p style={{ fontWeight: 600, color: "var(--white)" }}>
              Three different tools. One goal: make something that genuinely helps people.
            </p>
          </div>

          <div className="stat-list">
            <StatItem val="10" suffix="+" label="Years of Experience" />
            <StatItem val="84" suffix="+" label="Projects Completed" />
            <StatItem val="15" suffix="+" label="Happy Clients" />
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="about-img-wrap">
            <div className="checker about-checker" />
            <img src={IMGS.about} alt="Muhammad Junaid" className="about-img" />
            <div className="about-badge">
              <span className="f-display" style={{ fontSize: 26, fontWeight: 900, lineHeight: 1 }}>15+</span>
              <span style={{ fontSize: 9, color: "var(--muted)", fontWeight: 600, letterSpacing: 1, textAlign: "center", marginTop: 3 }}>HAPPY<br />CLIENTS</span>
              <div className="badge-dot" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── PROJECTS ─────────── */
function ProjectCard({ p, i }) {
  const [ref, visible] = useInView(0.1);
  return (
    <div ref={ref} className={`proj-card ${visible ? "revealed" : ""}`}
      style={{ transitionDelay: `${i * 80}ms` }}>
      <div className="proj-img-wrap">
        <img src={IMGS[p.img]} alt={p.title} className="proj-img" />
        <div className="proj-img-overlay" />
        <div className="proj-hover-overlay">
          <button className="proj-hover-btn proj-hover-btn--primary">Live Demo</button>
          <button className="proj-hover-btn proj-hover-btn--secondary">Source Code</button>
        </div>
        <div className={`proj-status ${p.status === "LIVE" ? "proj-status--live" : "proj-status--beta"}`}>
          <span className="proj-status-dot" />
          {p.status}
        </div>
      </div>
      <div className="proj-content">
        <div className="proj-tag">{p.tag}</div>
        <h3 className="f-display proj-title">{p.title}</h3>
        <p className="proj-desc">{p.desc}</p>
        <div className="proj-techs">
          {p.techs.map((t) => <span key={t} className="proj-tech-badge">{t}</span>)}
        </div>
        <div className="proj-bottom">
          <button className="proj-arrow-btn" aria-label="View project">
            <ArrowIcon color="#000" size={15} />
          </button>
          <span className="proj-view-text f-display">View Project</span>
        </div>
      </div>
    </div>
  );
}

function Projects() {
  return (
    <section id="section-projects" className="sp" style={{ background: "var(--bg-main)" }}>
      <Reveal style={{ textAlign: "center", marginBottom: 12 }}>
        <div className="section-num f-display" style={{ textAlign: "center" }}>02</div>
        <p className="section-label" style={{ justifyContent: "center" }}>SELECTED WORK</p>
        <h2 className="f-display section-heading" style={{ textAlign: "center" }}>Featured Projects</h2>
      </Reveal>
      <div className="mw proj-grid">
        {PROJECTS.map((p, i) => <ProjectCard key={p.id} p={p} i={i} />)}
      </div>
      <div style={{ textAlign: "center", marginTop: 44 }}>
        <Reveal><button className="btn-outline">View All Projects</button></Reveal>
      </div>
    </section>
  );
}

/* ─────────── EXPERTISE ─────────── */
function Expertise() {
  const [active, setActive] = useState(0);
  return (
    <section id="section-expertise" className="sp" style={{ background: "var(--bg-alt)" }}>
      <Reveal style={{ textAlign: "center", marginBottom: 12 }}>
        <div className="section-num f-display" style={{ textAlign: "center" }}>03</div>
        <p className="section-label" style={{ justifyContent: "center" }}>WHAT I DO</p>
        <h2 className="f-display section-heading" style={{ textAlign: "center" }}>My Expertise</h2>
      </Reveal>
      <div className="mw expertise-grid">
        <Reveal>
          <div className="expertise-img-wrap">
            <img src={IMGS.proj1} alt="Expertise" className="expertise-img" />
            <div className="expertise-badge">
              <div>
                <div className="f-display" style={{ fontSize: 13, fontWeight: 700 }}>Full-Stack Engineering</div>
                <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>Over 84+ Projects</div>
              </div>
              <div className="expertise-badge-arrow">
                <ArrowIcon color="#000" size={14} />
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div>
            {EXPERTISE.map((exp, i) => {
              const on = active === i;
              return (
                <div key={exp.num} className={`exp-item ${on ? "exp-item--active" : ""}`}
                  onClick={() => setActive(i)}>
                  <span className="f-display exp-num" style={{ color: on ? "var(--orange)" : "var(--muted-2)" }}>
                    {exp.num}.
                  </span>
                  <div style={{ flex: 1 }}>
                    <h3 className="f-display exp-title">{exp.title}</h3>
                    <div className="exp-desc" style={{ maxHeight: on ? 80 : 0, opacity: on ? 1 : 0 }}>
                      {exp.desc}
                    </div>
                  </div>
                  <div className={`exp-toggle ${on ? "exp-toggle--active" : ""}`}>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
                      stroke={on ? "#000" : "var(--muted)"} strokeWidth="3"
                      style={{ transform: on ? "rotate(0)" : "rotate(45deg)", transition: "transform .25s" }}>
                      <path d="M5 12h14" />
                      {!on && <path d="M12 5v14" />}
                    </svg>
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 36 }}>
              <button className="btn-outline" style={{ fontSize: 13 }}>Full Portfolio</button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── MARQUEE ─────────── */
function Marquee() {
  const render = (words, cls) => (
    <div className={`marquee-track ${cls}`}>
      {[...words, ...words, ...words].map((w, i) => (
        <span key={i} className={`f-display marquee-word ${w === "—" ? "marquee-sep" : ""}`}>
          {w}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-section">
      <div className="marquee-row">{render(MARQUEE_ROW1, "")}</div>
      <div className="marquee-row">{render(MARQUEE_ROW2, "marquee-track-rev")}</div>
    </div>
  );
}

/* ─────────── TECH STACK ─────────── */
function TechStack() {
  return (
    <section id="section-techstack" className="sp" style={{ background: "var(--bg-alt)" }}>
      <Reveal style={{ textAlign: "center", marginBottom: 12 }}>
        <div className="section-num f-display" style={{ textAlign: "center" }}>04</div>
        <p className="section-label" style={{ justifyContent: "center" }}>TOOLS OF THE TRADE</p>
        <h2 className="f-display" style={{ fontSize: "clamp(24px,3vw,38px)", fontWeight: 900, textAlign: "center" }}>
          Tech Stack
        </h2>
      </Reveal>
      <div className="mw">
        <div className="tech-grid">
          {TECH_STACK.map((tech, i) => (
            <Reveal key={tech.name} delay={i * 55}>
              <div className="tech-card" style={{ "--tech-color": tech.color }}>
                <div className="tech-icon">{tech.icon}</div>
                <span className="f-display tech-name" style={{ color: tech.color }}>
                  {tech.name}
                </span>
                <div className="tech-glow" style={{ background: tech.color }} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── TESTIMONIALS ─────────── */
function Testimonial() {
  const [current, setCurrent] = useState(0);
  const total = TESTIMONIALS.length;
  const goNext = () => setCurrent((p) => (p + 1) % total);
  const goPrev = () => setCurrent((p) => (p - 1 + total) % total);
  const t = TESTIMONIALS[current];

  return (
    <section id="section-testimonials" className="sp" style={{ background: "var(--bg-alt)", paddingTop: 0 }}>
      <Reveal style={{ textAlign: "center", marginBottom: 20 }}>
        <div className="section-num f-display" style={{ textAlign: "center" }}>05</div>
        <p className="section-label" style={{ justifyContent: "center" }}>WHAT CLIENTS SAY</p>
        <h2 className="f-display" style={{ fontSize: "clamp(24px,3vw,36px)", fontWeight: 900, textAlign: "center" }}>
          Testimonials
        </h2>
      </Reveal>
      <div className="testimonial-wrapper">
        <button className="testimonial-nav" onClick={goPrev} aria-label="Previous">
          <ChevronLeft size={20} color="var(--white)" />
        </button>
        <div className="testimonial-card" key={current}>
          <div className="testimonial-card-accent" />
          <div className="testimonial-stars">{"★".repeat(t.rating)}</div>
          <p className="f-display testimonial-quote">"{t.quote}"</p>
          <div className="testimonial-author">
            <img src={IMGS[t.avatar]} alt={t.name} className="testimonial-avatar" />
            <div>
              <div className="f-display" style={{ fontSize: 14, fontWeight: 700 }}>{t.name}</div>
              <div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>{t.role}</div>
            </div>
          </div>
          <div className="testimonial-counter">
            {TESTIMONIALS.map((_, i) => (
              <span key={i}
                className={`testimonial-dot ${i === current ? "testimonial-dot--active" : ""}`}
                onClick={() => setCurrent(i)} />
            ))}
          </div>
        </div>
        <button className="testimonial-nav" onClick={goNext} aria-label="Next">
          <ChevronRight size={20} color="var(--white)" />
        </button>
      </div>
    </section>
  );
}

/* ─────────── CONTACT ─────────── */
function BookCall() {
  return (
    <section id="section-contact" className="sp" style={{ background: "var(--bg-main)" }}>
      <Reveal style={{ textAlign: "center", marginBottom: 30 }}>
        <div className="section-num f-display" style={{ textAlign: "center" }}>06</div>
        <p className="section-label" style={{ justifyContent: "center" }}>GET IN TOUCH</p>
        <h2 className="f-display section-heading" style={{ textAlign: "center" }}>Book A Call</h2>
      </Reveal>
      <div className="mw contact-grid">
        <Reveal>
          <div className="contact-img-wrap">
            <img src={IMGS.contact} alt="Contact" className="contact-img" />
            <div className="contact-orange-block" />
            <div className="checker contact-checker" />
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div style={{ padding: "0 8px" }}>
            <div className="contact-info-list">
              {[
                { icon: "✉", label: "EMAIL", val: "hello@mjunaid.dev" },
                { icon: "📞", label: "PHONE", val: "+92 300 0000000" },
                { icon: "📍", label: "LOCATION", val: "Pakistan (Remote Worldwide)" },
              ].map((item) => (
                <div key={item.label} className="contact-info-item">
                  <div className="contact-info-icon">
                    <span style={{ fontSize: 14 }}>{item.icon}</span>
                  </div>
                  <div>
                    <div style={{ fontSize: 9, color: "var(--muted)", fontWeight: 700, letterSpacing: 1.5, marginBottom: 2 }}>{item.label}</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{item.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
              {[
                { label: "Name", type: "text", placeholder: "Your full name" },
                { label: "Email", type: "email", placeholder: "you@example.com" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="f-label">{f.label.toUpperCase()}</label>
                  <input type={f.type} className="f-input" placeholder={f.placeholder} />
                </div>
              ))}
              <div>
                <label className="f-label">PROJECT TYPE</label>
                <select className="f-input">
                  <option value="">Select option</option>
                  <option>Web App</option>
                  <option>Mobile App</option>
                  <option>AI Agent</option>
                  <option>Backend / API</option>
                </select>
              </div>
              <div>
                <label className="f-label">MESSAGE</label>
                <input type="text" className="f-input" placeholder="Tell me about your project…" />
              </div>
              <button className="btn-orange" style={{ alignSelf: "flex-start", marginTop: 8 }}>
                Send Message <ArrowIcon color="#000" size={14} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─────────── FOOTER ─────────── */
function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer className="footer">
      <div className="mw footer-top">
        <div>
          <p style={{ fontSize: 12, color: "var(--muted)", marginBottom: 14, letterSpacing: 1 }}>
            HAVE AN IDEA? LET'S BUILD IT.
          </p>
          <h2 className="f-display footer-cta" onClick={() => scrollTo("section-contact")}>
            Let's Chat
            <span className="footer-cta-icon"><DiagArrow size={20} /></span>
          </h2>
        </div>
        <div className="footer-links-grid">
          {[
            {
              heading: "Navigate",
              items: NAV_LINKS.map((l) => ({
                label: l.label.charAt(0) + l.label.slice(1).toLowerCase(),
                action: () => scrollTo(l.id),
              })),
            },
            {
              heading: "Contact",
              items: [
                { label: "hello@mjunaid.dev", action: () => window.open("mailto:hello@mjunaid.dev") },
                { label: "+92 300 0000000", action: null },
              ],
            },
            {
              heading: "Socials",
              items: [
                { label: "LinkedIn", action: () => window.open("#") },
                { label: "GitHub", action: () => window.open("#") },
                { label: "Twitter", action: () => window.open("#") },
                { label: "Dribbble", action: () => window.open("#") },
              ],
            },
          ].map((col) => (
            <div key={col.heading} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <span className="footer-link-heading f-display">{col.heading}</span>
              {col.items.map((item) => (
                <span key={item.label} className="footer-link"
                  onClick={item.action || undefined}
                  style={{ cursor: item.action ? "pointer" : "default" }}>
                  {item.label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mw footer-bottom">
        <span style={{ fontSize: 12, color: "var(--muted)" }}>
          © {new Date().getFullYear()} Muhammad Junaid. All Rights Reserved.
        </span>
        <div style={{ display: "flex", gap: 10 }}>
          {[
            { label: "in", bg: "var(--orange)", color: "#000", href: "#" },
            { label: "X", bg: "var(--card-bg)", color: "var(--white)", href: "#" },
          ].map((s) => (
            <div key={s.label} className="social-circle"
              style={{ background: s.bg }}
              onClick={() => window.open(s.href)}>
              <span className="f-display" style={{ fontSize: 11, fontWeight: 800, color: s.color }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─────────── ROOT ─────────── */
export default function App() {
  return (
    <main className="page">
      <Header />

      {/* ── HERO ── */}
      <section id="section-hero" className="hero">
        <HeroBackground />

        {/* Decorative elements that can be in front or behind */}
        <div className="hero-diamond-main" />
        <div className="hero-float hero-float-1" />
        <div className="hero-float hero-float-2" />
        <div className="hero-float hero-float-3" />
        <div className="hero-float hero-float-4" />
        <div className="hero-float hero-float-5" />

        {/* Line 1: z-index 2 — behind person image */}
        <span className="hero-line1">I'M A FULL-STACK</span>

        {/* Person image: z-index 3 — between the two text lines */}
        <img
          src="/person_nobg.png"
          alt="Muhammad Junaid"
          className="hero-img"
          style={{ filter: "none" }}
        />

        {/* Line 2: z-index 4 — in front of person image */}
        <h1 className="hero-line2">
          DIGITAL B<span className="ilde-wrap">UILD<span className="ilde-outline">UILD</span></span>ER
        </h1>
      </section>

      <About />
      <Projects />
      <Expertise />
      <Marquee />
      <TechStack />
      <Testimonial />
      <BookCall />
      <Footer />
      <Agentation />
    </main>
  );
}