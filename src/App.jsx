import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  BrainCircuit,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  Mail,
  Menu,
  Phone,
  Quote,
  Send,
  ServerCog,
  ShieldCheck,
  Smartphone,
  Star,
  UserPlus,
  X,
  MapPin,
  ArrowUp,
} from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const NAV_LINKS = [
  { label: "Home", id: "section-hero" },
  { label: "About", id: "section-about" },
  { label: "Projects", id: "section-projects" },
  { label: "Expertise", id: "section-expertise" },
  { label: "Tech Stack", id: "section-techstack" },
  { label: "Testimonials", id: "section-testimonials" },
  { label: "Contact", id: "section-contact" },
];

const PROJECTS = [
  {
    id: 1,
    slug: "truthlens-media-verification",
    category: "AI Forensics",
    title: "TruthLens",
    description: "Forensic-grade platform for detecting deepfakes and AI-generated audio, image, and video media.",
    image: "/deepfake-thumbnail.png",
    imageFit: "contain",
    galleryLayout: "portrait",
    client: "Media verification users",
    duration: "Production build",
    role: "Full-Stack AI Engineer",
    stack: ["Next.js 16", "React 19", "TypeScript", "Gemini AI", "Hugging Face", "Tailwind CSS"],
    challenge:
      "Most deepfake detection tools only return a confidence score, which is not enough for users who need to understand why a file is suspicious. Audio, image, and video manipulation each leave different traces, so a reliable verification product needs multiple models, observable artifacts, and a clear report.",
    solution:
      "I built TruthLens as a forensic media verification platform that accepts audio, images, and videos, runs them through a specialized multi-model analysis pipeline, and produces a plain-language verdict with risk level, evidence, heatmap zones, and a shareable certificate.",
    features: [
      "Audio deepfake and voice-cloning analysis",
      "Image artifact, GAN, and diffusion detection",
      "Video lip-sync and frame-continuity checks",
      "Gemini-powered synthesis into plain-language reports",
      "Downloadable forensic-style PDF certificates",
      "Local browser history for privacy-first analysis",
    ],
    outcomes: [
      "Combined 9+ specialized AI models into one verification workflow",
      "Moved beyond confidence scores into evidence-backed reporting",
      "Created an accessible forensic workspace for non-technical users",
    ],
    articleIntro:
      "TruthLens is a high-performance media verification platform designed to combat deepfakes and AI-generated media. Instead of giving users a vague confidence score, it produces a structured verdict backed by model outputs, visible artifacts, and a report that non-technical users can understand.",
    articleSections: [
      {
        heading: "What it verifies",
        body:
          "Users can upload audio, image, or video files for forensic analysis. TruthLens runs each file through a pipeline of specialized machine learning models to detect manipulation, analyze emotional tone, identify fraud context, and cross-check whether the media content matches its surrounding signals.",
      },
      {
        heading: "Audio forensics",
        body:
          "The audio pipeline uses models such as Wav2Vec2 and HuBERT-style detectors for deepfake and synthetic voice analysis. Whisper transcribes speech, then BART-MNLI classifies the transcript for fraud scenarios such as phone scams or identity impersonation. Emotion models add another signal for suspicious tone or cadence drift.",
      },
      {
        heading: "Image and video analysis",
        body:
          "For images, TruthLens checks face textures, lighting inconsistencies, blending boundaries, GAN artifacts, and diffusion-generated visual patterns. For video, the system looks for lip-sync drift, audio-visual mismatch, unnatural frame continuity, flickering, and facial artifacts across frames.",
      },
      {
        heading: "Synthesis and reporting",
        body:
          "Google Gemini synthesizes raw model outputs into a clear final verdict with risk level, plain-language explanation, and supporting evidence. The app can generate forensic-style PDF certificates and highlight suspected manipulation zones, such as around the mouth, eyes, or face boundary.",
      },
      {
        heading: "Architecture",
        body:
          "TruthLens is built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Recharts, and Lucide React. The core analysis engine lives in the API route, where Hugging Face models, Gemini analysis, Whisper transcription, BART classification, and sharp-based image normalization work together in a waterfall and parallel pipeline.",
      },
    ],
    featureGroups: [
      {
        title: "Audio",
        items: ["Deepfake detection", "Voice cloning analysis", "Whisper transcription", "Fraud context classification"],
      },
      {
        title: "Visual",
        items: ["Image artifact analysis", "GAN and diffusion checks", "Famous figure detection", "Video A/V mismatch"],
      },
      {
        title: "Reporting",
        items: ["Plain-language verdict", "PDF certificates", "Risk scoring", "Local browser history"],
      },
    ],
    gallery: [
      "/deepfake-1.jpeg",
      "/deepfake-2.jpeg",
      "/deepfake-3.jpeg",
      "/deepfake-4.jpeg",
      "/deepfake-5.jpeg",
      "/deepfake-6.jpeg",
      "/deepfake-7.jpeg",
      "/deepfake-8.jpeg",
    ],
  },
  {
    id: 2,
    slug: "campus-mate-comsats-wah",
    category: "Mobile App",
    title: "Campus Mate - COMSATS Wah Student App",
    description: "All-in-one student app for COMSATS Wah, built with Flutter and Dart.",
    image: "/campus-mate-thumbnail.png",
    imageFit: "contain",
    galleryLayout: "portrait",
    client: "COMSATS Wah students",
    duration: "Independent student product",
    role: "Flutter App Developer",
    stack: ["Flutter", "Dart", "Student Portal Integration", "Biometric Auth", "Push Notifications"],
    downloadUrl: "https://play.google.com/store/apps/details?id=com.campusmate.campus_mate",
    challenge:
      "Students at COMSATS Wah were solving everyday campus problems through scattered WhatsApp groups, repeated DMs, manual spreadsheets, and word-of-mouth updates. Checking marks, tracking attendance, finding past papers, confirming bus schedules, or reporting lost items all required separate effort.",
    solution:
      "I built Campus Mate as a single mobile app for the common student workflow: connect to the student portal, keep track of classes, calculate GPA, find academic resources, check transport information, report lost items, receive announcements, and quickly look up faculty details.",
    features: [
      "Student portal connection for marks and attendance",
      "Timetable reminders 15 minutes before lectures",
      "Instant GPA and CGPA calculator",
      "Past papers and study material organized by subject",
      "Bus routes, schedules, lost and found, announcements, scholarship updates, faculty directory, and biometric login",
    ],
    outcomes: [
      "Launched publicly on Google Play for COMSATS Wah students",
      "Reduced dependence on multiple student groups for routine academic information",
      "Created a practical feedback loop with real users on campus",
    ],
    articleIntro:
      "Campus Mate started from a very ordinary student problem: there was no single reliable place for the things students at COMSATS Wah need every week. I was tired of texting five people for a past paper, posting in different groups about lost items, and rushing to class because there was no simple reminder system tied to my timetable.",
    articleSections: [
      {
        heading: "Why I built it",
        body:
          "The product is designed around the daily rhythm of a campus student rather than around a single feature. Marks and attendance live in one place, class timing needs another place, study material is usually passed around informally, and urgent updates are easy to miss. Campus Mate pulls those needs into one mobile experience so students can check what matters without jumping across conversations, spreadsheets, and notice channels.",
      },
      {
        heading: "What the app covers",
        body:
          "The app connects with the student portal so users can check marks and attendance, then adds practical campus utilities around that core: timetable reminders 15 minutes before lectures, an instant GPA and CGPA calculator, subject-wise past papers and study materials, bus routes and schedules, lost and found with real-time notifications, announcements, scholarship updates, a faculty directory, and biometric login for quick secure access.",
      },
      {
        heading: "Engineering approach",
        body:
          "I built Campus Mate with Flutter and Dart to keep the mobile experience smooth, consistent, and maintainable. The app needed to feel fast enough for repeated daily use, so the interface is organized around clear entry points, predictable navigation, and short task flows. The goal was not to build a flashy student app; it was to build something students could open between classes and immediately get the information they came for.",
      },
      {
        heading: "Launch and feedback",
        body:
          "Campus Mate is live on the Google Play Store. The current release is meant to be used by real students for a week and then improved from direct feedback: what broke, what is missing, and what actually helped. That feedback loop matters because campus software only becomes useful when it matches the small details of how students really move through their day.",
      },
    ],
    featureGroups: [
      {
        title: "Academic",
        items: ["Marks and attendance", "GPA and CGPA calculator", "Past papers", "Study materials"],
      },
      {
        title: "Campus Life",
        items: ["Lecture reminders", "Bus routes and schedules", "Lost and found notifications", "Announcements and scholarships"],
      },
      {
        title: "Access",
        items: ["Faculty directory", "Departments and office details", "Biometric login", "Google Play release"],
      },
    ],
    gallery: [
      "/Campus-Mate-1.jpeg",
      "/Campus-Mate-2.jpeg",
      "/Campus-Mate-3.jpeg",
      "/Campus-Mate-4.jpeg",
      "/Campus-Mate-5.jpeg",
      "/Campus-Mate-6.jpeg",
    ],
  },
  {
    id: 3,
    slug: "slidescript-ai",
    category: "AI Mobile App",
    title: "SlideScript AI",
    description: "Flutter app that turns PowerPoint decks into audience-aware presentation scripts with Gemini AI.",
    image: "/Slidescript-thumbnail.png",
    imageFit: "contain",
    galleryLayout: "portrait",
    client: "Presentation creators",
    duration: "Production build",
    role: "Flutter & AI Engineer",
    stack: ["Flutter", "Dart", "Google Gemini AI", "Riverpod", "Clean Architecture"],
    challenge:
      "Professionals, educators, and students often spend hours polishing slides but still struggle with what to say during delivery. Writing a script manually is slow, and improvising usually causes missed points, inconsistent tone, and weak audience engagement.",
    solution:
      "I built SlideScript AI as a cross-platform Flutter app that parses PowerPoint files, analyzes slide content, lets users choose audience and duration, then generates structured presentation scripts powered by Google Gemini AI.",
    features: [
      "PowerPoint text, structure, and speaker-note extraction",
      "Audience-aware script generation with adjustable duration",
      "Gemini AI script engine with Hugging Face analysis support",
      "Rehearsal mode with recording and speech-to-text feedback",
      "PDF, text, and JSON export",
      "Round-robin API key rotation and offline fallback script generation",
    ],
    outcomes: [
      "Built one Flutter codebase for Android, iOS, Web, and Desktop",
      "Created a resilient multi-service AI architecture with fallback logic",
      "Kept the app production-focused with local persistence, secure storage, and clean separation of concerns",
    ],
    articleIntro:
      "SlideScript AI is a professional-grade Flutter application that turns static PowerPoint presentations into clear, audience-aware scripts. It is built for business professionals, educators, and students who need structured words to deliver their decks with confidence.",
    articleSections: [
      {
        heading: "What it solves",
        body:
          "Most people invest heavily in slide design but still struggle with delivery. They either improvise, which can miss important points, or write scripts manually, which takes time and is hard to tailor for a specific audience or time limit. SlideScript AI closes that gap: upload a .pptx file, choose the audience and duration, and get a structured script in seconds.",
      },
      {
        heading: "AI and document processing",
        body:
          "The app is more than a thin AI wrapper. It parses PowerPoint archives, extracts slide text, speaker notes, and structural context, then combines that with Google Gemini AI for script generation. Hugging Face models support sentiment analysis, classification, and language detection, while OCR.space and Google Cloud Vision are supported for image-heavy slides.",
      },
      {
        heading: "Flutter architecture",
        body:
          "The project follows Clean Architecture with separate presentation, data, core, and provider layers. Riverpod with code generation powers state management and dependency injection. Freezed and JsonSerializable keep data models immutable and robust, while SQLite, Shared Preferences, and Flutter Secure Storage handle local persistence and credential safety.",
      },
      {
        heading: "Rehearsal and export workflow",
        body:
          "Generated scripts can be exported as PDF, plain text, or JSON for use in teleprompters, notes apps, and presentation workflows. Rehearsal mode lets users practice with real-time voice recording, local playback, and speech-to-text transcription so they can compare what they actually said against the intended script.",
      },
      {
        heading: "Engineering challenges",
        body:
          "The hardest parts were handling malformed PowerPoint files, image-only slides, API rate limits, and offline resilience. I built a round-robin API key rotation system to distribute requests across multiple credentials, added graceful fallback logic, and optimized assets and dependencies to keep the app lightweight.",
      },
    ],
    featureGroups: [
      {
        title: "Generation",
        items: ["PPT/PPTX parsing", "Audience selection", "Duration control", "Multi-language support"],
      },
      {
        title: "AI Analysis",
        items: ["Gemini script generation", "Sentiment detection", "Language detection", "OCR support"],
      },
      {
        title: "Product",
        items: ["Rehearsal mode", "PDF/Text/JSON export", "SQLite history", "Secure API key handling"],
      },
    ],
    gallery: [
      "/Slidescript-1.jpeg",
      "/Slidescript-2.jpeg",
      "/Slidescript-3.jpeg",
      "/Slidescript-4.jpeg",
      "/Slidescript-5.jpeg",
    ],
  },
  {
    id: 4,
    slug: "restaurant-whatsapp-ai-agent",
    category: "AI Automation",
    title: "WhatsApp AI Agent for Restaurants",
    description: "AI ordering agent for restaurants that handles WhatsApp orders, reservations, updates, and live operations.",
    image: "/agent-thumbnail.png",
    imageFit: "contain",
    galleryLayout: "landscape",
    client: "Restaurant operators",
    duration: "Product build",
    role: "AI Agent Engineer",
    stack: ["Python", "FastAPI", "LLM Agents", "WhatsApp API", "Realtime Dashboard"],
    challenge:
      "Restaurants lose orders during rush hour because WhatsApp messages pile up while staff are handling dine-in customers, kitchen coordination, payments, and delivery updates. Customers wait too long for replies, staff miss upsell opportunities, and managers have limited real-time visibility into orders across branches.",
    solution:
      "I built a WhatsApp AI Agent that can take orders, search the menu intelligently, suggest add-ons, collect delivery or reservation details, update customers automatically, and hand off to a human whenever staff need to take over.",
    features: [
      "Takes orders in English and Roman Urdu",
      "Suggests drinks, sides, and desserts during checkout",
      "Understands messy menu searches and misspelled item names",
      "Collects delivery addresses and dine-in reservation details",
      "Sends live WhatsApp status updates for preparation, delivery, and pickup",
      "Includes dashboard, multi-branch management, human takeover, kitchen pause, saved customer details, and daily revenue reports",
    ],
    outcomes: [
      "Reduced missed WhatsApp messages during rush hours",
      "Improved response speed for order and reservation flows",
      "Gave managers live visibility into revenue, active orders, and customer chats",
    ],
    articleIntro:
      "This project is built around a simple restaurant problem: WhatsApp is where many customers want to order, but it is also where messages get missed fastest during peak hours. The AI Agent keeps that channel active even when staff are busy serving dine-in customers.",
    articleSections: [
      {
        heading: "Why restaurants need it",
        body:
          "A restaurant can have good food and still lose orders because replies are slow. During lunch, dinner, or weekend rush hours, staff are managing tables, phone calls, kitchen instructions, delivery riders, and payments. WhatsApp customers often wait, repeat themselves, or leave. The agent is designed to protect that revenue channel by replying instantly and moving the customer through a complete ordering or reservation flow.",
      },
      {
        heading: "How the agent works",
        body:
          "Customers can order in English or Roman Urdu, including casual phrases like 'kuch spicy' or misspelled item names. The agent searches the menu intelligently, confirms items, suggests relevant add-ons, collects delivery addresses or reservation timing, and keeps the customer updated as the order moves through preparation, delivery, pickup, or dine-in handling.",
      },
      {
        heading: "Operations dashboard",
        body:
          "The restaurant team gets a live dashboard for today's revenue, active orders, and customer chats. For multi-branch restaurants, each location can have its own menu and pricing while still being managed from one screen. Staff can take over any conversation manually with one tap, and the kitchen can pause new orders when capacity is full.",
      },
      {
        heading: "Repeat orders and reporting",
        body:
          "The system saves customer names and addresses automatically so repeat orders are faster. It also produces daily revenue and order-volume reports, helping restaurant owners understand their busiest hours, best-selling items, and branch performance without manually collecting data from chats.",
      },
    ],
    featureGroups: [
      {
        title: "Customer Chat",
        items: ["English and Roman Urdu ordering", "Smart menu search", "Automatic upsells", "Order status updates"],
      },
      {
        title: "Restaurant Ops",
        items: ["Live dashboard", "Active order tracking", "One-tap human takeover", "Kitchen pause button"],
      },
      {
        title: "Growth",
        items: ["Saved customer details", "Multi-branch menus", "Daily revenue reports", "Top item and peak-hour insights"],
      },
    ],
    gallery: [
      "/agent-1.png",
      "/agent-2.png",
      "/agent-3.png",
      "/agent-4.png",
    ],
  },
];
const PROJECTS_STORAGE_KEY = "mj_portfolio_projects_v6";
const PROJECTS_MANAGER_UNLOCK_KEY = "mj_portfolio_manager_unlocked_v1";
const PROJECTS_MANAGER_PASSCODE = import.meta.env.VITE_MANAGER_PASSCODE || "";
const AUTH_USERS_STORAGE_KEY = "mj_auth_lab_users_v1";
const AUTH_SESSION_STORAGE_KEY = "mj_auth_lab_session_v1";

