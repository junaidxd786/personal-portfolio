import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Code2,
  Download,
  Mail,
  Menu,
  Phone,
  Quote,
  Send,
  ServerCog,
  Smartphone,
  Star,
  X,
  MapPin,
  ArrowUp,
} from "lucide-react";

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
    category: "Web App",
    title: "Pulse - Analytics Dashboard",
    description: "Real-time analytics dashboard with interactive visualizations and executive reporting.",
    image: "/project.png",
  },
  {
    id: 2,
    category: "E-Commerce",
    title: "Bazaar - E-Commerce App",
    description: "Full-stack commerce platform with cart flows, payments, inventory, and order management.",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    category: "AI Chatbot",
    title: "Chatti - Real-time Chat",
    description: "Secure messaging app with real-time presence, private rooms, and clean collaboration flows.",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    category: "AI Automation",
    title: "NeuroFlow - AI Automation",
    description: "Agent automation system for workflows, business operations, and repeatable decisions.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80",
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
      className={`fixed left-0 top-0 z-50 w-full transition ${
        scrolled
          ? "border-b border-white/10 bg-mainBg/90 shadow-soft backdrop-blur-xl"
          : "bg-mainBg/55 backdrop-blur-md"
      }`}
    >
      <div className="section-container flex h-18 items-center justify-between py-4 lg:h-[72px] lg:py-0">
        <button
          type="button"
          onClick={() => handleNav("section-hero")}
          className="text-2xl font-black tracking-[-0.06em] text-textMain lg:text-3xl"
          aria-label="Go to home"
        >
          MJ<span className="text-gold">.</span>
        </button>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNav(link.id)}
              className={`relative py-2 text-[13px] font-semibold transition ${
                active === link.id ? "text-textMain" : "text-textMuted hover:text-textMain"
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
            className="gold-button inline-flex items-center gap-3 rounded-md px-5 py-2.5 text-sm font-bold"
          >
            Let's Talk
            <ArrowRight size={16} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-textMain lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-x-0 top-[72px] z-40 border-t border-white/10 bg-mainBg/98 px-5 py-8 shadow-soft backdrop-blur-xl lg:hidden"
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
    <section id="section-hero" className="relative isolate min-h-svh overflow-hidden bg-mainBg pt-[72px]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_68%_36%,rgba(245,166,35,0.08),transparent_26%),linear-gradient(180deg,rgba(255,255,255,0.025),transparent_36%)]" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle,rgba(245,166,35,0.14)_1px,transparent_1px)] bg-[length:28px_28px] opacity-[0.14]" />

      <div className="section-container relative grid min-h-[calc(100svh-72px)] items-center gap-8 py-2 lg:grid-cols-[1.02fr_0.98fr] lg:py-0">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-20 max-w-[58%] sm:max-w-[560px] lg:max-w-none"
        >
          <motion.h1
            variants={fadeUp}
            className="max-w-[760px] text-[2.55rem] font-black uppercase leading-[0.9] tracking-[-0.065em] text-textMain sm:text-[4.55rem] lg:text-[4.75rem] xl:text-[5.35rem]"
          >
            <span className="block">I'm a</span>
            <span className="block lg:whitespace-nowrap">Digital <span className="block text-gold lg:inline">Builder</span></span>
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-5 max-w-[260px] text-[13px] leading-relaxed text-textMuted sm:max-w-xl sm:text-base lg:max-w-lg">
            I build scalable web applications and intelligent systems that solve real problems and drive meaningful impact.
          </motion.p>
          <motion.div variants={fadeUp} className="mt-5 flex max-w-[176px] flex-col gap-1.5 sm:mt-7 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-3">
            <button
              type="button"
              onClick={() => scrollToSection("section-projects")}
              className="gold-button inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-[10px] font-bold sm:gap-3 sm:px-5 sm:py-3 sm:text-sm"
            >
              View My Work
              <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="dark-button inline-flex items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-[10px] font-bold sm:gap-3 sm:px-5 sm:py-3 sm:text-sm"
            >
              Download CV
              <Download size={14} />
            </button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 36, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="pointer-events-none absolute bottom-0 right-[-26px] z-10 flex h-[315px] w-[220px] items-end justify-center sm:right-0 sm:h-[410px] sm:w-[320px] lg:relative lg:right-auto lg:h-[calc(100svh-72px)] lg:w-full"
        >
          <div className="hero-shape absolute bottom-10 right-0 h-[205px] w-[200px] sm:h-[300px] sm:w-[300px] lg:bottom-[92px] lg:right-16 lg:h-[360px] lg:w-[360px]" />
          <div className="hero-shape-shadow absolute bottom-8 right-[-12px] h-[200px] w-[200px] sm:h-[286px] sm:w-[286px] lg:bottom-[78px] lg:right-8 lg:h-[340px] lg:w-[340px]" />
          <svg
            className="hero-linework absolute bottom-[58px] right-[-18px] h-[235px] w-[235px] overflow-visible text-gold sm:bottom-[76px] sm:h-[315px] sm:w-[315px] lg:bottom-[108px] lg:right-10 lg:h-[420px] lg:w-[420px]"
            viewBox="0 0 500 500"
            fill="none"
            aria-hidden="true"
          >
            <path d="M82 26H154L188 82" />
            <path d="M382 86L474 246L420 364" />
            <path d="M104 118L38 274L86 376" />
            <circle cx="82" cy="26" r="4" />
            <circle cx="474" cy="246" r="4" />
            <circle cx="38" cy="274" r="4" />
          </svg>
          <svg
            className="absolute bottom-[92px] right-[4px] hidden h-[230px] w-[230px] overflow-visible text-gold/70 sm:bottom-[118px] sm:h-[320px] sm:w-[320px]"
            viewBox="0 0 420 420"
            fill="none"
            aria-hidden="true"
          >
            <path d="M78 24H152L178 62" stroke="currentColor" strokeWidth="2" />
            <path d="M362 170L392 220L350 288" stroke="currentColor" strokeWidth="2" />
            <path d="M52 272L24 226L54 166" stroke="currentColor" strokeWidth="2" />
          </svg>
          <img
            src="/person_nobg.png"
            alt="Muhammad Junaid"
            className="relative z-10 h-[320px] max-w-none object-contain sm:h-[410px] lg:h-[min(600px,calc(100svh-132px))]"
          />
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
            <img src="/sign.png" alt="Junaid signature" className="mt-4 h-20 w-auto object-contain sm:mt-5 sm:h-16" />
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
  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group asymmetric-card overflow-hidden"
    >
      <div className="h-[152px] overflow-hidden sm:h-44 lg:h-36 xl:h-40">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      </div>
      <div className="p-5">
        <p className="mb-3 text-xs font-black uppercase tracking-[0.18em] text-gold">{project.category}</p>
        <h3 className="text-base font-bold tracking-tight text-textMain xl:text-lg">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-textMuted">{project.description}</p>
        <button
          type="button"
          className="mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-mainBg transition hover:bg-goldHover"
          aria-label={`View ${project.title}`}
        >
          <ArrowRight size={17} />
        </button>
      </div>
    </motion.article>
  );
}

function Projects() {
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
          {PROJECTS.map((project) => (
            <div key={project.id} className="w-[86%] shrink-0 snap-start sm:w-auto">
              <ProjectCard project={project} />
            </div>
          ))}
        </motion.div>
        <div className="mt-3 flex justify-center gap-2 sm:hidden">
          {PROJECTS.map((project, index) => (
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
                <ChevronRight className="ml-auto shrink-0 text-textMuted md:hidden" size={16} />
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
              className="soft-card flex h-10 w-10 shrink-0 items-center justify-center rounded-md p-2 text-center sm:h-auto sm:w-auto sm:min-h-14 sm:gap-3 sm:px-3 sm:py-3"
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border ${tech.badgeClass} sm:h-7 sm:w-7`}>
                <img
                  src={tech.logo}
                  alt={tech.name}
                  className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4"
                  loading="lazy"
                />
              </span>
              <span className="hidden text-xs font-bold text-textMain sm:inline">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Testimonials() {
  const [current, setCurrent] = useState(0);
  const testimonial = TESTIMONIALS[current];

  const goPrev = () => setCurrent((value) => (value - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const goNext = () => setCurrent((value) => (value + 1) % TESTIMONIALS.length);

  return (
    <section id="section-testimonials" className="bg-mainBg py-4 sm:py-10">
      <div className="section-container">
        <SectionHeader title="Testimonials" align="center" />
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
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
  const contactItems = [
    { icon: Mail, label: "Email", value: "hello@junaid.dev" },
    { icon: Phone, label: "Phone", value: "+92 300 0000000" },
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
                  logo: "https://api.iconify.design/mdi:github.svg?color=%23ffffff",
                },
                {
                  label: "LinkedIn",
                  logo: "https://api.iconify.design/mdi:linkedin.svg?color=%230A66C2",
                },
                {
                  label: "Instagram",
                  logo: "https://api.iconify.design/mdi:instagram.svg?color=%23E4405F",
                },
              ].map((social) => {
                return (
                  <button key={social.label} type="button" className="flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-textMain transition hover:border-gold/40 hover:text-gold" aria-label={social.label}>
                    <img src={social.logo} alt={social.label} className="h-4 w-4 object-contain" />
                  </button>
                );
              })}
            </div>
          </div>

          <form className="hidden space-y-4 border-b border-white/10 p-6 sm:p-8 md:block lg:border-b-0 lg:border-r" onSubmit={(event) => event.preventDefault()}>
            <div className="grid gap-4 sm:grid-cols-2">
              <input className="input-dark" placeholder="Your Name" type="text" />
              <input className="input-dark" placeholder="Email Address" type="email" />
            </div>
            <input className="input-dark" placeholder="Subject" type="text" />
            <textarea className="input-dark min-h-32 resize-none" placeholder="Your Message" />
            <button type="submit" className="gold-button inline-flex items-center justify-center gap-3 rounded-md px-6 py-3 text-sm font-bold">
              Send Message
              <Send size={15} />
            </button>
          </form>

          <div className="p-6 sm:p-8">
            <h3 className="text-xl font-black tracking-tight text-textMain">Prefer a quick call?</h3>
            <p className="body-text mt-3 text-sm">Book a time that works for you and let's talk about your project.</p>
            <button type="button" className="gold-button mt-5 inline-flex w-full items-center justify-center gap-3 rounded-md px-5 py-2.5 text-xs font-bold sm:mt-7 sm:px-6 sm:py-3 sm:text-sm">
              Schedule a Call
              <Calendar size={16} />
            </button>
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

          <button type="button" onClick={() => scrollToSection("section-hero")} className="flex h-11 w-11 items-center justify-center rounded-full bg-gold text-mainBg transition hover:bg-goldHover md:ml-0" aria-label="Scroll to top">
            <ArrowUp size={18} />
          </button>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-textSoft md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Muhammad Junaid. All rights reserved.</p>
          <div className="flex gap-5">
            <button type="button" className="transition hover:text-gold">Privacy Policy</button>
            <button type="button" className="transition hover:text-gold">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-mainBg text-textMain">
      <Header />
      <Hero />
      <About />
      <Projects />
      <Expertise />
      <TechStack />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
