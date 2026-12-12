"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Sparkles, X, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

const PROJECT_ACCENTS = [
  {
    spotlight: "rgba(245, 158, 11, 0.24)",
    topBar: "from-amber-400 via-orange-500 to-rose-500",
    pill: "text-amber-300",
    tag: "bg-amber-500/10 text-amber-200 border-amber-400/25",
    liveBtn: "from-amber-500 to-rose-500",
  },
  {
    spotlight: "rgba(236, 72, 153, 0.24)",
    topBar: "from-fuchsia-500 via-pink-500 to-violet-500",
    pill: "text-pink-300",
    tag: "bg-pink-500/10 text-pink-200 border-pink-400/25",
    liveBtn: "from-fuchsia-600 to-pink-500",
  },
  {
    spotlight: "rgba(16, 185, 129, 0.24)",
    topBar: "from-emerald-400 via-teal-400 to-cyan-400",
    pill: "text-emerald-300",
    tag: "bg-emerald-500/10 text-emerald-200 border-emerald-400/25",
    liveBtn: "from-emerald-500 to-cyan-500",
  },
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="work"
      className="relative py-28 scroll-mt-16 px-5 sm:px-8 lg:px-12"
    >
      <div id="projects" className="sr-only" />

      {/* Vibrant Fuchsia & Cobalt Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 w-[480px] h-[360px] rounded-full bg-pink-500/10 blur-[145px]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          index="03"
          eyebrow="Featured Systems"
          title="Engineered AI"
          highlight="Projects"
          theme="fuchsia"
          subtitle="A showcase of the projects I have worked on, highlighting my skills and experience in various technologies."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PROJECTS.map((project, idx) => {
            const accent = PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length];
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.65, delay: idx * 0.1 }}
                className="h-full"
              >
                <SpotlightCard
                  onClick={() => setSelectedProject(project)}
                  spotlightColor={accent.spotlight}
                  className="group cursor-pointer flex flex-col h-full relative"
                >
                  <div
                    className={`absolute top-0 inset-x-0 h-[2px] z-20 bg-gradient-to-r ${accent.topBar} opacity-90`}
                  />

                  {/* Image Container */}
                  <div className="relative h-56 overflow-hidden bg-obsidian-900 border-b border-white/[0.06]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/30 to-transparent" />

                    {/* Category Pill */}
                    <div className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-obsidian-950/85 backdrop-blur-md border border-white/15">
                      <Sparkles className={`w-3 h-3 ${accent.pill}`} />
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-200">
                        {project.category}
                      </span>
                    </div>

                    {/* Quick Expand Cue */}
                    <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-obsidian-950/75 backdrop-blur-md border border-white/15 flex items-center justify-center text-slate-300 group-hover:text-white group-hover:border-white/40 transition">
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white group-hover:text-white transition-colors">
                      {project.title}
                    </h3>

                    {/* Architecture Micro-Metrics */}
                    <div className="mt-3 grid grid-cols-3 gap-2">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-lg bg-white/[0.03] border border-white/[0.07] px-2.5 py-1.5"
                        >
                          <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                            {m.label}
                          </p>
                          <p className="font-mono text-[11px] text-slate-200 font-medium truncate">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <p className="mt-4 text-sm text-slate-400 leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 5).map((tag) => (
                        <span
                          key={tag}
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${accent.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                      {project.tags.length > 5 && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-white/[0.05] text-slate-400">
                          +{project.tags.length - 5}
                        </span>
                      )}
                    </div>

                    {/* Action Footer */}
                    <div className="mt-auto pt-6 flex items-center gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-xs font-semibold text-slate-200 transition"
                      >
                        <FaGithub size={14} />
                        <span>Code</span>
                      </a>
                      <a
                        href={project.webapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-gradient-to-r ${accent.liveBtn} hover:brightness-110 text-xs font-semibold text-white transition`}
                      >
                        <span>Live</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive Project Modal rendered via Portal above Navbar */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selectedProject && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-lg p-4 sm:p-6"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 24 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 24 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-obsidian-900 border border-pink-500/30 shadow-[0_30px_100px_rgba(0,0,0,0.9),0_0_50px_rgba(236,72,153,0.22)]"
                >
                  <button
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="absolute top-4 right-4 z-20 p-2 rounded-full bg-obsidian-950/85 border border-white/15 text-slate-300 hover:text-white hover:border-pink-400/50 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="relative h-64 sm:h-80 w-full bg-obsidian-950 overflow-hidden">
                    <img
                      src={selectedProject.image}
                      alt={selectedProject.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/20 to-transparent" />
                  </div>

                  <div className="p-6 sm:p-8 -mt-8 relative z-10">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/15 border border-pink-400/30 font-mono text-xs text-pink-200">
                      <Code2 className="w-3.5 h-3.5" />
                      {selectedProject.category}
                    </span>

                    <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
                      {selectedProject.title}
                    </h3>

                    <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                      {selectedProject.description}
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {selectedProject.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl bg-white/[0.04] border border-white/10 p-3"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                            {m.label}
                          </p>
                          <p className="font-display text-sm sm:text-base font-semibold text-white mt-0.5">
                            {m.value}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-pink-500/10 text-pink-200 border border-pink-400/25"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-col sm:flex-row gap-3">
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-sm font-semibold text-white transition"
                      >
                        <FaGithub size={18} />
                        <span>View Code on GitHub</span>
                      </a>
                      <a
                        href={selectedProject.webapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-fuchsia-600 via-pink-500 to-amber-500 hover:brightness-110 text-sm font-semibold text-white shadow-[0_0_30px_rgba(236,72,153,0.4)] transition"
                      >
                        <span>{selectedProject.liveLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