const SEEDED_AUTH_USERS = [
  {
    id: "seed-1",
    username: "junaid",
    email: "junaid@example.com",
    salt: "salt_junaid_2026",
    passwordHash: "e783cd145a8b8c27e7354f3ef280f7f45f0cc5561829f9b153cd77c5ce983939",
    createdAt: "2026-05-20T00:00:00.000Z",
  },
  {
    id: "seed-2",
    username: "sara",
    email: "sara@example.com",
    salt: "salt_sara_2026",
    passwordHash: "382808ab5f0ca285af35e5085ea9e1c9c986939780d0e18d4178ec71c592bc40",
    createdAt: "2026-05-20T00:00:00.000Z",
  },
  {
    id: "seed-3",
    username: "ali",
    email: "ali@example.com",
    salt: "salt_ali_2026",
    passwordHash: "d70fc686c297b6b9deeb59506e17cd3152bb6e6b14adf043b5c22fc300dae897",
    createdAt: "2026-05-20T00:00:00.000Z",
  },
  {
    id: "seed-4",
    username: "maria",
    email: "maria@example.com",
    salt: "salt_maria_2026",
    passwordHash: "c5b9bdf4d172ffa387ae1745bde9fd8725e6c256b5f57820b4498f378295e890",
    createdAt: "2026-05-20T00:00:00.000Z",
  },
  {
    id: "seed-5",
    username: "zain",
    email: "zain@example.com",
    salt: "salt_zain_2026",
    passwordHash: "eca752b415cc90e0d554726d2e0d6b2a05c05cb5ea3ebca8f0ef20587a690ec8",
    createdAt: "2026-05-20T00:00:00.000Z",
  },
];

