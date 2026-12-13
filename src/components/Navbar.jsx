import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { navSections, profileData } from "../data/portfolioData";

function NavIcon({ id, active }) {
  const stroke = active ? "currentColor" : "currentColor";
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke,
    strokeWidth: 1.9,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  switch (id) {
    case "home":
      return (
        <svg {...common}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" />
        </svg>
      );
    case "about":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
        </svg>
      );
    case "skills":
      return (
        <svg {...common}>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
      );
    case "projects":
      return (
        <svg {...common}>
          <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        </svg>
      );
    case "education":
      return (
        <svg {...common}>
          <path d="m22 10-10-5-10 5 10 5 10-5Z" />
          <path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
        </svg>
      );
    case "contact":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );
    default:
      return null;
  }
}

function Navbar({ onOpenCV }) {
  const [activeId, setActiveId] = useState("home");

  useEffect(() => {
    const sections = navSections
      .map((s) => document.getElementById(s.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Minimal Top Bar */}
      <header className="fixed top-0 left-0 right-0 z-40 pointer-events-none">
        <div className="max-w-6xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <a
            href="#home"
            className="pointer-events-auto font-display font-bold text-lg tracking-tight text-[#1b1d21] hover:opacity-80 transition"
          >
            Sonu<span className="text-[#4b5362]">.</span>
          </a>

          <div className="pointer-events-auto flex items-center gap-3">
            <span className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f4f4f3]/80 backdrop-blur-md border border-[#1b1d21]/10 text-xs font-medium text-[#2f3644]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              {profileData.availability}
            </span>
            <button
              type="button"
              onClick={onOpenCV}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2f3644] text-[#f4f4f3] text-xs font-medium hover:bg-[#222834] transition cursor-pointer shadow-sm"
            >
              Resume
            </button>
          </div>
        </div>
      </header>

      {/* Left Vertical Floating Dock (Desktop — inspired by reference screenshot) */}
      <motion.nav
        aria-label="Primary section navigation"
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="hidden md:flex fixed left-0 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-2.5 py-4 pl-2.5 pr-3 rounded-r-[28px] bg-[#2f3644] text-[#c7cbd3] shadow-[8px_12px_30px_rgba(27,29,33,0.22)]"
      >
        {navSections.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className={`group relative flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 ${
                isActive
                  ? "bg-[#f4f4f3] text-[#1b1d21] shadow-sm scale-105"
                  : "text-[#b6bcc7] hover:text-white hover:bg-white/10"
              }`}
            >
              <NavIcon id={item.id} active={isActive} />
              <span className="pointer-events-none absolute left-14 px-2.5 py-1 rounded-md bg-[#1b1d21] text-[#f4f4f3] text-xs font-medium whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shadow-md">
                {item.label}
              </span>
            </a>
          );
        })}
      </motion.nav>

      {/* Bottom Floating Dock (Mobile) */}
      <nav
        aria-label="Mobile section navigation"
        className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#2f3644]/95 backdrop-blur-md text-[#c7cbd3] shadow-[0_12px_30px_rgba(27,29,33,0.3)]"
      >
        {navSections.map((item) => {
          const isActive = activeId === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={item.label}
              className={`flex items-center justify-center w-9 h-9 rounded-full transition-all ${
                isActive
                  ? "bg-[#f4f4f3] text-[#1b1d21]"
                  : "text-[#c7cbd3] hover:text-white"
              }`}
            >
              <NavIcon id={item.id} active={isActive} />
            </a>
          );
        })}
      </nav>
    </>
  );
}

export default Navbar;
