import React from "react";

export const IMGS = {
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

export const NAV_LINKS = [
  { label: "HOME", id: "section-hero" },
  { label: "ABOUT", id: "section-about" },
  { label: "WORK", id: "section-projects" },
  { label: "SERVICES", id: "section-expertise" },
  { label: "TECH", id: "section-techstack" },
  { label: "REVIEWS", id: "section-testimonials" },
  { label: "CONTACT", id: "section-contact" },
];

export const PROJECTS = [
  { id: 1, tag: "WEB APP", title: "Pulse — Analytics Dashboard", desc: "Real-time analytics platform with live data streaming, dynamic visualizations, and role-based access control.", img: "proj1", techs: ["React", "Next.js", "Supabase"], status: "LIVE" },
  { id: 2, tag: "MOBILE APP", title: "Bazaar — E-Commerce App", desc: "A full-featured cross-platform e-commerce app delivering native performance on iOS and Android.", img: "proj2", techs: ["Flutter", "Dart", "Firebase"], status: "LIVE" },
  { id: 3, tag: "MOBILE APP", title: "Chattr — Real-time Chat", desc: "End-to-end encrypted messaging with group channels, file sharing, and voice notes.", img: "proj3", techs: ["Flutter", "Supabase", "WebSocket"], status: "BETA" },
  { id: 4, tag: "AI AGENT", title: "NeuralFlow — AI Automation", desc: "A multi-agent orchestration system with autonomous task planning and persistent vector memory.", img: "proj4", techs: ["Python", "LangChain", "FastAPI"], status: "LIVE" },
];

export const TESTIMONIALS = [
  { quote: "This developer's work is simply exceptional — a perfect blend of clean code, thoughtful architecture, and beautiful visual aesthetics.", name: "Sarah Al-Rashid", role: "CEO, TechStart Dubai", avatar: "avatar1", rating: 5 },
  { quote: "Muhammad delivered our mobile app two weeks ahead of schedule. The attention to detail and performance optimization was outstanding.", name: "James Chen", role: "CTO, FinVault", avatar: "avatar2", rating: 5 },
  { quote: "Working with MJ felt like having a senior engineer embedded in our team. His AI agent solution completely transformed our workflow.", name: "David Okonkwo", role: "Founder, DataPulse AI", avatar: "avatar3", rating: 5 },
  { quote: "The e-commerce platform he built handles 10k+ daily users effortlessly. Reliable, scalable, and beautifully designed.", name: "Amira Hassan", role: "Director, Luxe Marketplace", avatar: "avatar4", rating: 5 },
  { quote: "From concept to deployment in record time. Muhammad's full-stack expertise and proactive communication made the entire project seamless.", name: "Robert Kim", role: "VP Engineering, CloudSync", avatar: "avatar5", rating: 5 },
];

export const EXPERTISE = [
  { num: "01", title: "Full-Stack Web Dev", desc: "Production-ready web apps with Next.js, React, and TypeScript — from responsive frontends to scalable REST APIs." },
  { num: "02", title: "Mobile App Development", desc: "Cross-platform apps with Flutter and Dart — pixel-perfect UIs, smooth 60fps animations, and offline-first architecture." },
  { num: "03", title: "AI Agent Engineering", desc: "Autonomous AI systems with Python and LangChain — capable of multi-step reasoning, tool use, and persistent memory." },
  { num: "04", title: "Backend Architecture", desc: "Scalable backends with Supabase and PostgreSQL — real-time subscriptions, row-level security, and zero-downtime migrations." },
];

export const TECH_STACK = [
  { name: "Flutter", color: "#54C5F8", icon: <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M14.314 0L2.3 12 6 15.7 21.7 0h-7.386z" fill="#54C5F8" /><path d="M14.314 11.998L6.3 20l3.7 3.7 1.985-1.985 5.715-5.715-3.386-4.002z" fill="#01579B" /><path d="M6.3 20l5.835-1.345-2.149-2.175L6.3 20z" fill="#29B6F6" /><path d="M14.314 11.998l3.386 4.002-5.55 5.55L8.2 22.002l6.114-10.004z" fill="#54C5F8" /></svg> },
  { name: "Dart", color: "#00B4AB", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M4.105 4.105S9.158 1.58 11.684 1.58c2.527 0 5.263.504 5.263.504l-5.14 5.14H4.105V4.105zM4.105 19.895S1.58 14.843 1.58 12.316c0-2.527.504-5.263.504-5.263l5.14 5.14v7.702H4.105zM19.895 4.105h-7.702l-5.14-5.14S9.159-1.58 12.316-1.58c2.527 0 5.263.504 5.263.504l2.316 5.181zM19.895 19.895v-7.702l5.14-5.14s.504 2.736.504 5.263c0 2.527-2.527 5.157-2.527 5.157l-3.117 2.422z" fill="#00B4AB" /></svg> },
  { name: "Python", color: "#FFD43B", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.887S0 5.789 0 11.969c0 6.18 3.403 5.963 3.403 5.963h2.031v-2.868s-.109-3.402 3.349-3.402h5.769s3.24.052 3.24-3.13V3.25S18.28 0 11.914 0zm-3.21 1.874a1.047 1.047 0 1 1 0 2.095 1.047 1.047 0 0 1 0-2.095z" fill="#FFD43B" /><path d="M12.087 24c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752H12v-.826h8.134S24 18.21 24 12.031c0-6.18-3.403-5.963-3.403-5.963h-2.031v2.868s.109 3.402-3.349 3.402H9.448s-3.24-.052-3.24 3.13V20.75S5.721 24 12.087 24zm3.21-1.874a1.047 1.047 0 1 1 0-2.095 1.047 1.047 0 0 1 0 2.095z" fill="#4584B6" /></svg> },
  { name: "Next.js", color: "#FFFFFF", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.052.54-.052.479 0 .558.019.683.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.573 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" fill="white" /></svg> },
  { name: "React", color: "#61DAFB", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><circle cx="12" cy="11.955" r="2.1" fill="#61DAFB" /><path d="M12 7.2c3.627 0 7.02.515 9.57 1.36 2.996 1.005 4.83 2.566 4.83 3.395 0 .87-1.94 2.512-5.102 3.54C18.65 16.39 15.416 16.8 12 16.8c-3.412 0-6.642-.41-9.29-1.305C-.37 14.47-2.4 12.828-2.4 11.955c0-.826 1.838-2.385 4.83-3.394C4.98 7.715 8.374 7.2 12 7.2z" stroke="#61DAFB" strokeWidth="1.2" fill="none" /><path d="M8.25 9.577c1.81-3.15 3.96-5.697 5.908-7.228C16.36.459 18.367-.074 19.048.35c.7.435.944 2.558.267 5.494-.535 2.318-1.647 5.02-3.138 7.623-1.494 2.607-3.178 4.91-4.81 6.468-1.985 1.893-3.942 2.72-4.683 2.28-.76-.45-.958-2.724-.19-5.817.545-2.194 1.568-4.668 2.755-6.801z" stroke="#61DAFB" strokeWidth="1.2" fill="none" /><path d="M8.253 14.36c-1.81-3.152-2.897-6.353-3.028-8.895-.152-2.998.77-4.81 1.5-5.156.752-.36 2.726.397 4.795 2.29 1.573 1.458 3.118 3.598 4.455 6.045 1.34 2.451 2.28 4.934 2.64 7.083.45 2.7-.064 4.673-.793 5.02-.712.337-2.594-.364-4.596-2.207-1.463-1.363-3.008-3.38-4.973-6.18z" stroke="#61DAFB" strokeWidth="1.2" fill="none" /></svg> },
  { name: "TypeScript", color: "#3178C6", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><rect width="24" height="24" rx="3" fill="#3178C6" /><path d="M13.19 14.856v1.718c.28.143.61.25.99.323.382.073.78.11 1.198.11.408 0 .793-.04 1.157-.12.364-.079.683-.21.957-.393.274-.182.49-.42.65-.712.159-.293.238-.65.238-1.073 0-.31-.046-.582-.138-.815a1.891 1.891 0 0 0-.39-.616 2.827 2.827 0 0 0-.614-.48 6.24 6.24 0 0 0-.8-.376 9.54 9.54 0 0 1-.52-.231 2.01 2.01 0 0 1-.352-.228.88.88 0 0 1-.208-.267.752.752 0 0 1-.069-.327c0-.113.023-.214.07-.303a.62.62 0 0 1 .196-.225.914.914 0 0 1 .303-.14 1.43 1.43 0 0 1 .387-.049c.1 0 .207.008.322.025.114.016.228.042.342.078.113.036.223.082.329.137.106.056.202.12.288.193V10.53a4.06 4.06 0 0 0-.847-.215 6.168 6.168 0 0 0-.972-.072c-.403 0-.784.046-1.145.137-.36.092-.677.234-.949.428a2.08 2.08 0 0 0-.641.726c-.157.29-.236.632-.236 1.025 0 .508.144.94.433 1.295.288.355.718.653 1.29.894l.546.224c.19.08.356.16.498.241.142.081.254.17.336.268a.532.532 0 0 1 .123.348.685.685 0 0 1-.065.298.576.576 0 0 1-.196.23.99.99 0 0 1-.326.15 1.675 1.675 0 0 1-.454.055c-.303 0-.608-.058-.914-.175a3.236 3.236 0 0 1-.84-.494zM9.765 11.28H11.7V9.9H6V11.28h1.927V18h1.838V11.28z" fill="white" /></svg> },
  { name: "Supabase", color: "#3ECF8E", icon: <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="34" height="34"><path d="M11.9 1.036c-.015-.986-1.26-1.41-1.874-.637L.764 12.05C-.33 13.427.65 15.455 2.409 15.455h9.579l.003.025.037 7.484c.015.986 1.261 1.41 1.875.637l9.262-11.652c1.093-1.375.113-3.403-1.648-3.403h-9.58L11.9 1.036z" fill="#3ECF8E" /></svg> },
];

export const MARQUEE_ROW1 = ["SKETCH", "—", "DESIGN", "—", "DEVELOPMENT", "—", "LAUNCH", "—"];
export const MARQUEE_ROW2 = ["MOBILE", "—", "WEB", "—", "AI AGENTS", "—", "BACKEND", "—"];