const EXPERTISE = [
  {
    title: "Full-Stack Development",
    description: "Modern web apps with robust frontend, API, and data layers.",
    icon: Code2,
  },
  {
    title: "AI Agent Engineering",
    description: "Intelligent agents and automation systems that work for you.",
    icon: BrainCircuit,
  },
  {
    title: "Mobile App Development",
    description: "Cross-platform mobile apps with polished, reliable experiences.",
    icon: Smartphone,
  },
  {
    title: "Backend Architecture",
    description: "Secure, scalable APIs, databases, and cloud-ready systems.",
    icon: ServerCog,
  },
];

const TECH_STACK = [
  {
    name: "React",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    badgeClass: "bg-cyan-500/10 border-cyan-400/30",
  },
  {
    name: "Next.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    badgeClass: "bg-zinc-200/10 border-zinc-300/25",
  },
  {
    name: "Python",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    badgeClass: "bg-yellow-400/10 border-yellow-300/30",
  },
  {
    name: "TypeScript",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg",
    badgeClass: "bg-blue-500/10 border-blue-400/30",
  },
  {
    name: "Flutter",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg",
    badgeClass: "bg-sky-500/10 border-sky-400/30",
  },
  {
    name: "Dart",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg",
    badgeClass: "bg-teal-400/10 border-teal-300/30",
  },
  {
    name: "Supabase",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg",
    badgeClass: "bg-emerald-500/10 border-emerald-400/30",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Working with Junaid was a game-changer. He delivered a high-quality product on time and beyond expectations.",
    name: "Sarah Ahmed",
    role: "CEO, InnovateLab",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
  },
  {
    quote:
      "Muhammad combines strong engineering judgment with clean design taste. The final product felt premium and reliable.",
    name: "James Chen",
    role: "CTO, FinVault",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80",
  },
  {
    quote:
      "His AI workflow system removed hours of manual work from our team and gave us a product we could scale.",
    name: "David Okonkwo",
    role: "Founder, DataPulse AI",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function loadManagedProjects() {
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) return PROJECTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return PROJECTS;
    return parsed;
  } catch {
    return PROJECTS;
  }
}

function saveManagedProjects(projects) {
  window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
}

