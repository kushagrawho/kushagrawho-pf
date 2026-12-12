"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Menu, X, Command, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

interface NavbarProps {
  onOpenCommand: () => void;
}

export default function Navbar({ onOpenCommand }: NavbarProps) {
  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      // Update active section based on scroll position
      const scrollPos = window.scrollY + 260;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-10 pt-4 pointer-events-none">
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`pointer-events-auto max-w-6xl mx-auto rounded-2xl transition-all duration-500 ${
          scrolled
            ? "bg-obsidian-900/80 backdrop-blur-2xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.55)] px-4 sm:px-6 py-2.5"
            : "bg-white/[0.02] backdrop-blur-md border border-white/[0.06] px-4 sm:px-6 py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => scrollTo("about")}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600/30 to-cyan-500/20 border border-violet-400/30 overflow-hidden">
              <img
                src={PROFILE.profileImage}
                alt={PROFILE.name}
                className="h-full w-full object-cover"
              />
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm sm:text-base font-bold tracking-tight text-white">
                <span className="text-violet-400">&lt;</span>
                {PROFILE.firstName}
                <span className="text-cyan-400">/</span>
                {PROFILE.lastName}
                <span className="text-violet-400">&gt;</span>
              </span>
              <span className="font-mono text-[10px] tracking-widest uppercase text-slate-400 hidden sm:block">
                AI Engineer
              </span>
            </div>
          </button>

          {/* Desktop Center Pill Navigation */}
          <ul className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.06]">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    onClick={() => scrollTo(item.id)}
                    className={`relative z-10 px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 rounded-lg ${
                      isActive
                        ? "text-white"
                        : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {item.label}
                  </button>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-violet-600/35 to-cyan-500/25 border border-violet-400/35 shadow-[0_0_20px_rgba(139,92,246,0.28)]"
                    />
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Controls: Cmd+K, Socials, CV */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={onOpenCommand}
              title="Open AI Command Palette (Ctrl+K)"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs font-mono text-slate-300 transition"
            >
              <Command className="w-3.5 h-3.5 text-cyan-400" />
              <span>K</span>
            </button>

            <div className="h-4 w-px bg-white/10 mx-0.5" />

            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition"
            >
              <FaGithub size={17} />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition"
            >
              <FaLinkedin size={17} />
            </a>
            <a
              href={PROFILE.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition"
            >
              <FaXTwitter size={16} />
            </a>
            <a
              href={PROFILE.socials.email}
              aria-label="Email Kushagra"
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition"
            >
              <FaEnvelope size={16} />
            </a>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500 via-fuchsia-500 to-amber-500 text-xs font-semibold text-white shadow-[0_0_24px_rgba(236,72,153,0.38)] hover:brightness-110 transition"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenCommand}
              aria-label="Open Command Palette"
              className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-cyan-300"
            >
              <Command className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="p-2 rounded-lg bg-white/[0.05] border border-white/10 text-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="pointer-events-auto lg:hidden mt-3 max-w-6xl mx-auto rounded-2xl bg-obsidian-900/95 backdrop-blur-2xl border border-white/10 p-5 shadow-2xl"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                      activeSection === item.id
                        ? "bg-violet-500/20 text-white border border-violet-400/30"
                        : "text-slate-300 hover:bg-white/[0.05]"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/[0.05] text-slate-300 hover:text-white"
                >
                  <FaGithub size={18} />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/[0.05] text-slate-300 hover:text-white"
                >
                  <FaLinkedin size={18} />
                </a>
                <a
                  href={PROFILE.socials.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/[0.05] text-slate-300 hover:text-white"
                >
                  <FaXTwitter size={17} />
                </a>
                <a
                  href={PROFILE.socials.email}
                  className="p-2 rounded-lg bg-white/[0.05] text-slate-300 hover:text-white"
                >
                  <FaEnvelope size={17} />
                </a>
              </div>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 text-xs font-semibold text-white"
              >
                Resume <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
