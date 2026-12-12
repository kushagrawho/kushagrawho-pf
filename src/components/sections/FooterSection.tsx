"use client";

import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { NAV_ITEMS, PROFILE } from "@/data/portfolio";

export default function FooterSection() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-obsidian-950/80 backdrop-blur-xl pt-14 pb-10 px-5 sm:px-8 lg:px-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="font-display text-2xl font-bold text-white">
              <span className="text-violet-400">&lt;</span>
              {PROFILE.firstName}
              <span className="text-cyan-400">/</span>
              {PROFILE.lastName}
              <span className="text-violet-400">&gt;</span>
            </h2>
            <p className="font-mono text-xs text-slate-400 mt-1.5">
              AI Engineer • Data Scientist • MLOps Engineer
            </p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap items-center justify-center gap-5 sm:gap-7">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-sm text-slate-400 hover:text-cyan-300 transition"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Back to Top */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-xs font-mono text-slate-300 hover:text-white hover:border-cyan-400/40 transition"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-500">
            © 2027 {PROFILE.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <a
              href={PROFILE.socials.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X / Twitter"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.07] text-slate-400 hover:text-white transition"
            >
              <FaXTwitter size={16} />
            </a>
            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.07] text-slate-400 hover:text-white transition"
            >
              <FaLinkedin size={16} />
            </a>
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.07] text-slate-400 hover:text-white transition"
            >
              <FaGithub size={16} />
            </a>
            <a
              href={PROFILE.socials.email}
              aria-label="Email"
              className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-violet-500/20 border border-white/[0.07] text-slate-400 hover:text-white transition"
            >
              <FaEnvelope size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