function loadAuthUsers() {
  try {
    const raw = window.localStorage.getItem(AUTH_USERS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(AUTH_USERS_STORAGE_KEY, JSON.stringify(SEEDED_AUTH_USERS));
      return SEEDED_AUTH_USERS;
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return SEEDED_AUTH_USERS;
    return parsed;
  } catch {
    return SEEDED_AUTH_USERS;
  }
}

function saveAuthUsers(users) {
  window.localStorage.setItem(AUTH_USERS_STORAGE_KEY, JSON.stringify(users));
}

function createSalt() {
  const bytes = new Uint8Array(16);
  window.crypto.getRandomValues(bytes);
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  const encoded = new TextEncoder().encode(`${password}${salt}`);
  const digest = await window.crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && window.scrollY >= section.offsetTop - 140) {
          current = id;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids]);

  return active;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useScrollSpy(NAV_LINKS.map((link) => link.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleNav = (id) => {
    setOpen(false);
    setTimeout(() => scrollToSection(id), open ? 180 : 0);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition ${scrolled
        ? "border-b border-white/10 bg-mainBg/90 shadow-soft backdrop-blur-xl"
        : "bg-transparent"
        }`}
    >
      <div className="hero-nav-shell flex h-[72px] items-center justify-between py-0 lg:h-[84px]">
        <button
          type="button"
          onClick={() => handleNav("section-hero")}
          className="text-[2.65rem] font-black leading-none tracking-[-0.06em] text-textMain lg:text-[2rem]"
          aria-label="Go to home"
        >
          MJ<span className="text-gold">.</span>
        </button>

        <nav className="hidden items-center gap-10 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`relative py-2 text-[18px] font-medium transition lg:text-[16px] ${active === link.id ? "text-textMain" : "text-textMuted hover:text-textMain"
                }`}
            >
              {link.label}
              {active === link.id && (
                <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-gold" />
              )}
            </button>
          ))}
        </nav>

        <div className="hidden lg:block">
          <button
            type="button"
            onClick={() => handleNav("section-contact")}
            className="gold-button inline-flex h-[46px] items-center gap-4 rounded-lg px-6 text-sm font-semibold shadow-[0_18px_34px_rgba(245,166,35,0.28)]"
          >
            Let's Talk
            <ArrowRight size={18} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-[46px] w-[46px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.015] text-textMain shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)] lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-x-0 top-[92px] z-40 border-t border-white/10 bg-mainBg/98 px-5 py-8 shadow-soft backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-sm flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNav(link.id)}
                className="rounded-md px-4 py-3 text-left text-lg font-bold text-textMain transition hover:bg-white/[0.04] hover:text-gold"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => handleNav("section-contact")}
              className="gold-button mt-4 inline-flex items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-bold"
            >
              Let's Talk
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="section-hero" className="hero-stage relative isolate overflow-hidden bg-mainBg text-textMain">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-layout">
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="hero-copy">
          <motion.h1 variants={fadeUp} className="hero-title">
            I'M A<br />
            DIGITAL<br />
            <span className="text-gold">BUILDER</span>
          </motion.h1>
          <motion.p variants={fadeUp} className="hero-subtitle">
            I help businesses to ship mobile apps, web products, and custom AI agents, turning your ideas into real, working products.
          </motion.p>
          <motion.div variants={fadeUp} className="hero-actions">
            <button type="button" onClick={() => scrollToSection("section-projects")} className="gold-button flex items-center gap-2 px-6 py-3 text-sm rounded-lg font-semibold shadow-goldSoft">
              View My Work
              <ArrowRight size={18} />
            </button>
            <a href="/Resume.pdf" download="Muhammad-Junaid-Resume.pdf" className="dark-button flex items-center gap-2 px-6 py-3 text-sm rounded-lg font-semibold">
              Download CV
              <Download size={16} />
            </a>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 36 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="hero-portrait">
          <div className="hero-aura" aria-hidden="true" />
          <div className="hero-frame hero-frame-back" aria-hidden="true" />
          <div className="hero-frame hero-frame-main" aria-hidden="true" />
          <img src="/person_nobg.png" alt="Muhammad Junaid" className="hero-person" />
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({ title, align = "left" }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={align === "center" ? "mb-6 text-center" : "mb-6"}
    >
      <h2 className="section-title">{title}</h2>
    </motion.div>
  );
}

function About() {
  return (
    <section id="section-about" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="soft-card overflow-hidden rounded-lg p-4 sm:p-6 md:p-7"
        >
          <div className="md:py-2">
            <h2 className="section-title mb-4">About</h2>
            <h3 className="text-[1.6rem] font-black uppercase leading-none tracking-[-0.05em] text-gold sm:text-[2rem]">I'm Junaid</h3>
            <p className="body-text mt-4 text-[13px] leading-relaxed sm:text-[0.98rem] sm:leading-[1.85]">
              My journey didn't begin with a desire to write code — it started with a drive to solve problems. Over time, that drive evolved into a genuine love for the craft of engineering solutions that actually make a difference.
            </p>
            <p className="body-text mt-3 text-[13px] leading-relaxed sm:mt-4 sm:text-[0.98rem] sm:leading-[1.85]">
              Today, I'm an engineer based in Pakistan. If you have an idea, I can bring it to life — whether it lives on a phone, a browser, or runs quietly in the background doing the thinking for you.
            </p>
            <p className="mt-3 text-[13px] font-bold leading-relaxed text-textMain sm:mt-4 sm:text-[1.02rem]">
              Three different tools. One goal: make something that genuinely helps people.
            </p>
            <img src="/sign.png" alt="Junaid signature" className="mt-3 h-28 w-auto object-contain sm:mt-4 sm:h-20" />
            <button
              type="button"
              onClick={() => scrollToSection("section-contact")}
              className="dark-button mt-4 inline-flex items-center gap-3 rounded-md px-4 py-2.5 text-xs font-bold sm:mt-5 sm:px-5 sm:py-3 sm:text-sm"
            >
              More About Me
              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const imageFitClass = project.imageFit === "contain" ? "object-contain" : "object-cover";

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group asymmetric-card overflow-hidden"
    >
      <Link
        to={`/projects/${project.slug}`}
        className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-mainBg"
        aria-label={`View ${project.title}`}
      >
        <div className="aspect-video overflow-hidden bg-[#071124]">
          <img
            src={project.image}
            alt={project.title}
            className={`h-full w-full ${imageFitClass} transition duration-700 group-hover:scale-[1.025]`}
          />
        </div>
        <div className="flex min-h-[240px] flex-col p-4 sm:p-5">
          <p className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-gold">{project.category}</p>
          <h3 className="line-clamp-2 min-h-[48px] text-base font-bold leading-snug tracking-tight text-textMain">{project.title}</h3>
          <p className="mt-2 line-clamp-3 min-h-[66px] text-sm leading-relaxed text-textMuted">{project.description}</p>
          <span className="mt-auto flex h-9 w-9 items-center justify-center rounded-full bg-gold text-mainBg transition group-hover:bg-goldHover" aria-hidden="true">
            <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}

function Projects({ projects }) {
  return (
    <section id="section-projects" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <div className="mb-6 flex items-end justify-between gap-4">
          <SectionHeader title="Projects" />
          <button type="button" className="dark-button mb-1 hidden items-center gap-3 rounded-md px-4 py-2 text-sm font-bold sm:inline-flex">
            View All
            <ArrowRight size={15} />
          </button>
        </div>
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex snap-x gap-5 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0 lg:grid-cols-4"
        >
          {projects.map((project) => (
            <div key={project.id} className="w-[86%] shrink-0 snap-start sm:w-auto">
              <ProjectCard project={project} />
            </div>
          ))}
        </motion.div>
        <div className="mt-3 flex justify-center gap-2 sm:hidden">
          {projects.map((project, index) => (
            <span key={project.id} className={`h-2 w-2 rounded-full ${index === 0 ? "bg-gold" : "bg-white/20"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section id="section-expertise" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <SectionHeader title="Expertise" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-4"
        >
          {EXPERTISE.map((item) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="expertise-card group flex min-h-0 items-center gap-4 rounded-md p-4 text-left transition md:block md:min-h-[150px] md:p-5 md:text-center"
              >
                <Icon className="shrink-0 text-gold md:mx-auto md:mb-5" size={30} strokeWidth={1.8} />
                <div>
                  <h3 className="text-sm font-bold text-textMain md:text-base">{item.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-textMuted md:mt-2 md:text-sm">{item.description}</p>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section id="section-techstack" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <SectionHeader title="Tech Stack" />
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible sm:pb-0 md:grid-cols-4 lg:grid-cols-7"
        >
          {TECH_STACK.map((tech) => (
            <motion.div
              key={tech.name}
              variants={fadeUp}
              whileHover={{ y: -4 }}
              className="soft-card flex h-10 shrink-0 items-center justify-center gap-2 rounded-md px-2.5 py-2 text-center sm:h-auto sm:w-auto sm:min-h-14 sm:gap-3 sm:px-3 sm:py-3"
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${tech.badgeClass} sm:h-7 sm:w-7`}>
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4"
                  loading="lazy"
                />
              </span>
              <span className="text-[11px] font-bold text-textMain sm:text-xs">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [touchStartX, setTouchStartX] = useState(null);
  const testimonial = TESTIMONIALS[current];

  const goPrev = () => setCurrent((value) => (value - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () => setCurrent((value) => (value + 1) % TESTIMONIALS.length);
  const handleTouchStart = (event) => setTouchStartX(event.changedTouches[0].clientX);
  const handleTouchEnd = (event) => {
    if (touchStartX === null) return;
    const delta = event.changedTouches[0].clientX - touchStartX;
    if (delta <= -40) goNext();
    if (delta >= 40) goPrev();
    setTouchStartX(null);
  };

  return (
    <section id="section-testimonials" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <SectionHeader title="Testimonials" align="center" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="soft-card mx-auto max-w-5xl rounded-lg p-5 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <button type="button" onClick={goPrev} className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/10 text-textMain transition hover:border-gold/40 hover:text-gold sm:flex" aria-label="Previous testimonial">
              <ChevronLeft size={20} />
            </button>

            <div className="mx-auto max-w-2xl text-center">
              <Quote className="mx-auto mb-3 text-gold sm:mb-5" size={34} fill="currentColor" strokeWidth={1} />
              <div className="mb-3 flex justify-center gap-1 text-gold sm:mb-5">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} size={17} fill="currentColor" />
                ))}
              </div>
              <motion.p
                key={testimonial.quote}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-sm font-medium leading-relaxed text-textMain sm:text-lg"
              >
                "{testimonial.quote}"
              </motion.p>
              <div className="mt-5 flex flex-col items-center sm:mt-7">
                <img src={testimonial.avatar} alt={testimonial.name} className="h-14 w-14 rounded-full border-2 border-gold object-cover" />
                <div className="mt-3 text-sm font-black text-textMain">{testimonial.name}</div>
                <div className="mt-1 text-xs text-textMuted">{testimonial.role}</div>
              </div>
              <div className="mt-6 flex justify-center gap-2">
                {TESTIMONIALS.map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrent(index)}
                    className={`h-2 rounded-full transition ${index === current ? "w-7 bg-gold" : "w-2 bg-white/20 hover:bg-white/40"}`}
                    aria-label={`Show testimonial ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            <button type="button" onClick={goNext} className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/10 text-textMain transition hover:border-gold/40 hover:text-gold sm:flex" aria-label="Next testimonial">
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Contact() {
  const [showMobileForm, setShowMobileForm] = useState(false);
  const contactItems = [
    { icon: Mail, label: "Email", value: "junaiddevv@gmail.com" },
    { icon: Phone, label: "Phone", value: "03263160725" },
    { icon: MapPin, label: "Location", value: "Islamabad, Pakistan" },
  ];

  return (
    <section id="section-contact" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <SectionHeader title="Contact" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="soft-card grid overflow-hidden rounded-lg lg:grid-cols-[0.85fr_1.15fr_0.85fr]"
        >
          <div className="border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r">
            <h3 className="text-xl font-black tracking-tight text-textMain sm:text-2xl">Let's build something great together</h3>
            <div className="mt-5 space-y-3 sm:mt-7 sm:space-y-4">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-3 text-sm text-textMuted">
                    <Icon size={18} className="text-gold" />
                    <span>{item.value}</span>
                  </div>
                );
              })}
            </div>
            <div className="mt-7 flex gap-3">
              {[
                {
                  label: "GitHub",
                  href: "https://github.com/junaidxd786/",
                  icon: FaGithub,
                  className: "text-white",
                },
                {
                  label: "LinkedIn",
                  href: "https://www.linkedin.com/in/muhammad-junaid-682739338/",
                  icon: FaLinkedinIn,
                  className: "text-[#0A66C2]",
                },
                {
                  label: "Instagram",
                  href: "https://www.instagram.com/junaid._.malykk",
                  icon: FaInstagram,
                  className: "text-[#E4405F]",
                },
              ].map((social) => {
                const SocialIcon = social.icon;
                return (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-textMain transition hover:border-gold/40 hover:text-gold" aria-label={social.label}>
                    <SocialIcon className={social.className} size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          <form className={`${showMobileForm ? 'block' : 'hidden'} space-y-4 border-b border-white/10 p-6 sm:p-8 md:block lg:border-b-0 lg:border-r`} action="https://api.web3forms.com/submit" method="POST">
            <input type="hidden" name="access_key" value="d0f92a8f-cade-41e7-b6ac-6446e2360e21" />
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="input-dark" placeholder="Your Name" type="text" name="name" required />
              <input className="input-dark" placeholder="Email Address" type="email" name="email" required />
            </div>
            <input className="input-dark" placeholder="Subject" type="text" name="subject" required />
            <textarea className="input-dark min-h-32 resize-none" placeholder="Your Message" name="message" required />
            <button type="submit" className="gold-button inline-flex items-center justify-center gap-3 rounded-md px-6 py-3 text-sm font-bold">
              Send Message
              <Send size={15} />
            </button>
          </form>

          <div className="p-6 sm:p-8">
            <h3 className="text-xl font-black tracking-tight text-textMain">Prefer a quick call?</h3>
            <p className="body-text mt-3 text-sm">Book a time that works for you and let's talk about your project.</p>
            <a href="mailto:junaiddevv@gmail.com?subject=Meeting%20Request" className="gold-button mt-5 hidden w-full items-center justify-center gap-3 rounded-md px-5 py-2.5 text-xs font-bold sm:mt-7 sm:px-6 sm:py-3 sm:text-sm md:inline-flex">
              Schedule a Call
              <Calendar size={16} />
            </a>
            {!showMobileForm && (
              <button type="button" onClick={() => setShowMobileForm(true)} className="gold-button mt-5 inline-flex w-full items-center justify-center gap-3 rounded-md px-5 py-2.5 text-xs font-bold sm:mt-7 sm:px-6 sm:py-3 sm:text-sm md:hidden">
                Open Contact Form
                <Mail size={16} />
              </button>
            )}
            {showMobileForm && (
              <a href="mailto:junaiddevv@gmail.com?subject=Meeting%20Request" className="gold-button mt-5 inline-flex w-full items-center justify-center gap-3 rounded-md px-5 py-2.5 text-xs font-bold sm:mt-7 sm:px-6 sm:py-3 sm:text-sm md:hidden">
                Draft an Email Instead
                <Calendar size={16} />
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-sectionBg py-8">
      <div className="section-container">
        <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <button type="button" onClick={() => scrollToSection("section-hero")} className="self-start text-3xl font-black tracking-[-0.06em] text-textMain md:self-auto">
            MJ<span className="text-gold">.</span>
          </button>

          <nav className="flex flex-wrap gap-x-5 gap-y-3 md:justify-center">
            {NAV_LINKS.map((link) => (
              <button key={link.id} type="button" onClick={() => scrollToSection(link.id)} className="text-sm text-textMuted transition hover:text-gold">
                {link.label}
              </button>
            ))}
          </nav>

          <button type="button" onClick={() => scrollToSection("section-hero")} className="hidden md:flex h-11 w-11 items-center justify-center rounded-full bg-gold text-mainBg transition hover:bg-goldHover md:ml-0" aria-label="Scroll to top">
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-textSoft md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Muhammad Junaid. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function HomePage({ projects }) {
  return (
    <main className="min-h-screen bg-mainBg text-textMain">
      <Header />
      <Hero />
      <About />
      <Projects projects={projects} />
      <Expertise />
      <TechStack />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}

function ProjectDetailsPage({ projects }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const project = projects.find((item) => item.slug === slug);
  const isLandscapeGallery = project?.galleryLayout === "landscape";
  const articleSections = project?.articleSections?.length
    ? project.articleSections
    : [
      { heading: "The Challenge", body: project?.challenge },
      { heading: "The Solution", body: project?.solution },
    ].filter((section) => section.body);
  const featureGroups = project?.featureGroups?.length
    ? project.featureGroups
    : [
      {
        title: "Key Features",
        items: project?.features || [],
      },
    ];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-mainBg px-5 py-20 text-textMain">
        <div className="section-container">
          <h1 className="text-3xl font-black">Project not found</h1>
          <button type="button" onClick={() => navigate("/")} className="gold-button mt-6 inline-flex items-center gap-2 rounded-md px-5 py-2.5 font-bold">
            Back to Home
            <ArrowRight size={16} />
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-mainBg text-textMain">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-mainBg/90 backdrop-blur-xl">
        <div className="section-container flex h-[72px] items-center justify-between">
          <Link to="/" className="text-2xl font-black tracking-[-0.06em] text-textMain lg:text-3xl">
            MJ<span className="text-gold">.</span>
          </Link>
          <button type="button" onClick={() => navigate("/")} className="dark-button inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold">
            Back
            <ArrowRight size={14} />
          </button>
        </div>
      </header>

      <section className="py-8 sm:py-12">
        <div className="section-container">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">{project.category}</p>
              <h1 className="mt-3 max-w-4xl text-3xl font-black leading-tight tracking-tight sm:text-5xl">{project.title}</h1>
              <p className="body-text mt-5 max-w-2xl">{project.description}</p>

              {project.downloadUrl && (
                <a
                  href={project.downloadUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="gold-button mt-6 inline-flex items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-bold"
                >
                  Download App
                  <Download size={16} />
                </a>
              )}

              <div className="mt-7 grid gap-5 border-y border-white/10 py-5 sm:grid-cols-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-textSoft">Client</p>
                  <p className="mt-2 font-bold text-textMain">{project.client}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-textSoft">Duration</p>
                  <p className="mt-2 font-bold text-textMain">{project.duration}</p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-textSoft">Role</p>
                  <p className="mt-2 font-bold text-textMain">{project.role}</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-white/10 bg-[#071124]">
              <img
                src={project.image}
                alt={project.title}
                className={`h-auto max-h-[460px] min-h-[260px] w-full ${project.imageFit === "contain" ? "object-contain p-3" : "object-cover"}`}
              />
            </div>
          </div>

          <article className="mx-auto mt-10 max-w-4xl">
            {project.articleIntro && (
              <p className="text-lg font-semibold leading-relaxed text-textMain sm:text-xl">
                {project.articleIntro}
              </p>
            )}

            <div className="mt-7 space-y-7">
              {articleSections.map((section) => (
                <section key={section.heading} className="border-t border-white/10 pt-6">
                  <h2 className="text-xl font-black tracking-tight text-textMain sm:text-2xl">{section.heading}</h2>
                  <p className="body-text mt-4">{section.body}</p>
                </section>
              ))}
            </div>

            <section className="mt-10 border-y border-white/10 py-7">
              <h2 className="text-2xl font-black tracking-tight">What shipped</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {featureGroups.map((group) => (
                  <div key={group.title}>
                    <h3 className="text-sm font-black uppercase tracking-[0.16em] text-gold">{group.title}</h3>
                    <ul className="mt-3 space-y-2">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-3 text-sm leading-relaxed text-textMuted">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <h2 className="text-sm font-black uppercase tracking-[0.16em] text-textSoft">Tech stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-md border border-white/10 bg-white/[0.025] px-3 py-2 text-xs font-bold text-textMain">
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </article>

          <article className="mx-auto mt-9 max-w-4xl">
            <h2 className="text-2xl font-black tracking-tight">Result</h2>
            <ul className="mt-4 space-y-3">
              {project.outcomes.map((outcome) => (
                <li key={outcome} className="border-l-2 border-gold pl-4 text-sm font-semibold leading-relaxed text-textMain">
                  {outcome}
                </li>
              ))}
            </ul>
          </article>

          <article className="mt-12 border-t border-white/10 pt-8">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Product Screens</p>
                <h2 className="mt-2 text-2xl font-black tracking-tight sm:text-3xl">App screenshots</h2>
              </div>
              {project.downloadUrl && (
                <a href={project.downloadUrl} target="_blank" rel="noreferrer" className="dark-button inline-flex items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-bold">
                  Download
                  <Download size={15} />
                </a>
              )}
            </div>
            <div className={isLandscapeGallery ? "grid gap-4 sm:grid-cols-2" : "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6"}>
              {project.gallery.map((image, index) => (
                <div
                  key={`${project.slug}-gallery-${index}`}
                  className={
                    isLandscapeGallery
                      ? "overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]"
                      : "mx-auto w-full max-w-[178px] overflow-hidden rounded-lg border border-white/10 bg-white/[0.02]"
                  }
                >
                  <img
                    src={image}
                    alt={`${project.title} screen ${index + 1}`}
                    className={isLandscapeGallery ? "aspect-[2/1] h-auto w-full object-contain" : "aspect-[9/16] h-auto w-full object-contain"}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

function AuthLabPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState("login");
  const [users, setUsers] = useState(() => loadAuthUsers());
  const [session, setSession] = useState(() => {
    try {
      const raw = window.localStorage.getItem(AUTH_SESSION_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [loginForm, setLoginForm] = useState({ identifier: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ username: "", email: "", password: "" });
  const [message, setMessage] = useState({ type: "info", text: "Seeded demo accounts are loaded with salted SHA-256 password hashes." });
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);

  const visibleUsers = users.map((user) => ({
    username: user.username,
    email: user.email,
    salt: user.salt,
    passwordHash: user.passwordHash,
  }));

  const setStoredSession = (nextSession) => {
    setSession(nextSession);
    if (nextSession) {
      window.localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(nextSession));
    } else {
      window.localStorage.removeItem(AUTH_SESSION_STORAGE_KEY);
    }
  };

  const login = async (event) => {
    event.preventDefault();
    setBusy(true);
    setMessage({ type: "info", text: "Checking credentials against stored hashes..." });

    const identifier = loginForm.identifier.trim().toLowerCase();
    const user = users.find((item) => item.username.toLowerCase() === identifier || item.email.toLowerCase() === identifier);

    if (!user) {
      setBusy(false);
      setMessage({ type: "error", text: "No account found for that username or email." });
      return;
    }

    const attemptedHash = await hashPassword(loginForm.password, user.salt);
    if (attemptedHash !== user.passwordHash) {
      setBusy(false);
      setMessage({ type: "error", text: "Invalid password. The stored password was not compared in plaintext." });
      return;
    }

    const nextSession = {
      id: user.id,
      username: user.username,
      email: user.email,
      loggedInAt: new Date().toISOString(),
    };
    setStoredSession(nextSession);
    setBusy(false);
    setMessage({ type: "success", text: `Login successful. Welcome, ${user.username}.` });
  };

  const register = async (event) => {
    event.preventDefault();
    setBusy(true);
    const username = registerForm.username.trim();
    const email = registerForm.email.trim().toLowerCase();
    const password = registerForm.password;

    if (username.length < 3 || password.length < 6 || !email.includes("@")) {
      setBusy(false);
      setMessage({ type: "error", text: "Use a valid email, a 3+ character username, and a 6+ character password." });
      return;
    }

    const exists = users.some((user) => user.username.toLowerCase() === username.toLowerCase() || user.email.toLowerCase() === email);
    if (exists) {
      setBusy(false);
      setMessage({ type: "error", text: "That username or email already exists." });
      return;
    }

    const salt = createSalt();
    const passwordHash = await hashPassword(password, salt);
    const newUser = {
      id: `user-${Date.now()}`,
      username,
      email,
      salt,
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    const updated = [newUser, ...users];
    setUsers(updated);
    saveAuthUsers(updated);
    setRegisterForm({ username: "", email: "", password: "" });
    setMode("login");
    setBusy(false);
    setMessage({ type: "success", text: "Account created. Only the salted hash was stored." });
  };

  const resetDemoDatabase = () => {
    setUsers(SEEDED_AUTH_USERS);
    saveAuthUsers(SEEDED_AUTH_USERS);
    setStoredSession(null);
    setMessage({ type: "info", text: "Demo database reset to the five seeded accounts." });
  };

  return (
    <main className="min-h-screen bg-mainBg text-textMain">
      <header className="border-b border-white/10 bg-sectionBg/95">
        <div className="section-container flex items-center justify-between py-5">
          <button type="button" onClick={() => navigate("/")} className="text-2xl font-black tracking-[-0.06em] text-textMain">
            MJ<span className="text-gold">.</span>
          </button>
          <button type="button" onClick={() => navigate("/")} className="dark-button inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold">
            Back
            <ArrowRight size={14} />
          </button>
        </div>
      </header>

      <section className="section-container grid min-h-[calc(100vh-84px)] items-center gap-8 py-8 lg:grid-cols-[0.85fr_1.15fr] lg:py-12">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }} className="max-w-xl">
          <p className="text-xs font-black uppercase tracking-[0.18em] text-gold">Authentication Lab</p>
          <h1 className="mt-3 text-4xl font-black leading-tight tracking-tight sm:text-6xl">Login system with hashed passwords.</h1>
          <p className="body-text mt-5">
            This route supports sign in, account creation, stored users, salted SHA-256 hashes, and a visible demo table for your lab report.
          </p>

          <div className="mt-7 grid gap-4 border-y border-white/10 py-5 sm:grid-cols-3">
            <div>
              <Database className="text-gold" size={22} />
              <p className="mt-3 text-2xl font-black">{users.length}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-textSoft">Accounts</p>
            </div>
            <div>
              <ShieldCheck className="text-gold" size={22} />
              <p className="mt-3 text-2xl font-black">SHA-256</p>
              <p className="text-xs uppercase tracking-[0.14em] text-textSoft">Hashing</p>
            </div>
            <div>
              <KeyRound className="text-gold" size={22} />
              <p className="mt-3 text-2xl font-black">Salted</p>
              <p className="text-xs uppercase tracking-[0.14em] text-textSoft">Per user</p>
            </div>
          </div>

          {session && (
            <div className="mt-5 rounded-lg border border-gold/30 bg-gold/10 p-4">
              <p className="text-sm font-bold text-gold">Active session</p>
              <p className="mt-1 text-sm text-textMain">{session.username} signed in at {new Date(session.loggedInAt).toLocaleString()}.</p>
              <button type="button" onClick={() => setStoredSession(null)} className="dark-button mt-3 rounded-md px-3 py-2 text-xs font-bold">
                Sign out
              </button>
            </div>
          )}
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, delay: 0.1 }} className="soft-card rounded-lg p-5 sm:p-7">
          <div className="flex rounded-md border border-white/10 bg-white/[0.025] p-1">
            <button
              type="button"
              onClick={() => setMode("login")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition ${mode === "login" ? "bg-gold text-mainBg" : "text-textMuted hover:text-textMain"}`}
            >
              <LogIn size={16} />
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode("register")}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-bold transition ${mode === "register" ? "bg-gold text-mainBg" : "text-textMuted hover:text-textMain"}`}
            >
              <UserPlus size={16} />
              Create
            </button>
          </div>

          <p className={`mt-4 rounded-md border px-4 py-3 text-sm ${message.type === "error" ? "border-red-400/30 bg-red-500/10 text-red-200" : message.type === "success" ? "border-emerald-400/30 bg-emerald-500/10 text-emerald-200" : "border-white/10 bg-white/[0.025] text-textMuted"}`}>
            {message.text}
          </p>

          {mode === "login" ? (
            <form onSubmit={login} className="mt-5 space-y-4">
              <input
                className="input-dark"
                type="text"
                placeholder="Username or email"
                value={loginForm.identifier}
                onChange={(event) => setLoginForm((prev) => ({ ...prev, identifier: event.target.value }))}
                autoComplete="username"
              />
              <div className="relative">
                <input
                  className="input-dark pr-12"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={loginForm.password}
                  onChange={(event) => setLoginForm((prev) => ({ ...prev, password: event.target.value }))}
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-textSoft transition hover:text-gold" aria-label="Toggle password visibility">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <button type="submit" disabled={busy} className="gold-button inline-flex w-full items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60">
                Login
                <LogIn size={16} />
              </button>
            </form>
          ) : (
            <form onSubmit={register} className="mt-5 space-y-4">
              <input
                className="input-dark"
                type="text"
                placeholder="Username"
                value={registerForm.username}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, username: event.target.value }))}
                autoComplete="username"
              />
              <input
                className="input-dark"
                type="text"
                placeholder="Email"
                value={registerForm.email}
                onChange={(event) => setRegisterForm((prev) => ({ ...prev, email: event.target.value }))}
                autoComplete="email"
              />
              <div className="relative">
                <input
                  className="input-dark pr-12"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={registerForm.password}
                  onChange={(event) => setRegisterForm((prev) => ({ ...prev, password: event.target.value }))}
                  autoComplete="new-password"
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-1/2 -translate-y-1/2 text-textSoft transition hover:text-gold" aria-label="Toggle password visibility">
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <button type="submit" disabled={busy} className="gold-button inline-flex w-full items-center justify-center gap-3 rounded-md px-5 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60">
                Create Account
                <UserPlus size={16} />
              </button>
            </form>
          )}

          <div className="mt-6 overflow-hidden rounded-lg border border-white/10">
            <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-white/[0.025] px-4 py-3">
              <h2 className="text-sm font-black uppercase tracking-[0.14em] text-textSoft">Stored users</h2>
              <button type="button" onClick={resetDemoDatabase} className="dark-button rounded-md px-3 py-1.5 text-xs font-bold">
                Reset
              </button>
            </div>
            <div className="max-h-64 overflow-auto">
              <table className="w-full min-w-[620px] text-left text-xs">
                <thead className="bg-white/[0.02] text-textSoft">
                  <tr>
                    <th className="px-4 py-3 font-bold">Username</th>
                    <th className="px-4 py-3 font-bold">Email</th>
                    <th className="px-4 py-3 font-bold">Salt</th>
                    <th className="px-4 py-3 font-bold">Password hash</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {visibleUsers.map((user) => (
                    <tr key={user.email}>
                      <td className="px-4 py-3 font-bold text-textMain">{user.username}</td>
                      <td className="px-4 py-3 text-textMuted">{user.email}</td>
                      <td className="px-4 py-3 font-mono text-textSoft">{user.salt}</td>
                      <td className="max-w-[240px] truncate px-4 py-3 font-mono text-textSoft" title={user.passwordHash}>{user.passwordHash}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}

function ProjectManagerPage({ projects, setProjects }) {
  const navigate = useNavigate();
  const emptyForm = {
    title: "",
    slug: "",
    category: "",
    description: "",
    image: "",
    client: "",
    duration: "",
    role: "",
    stack: "",
    downloadUrl: "",
    articleIntro: "",
    articleSections: "",
    gallery: "",
  };
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [passcodeInput, setPasscodeInput] = useState("");
  const [unlocked, setUnlocked] = useState(() => window.localStorage.getItem(PROJECTS_MANAGER_UNLOCK_KEY) === "1");
  const [authError, setAuthError] = useState("");

  const onField = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const onImagePick = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onField("image", String(reader.result));
    reader.readAsDataURL(file);
  };

  const submitProject = (event) => {
    event.preventDefault();
    if (!form.title || !form.slug) return;

    const base = {
      ...form,
      category: form.category || "Project",
      description: form.description || "Project description",
      image: form.image || "/project.png",
      client: form.client || "Private Client",
      duration: form.duration || "TBD",
      role: form.role || "Developer",
      stack: form.stack.split(",").map((s) => s.trim()).filter(Boolean),
      downloadUrl: form.downloadUrl,
      challenge: "Add challenge details from project manager.",
      solution: "Add solution details from project manager.",
      features: ["Add feature item 1", "Add feature item 2"],
      outcomes: ["Add measurable outcome 1", "Add measurable outcome 2"],
      articleIntro: form.articleIntro,
      articleSections: form.articleSections
        .split("\n\n")
        .map((section, index) => {
          const [heading, ...body] = section.split("\n");
          return {
            heading: heading || `Section ${index + 1}`,
            body: body.join(" ").trim() || heading,
          };
        })
        .filter((section) => section.heading && section.body),
      gallery: form.gallery.split(",").map((s) => s.trim()).filter(Boolean).length
        ? form.gallery.split(",").map((s) => s.trim()).filter(Boolean)
        : [form.image || "/project.png"],
    };

    if (editingId) {
      const updated = projects.map((item) => (item.id === editingId ? { ...item, ...base } : item));
      setProjects(updated);
      saveManagedProjects(updated);
    } else {
      const nextId = projects.length ? Math.max(...projects.map((p) => Number(p.id) || 0)) + 1 : 1;
      const updated = [{ id: nextId, ...base }, ...projects];
      setProjects(updated);
      saveManagedProjects(updated);
    }

    setForm(emptyForm);
    setEditingId(null);
  };

  const unlockManager = (event) => {
    event.preventDefault();
    if (!PROJECTS_MANAGER_PASSCODE) {
      setAuthError("Set VITE_MANAGER_PASSCODE in your environment to protect this page.");
      return;
    }
    if (passcodeInput !== PROJECTS_MANAGER_PASSCODE) {
      setAuthError("Invalid passcode.");
      return;
    }
    setUnlocked(true);
    setAuthError("");
    window.localStorage.setItem(PROJECTS_MANAGER_UNLOCK_KEY, "1");
  };

  const lockManager = () => {
    setUnlocked(false);
    setPasscodeInput("");
    window.localStorage.removeItem(PROJECTS_MANAGER_UNLOCK_KEY);
  };

  const editProject = (project) => {
    setEditingId(project.id);
    setForm({
      title: project.title || "",
      slug: project.slug || "",
      category: project.category || "",
      description: project.description || "",
      image: project.image || "",
      client: project.client || "",
      duration: project.duration || "",
      role: project.role || "",
      stack: (project.stack || []).join(", "),
      downloadUrl: project.downloadUrl || "",
      articleIntro: project.articleIntro || "",
      articleSections: (project.articleSections || []).map((section) => `${section.heading}\n${section.body}`).join("\n\n"),
      gallery: (project.gallery || []).join(", "),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const removeProject = (id) => {
    const updated = projects.filter((item) => item.id !== id);
    setProjects(updated);
    saveManagedProjects(updated);
    if (editingId === id) {
      setEditingId(null);
      setForm(emptyForm);
    }
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(projects, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "projects-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!Array.isArray(parsed)) return;
        setProjects(parsed);
        saveManagedProjects(parsed);
      } catch {
        // ignore invalid file
      }
    };
    reader.readAsText(file);
  };

  if (!unlocked) {
    return (
      <main className="min-h-screen bg-mainBg py-16 text-textMain">
        <div className="section-container max-w-xl">
          <div className="soft-card rounded-lg p-6">
            <h1 className="text-2xl font-black">Project Manager Access</h1>
            <p className="body-text mt-3 text-sm">
              This page is locked. Enter your manager passcode.
            </p>
            <form onSubmit={unlockManager} className="mt-4 space-y-3">
              <input
                type="password"
                className="input-dark"
                placeholder="Manager passcode"
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
              />
              {authError && <p className="text-sm text-red-300">{authError}</p>}
              <div className="flex gap-2">
                <button type="submit" className="gold-button rounded-md px-4 py-2 text-sm font-bold">
                  Unlock
                </button>
                <button type="button" onClick={() => navigate("/")} className="dark-button rounded-md px-4 py-2 text-sm font-bold">
                  Back
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-mainBg py-8 text-textMain sm:py-12">
      <div className="section-container">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl font-black tracking-tight">Manage Projects</h1>
          <div className="flex gap-2">
            <button type="button" onClick={() => navigate("/")} className="dark-button rounded-md px-4 py-2 text-sm font-bold">Back</button>
            <button type="button" onClick={lockManager} className="dark-button rounded-md px-4 py-2 text-sm font-bold">Lock</button>
            <button type="button" onClick={exportJson} className="gold-button rounded-md px-4 py-2 text-sm font-bold">Export JSON</button>
            <label className="dark-button rounded-md px-4 py-2 text-sm font-bold">
              Import JSON
              <input type="file" accept="application/json" className="hidden" onChange={importJson} />
            </label>
          </div>
        </div>

        <form onSubmit={submitProject} className="soft-card grid gap-3 rounded-lg p-4 sm:grid-cols-2 sm:p-6">
          <input className="input-dark" placeholder="Title" value={form.title} onChange={(e) => onField("title", e.target.value)} />
          <input className="input-dark" placeholder="Slug (e.g. pulse-analytics-dashboard)" value={form.slug} onChange={(e) => onField("slug", e.target.value)} />
          <input className="input-dark" placeholder="Category" value={form.category} onChange={(e) => onField("category", e.target.value)} />
          <label className="input-dark flex cursor-pointer items-center justify-between">
            <span className="text-textMuted">{form.image ? "Image selected" : "Pick project image"}</span>
            <span className="text-xs font-bold text-gold">Browse</span>
            <input type="file" accept="image/*" className="hidden" onChange={onImagePick} />
          </label>
          <input className="input-dark" placeholder="Client" value={form.client} onChange={(e) => onField("client", e.target.value)} />
          <input className="input-dark" placeholder="Duration" value={form.duration} onChange={(e) => onField("duration", e.target.value)} />
          <input className="input-dark sm:col-span-2" placeholder="Role" value={form.role} onChange={(e) => onField("role", e.target.value)} />
          <textarea className="input-dark min-h-24 resize-none sm:col-span-2" placeholder="Short Description" value={form.description} onChange={(e) => onField("description", e.target.value)} />
          <input className="input-dark sm:col-span-2" placeholder="Stack (comma separated)" value={form.stack} onChange={(e) => onField("stack", e.target.value)} />
          <input className="input-dark sm:col-span-2" placeholder="Download URL" value={form.downloadUrl} onChange={(e) => onField("downloadUrl", e.target.value)} />
          <textarea className="input-dark min-h-24 resize-none sm:col-span-2" placeholder="Article intro" value={form.articleIntro} onChange={(e) => onField("articleIntro", e.target.value)} />
          <textarea
            className="input-dark min-h-36 resize-none sm:col-span-2"
            placeholder={"Article sections. Use: Heading\\nParagraph, then blank line for next section."}
            value={form.articleSections}
            onChange={(e) => onField("articleSections", e.target.value)}
          />
          <input className="input-dark sm:col-span-2" placeholder="Gallery image paths (comma separated)" value={form.gallery} onChange={(e) => onField("gallery", e.target.value)} />
          {form.image && (
            <div className="sm:col-span-2">
              <img src={form.image} alt="Selected project preview" className="h-28 rounded-md border border-white/10 object-cover" />
            </div>
          )}
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" className="gold-button rounded-md px-5 py-2.5 text-sm font-bold">{editingId ? "Update Project" : "Add Project"}</button>
            {editingId && (
              <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="dark-button rounded-md px-5 py-2.5 text-sm font-bold">
                Cancel Edit
              </button>
            )}
          </div>
        </form>

        <div className="mt-6 space-y-3">
          {projects.map((project) => (
            <article key={project.id} className="soft-card flex flex-wrap items-start justify-between gap-3 rounded-md p-4">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-gold">{project.category}</p>
                <h2 className="mt-1 text-lg font-bold">{project.title}</h2>
                <p className="mt-1 text-sm text-textMuted">/{project.slug}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => editProject(project)} className="dark-button rounded-md px-3 py-2 text-xs font-bold">Edit</button>
                <button type="button" onClick={() => removeProject(project.id)} className="rounded-md border border-red-400/40 bg-red-500/10 px-3 py-2 text-xs font-bold text-red-300">
                  Delete
                </button>
                <Link to={`/projects/${project.slug}`} className="gold-button rounded-md px-3 py-2 text-xs font-bold">
                  View
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

export default function App() {
  const [projects, setProjects] = useState(PROJECTS);

  useEffect(() => {
    setProjects(loadManagedProjects());
  }, []);

  return (
    <Routes>
      <Route path="/" element={<HomePage projects={projects} />} />
      <Route path="/login" element={<AuthLabPage />} />
      <Route path="/projects/:slug" element={<ProjectDetailsPage projects={projects} />} />
      <Route path="/manage/projects" element={<ProjectManagerPage projects={projects} setProjects={setProjects} />} />
    </Routes>
  );
}
