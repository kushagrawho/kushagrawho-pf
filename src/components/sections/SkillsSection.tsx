"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SKILLS_INFO } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

const CATEGORY_THEMES: Record<
  string,
  {
    spotlight: string;
    badge: string;
    pillHover: string;
    topBar: string;
  }
> = {
  "ai-ml": {
    spotlight: "rgba(236, 72, 153, 0.22)",
    badge: "bg-pink-500/15 border-pink-400/30 text-pink-200",
    pillHover: "hover:border-pink-400/50 hover:bg-pink-500/[0.09]",
    topBar: "from-violet-500 via-fuchsia-500 to-pink-400",
  },
  "cloud-mlops": {
    spotlight: "rgba(56, 189, 248, 0.22)",
    badge: "bg-sky-500/15 border-sky-400/30 text-sky-200",
    pillHover: "hover:border-sky-400/50 hover:bg-sky-500/[0.09]",
    topBar: "from-cyan-400 via-sky-500 to-blue-500",
  },
  languages: {
    spotlight: "rgba(245, 158, 11, 0.22)",
    badge: "bg-amber-500/15 border-amber-400/30 text-amber-200",
    pillHover: "hover:border-amber-400/50 hover:bg-amber-500/[0.09]",
    topBar: "from-amber-400 via-orange-500 to-rose-500",
  },
  "data-vector": {
    spotlight: "rgba(16, 185, 129, 0.22)",
    badge: "bg-emerald-500/15 border-emerald-400/30 text-emerald-200",
    pillHover: "hover:border-emerald-400/50 hover:bg-emerald-500/[0.09]",
    topBar: "from-emerald-400 via-teal-400 to-cyan-400",
  },
};

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const allSkills = SKILLS_INFO.flatMap((c) => c.skills);
  const rowOne = allSkills.slice(0, Math.ceil(allSkills.length / 2));
  const rowTwo = allSkills.slice(Math.ceil(allSkills.length / 2));

  const visibleCategories =
    selectedCategory === "all"
      ? SKILLS_INFO
      : SKILLS_INFO.filter((c) => c.id === selectedCategory);

  return (
    <section
      id="skills"
      className="relative py-28 scroll-mt-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Subtle Emerald-Teal Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-1/4 w-[460px] h-[360px] rounded-full bg-emerald-500/10 blur-[140px]"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeading
          index="01"
          eyebrow="Technical Arsenal"
          title="AI, Data & Cloud"
          highlight="Capabilities"
          theme="emerald"
          subtitle="A collection of my technical skills and expertise honed through various projects and experiences."
        />

        {/* Infinite Dual-Row Skill Marquee */}
        <div className="relative mb-14 overflow-hidden rounded-2xl border border-emerald-400/15 bg-white/[0.015] py-5 marquee-track">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-obsidian-950 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-obsidian-950 to-transparent z-10" />

          {/* Row 1 */}
          <div className="flex w-max animate-marquee-left gap-3 mb-3">
            {[...rowOne, ...rowOne].map((skill, idx) => (
              <div
                key={`r1-${skill.name}-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-obsidian-900/90 border border-emerald-400/15 shrink-0"
              >
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="w-5 h-5 object-contain"
                />
                <span className="text-xs font-mono text-slate-200 whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex w-max animate-marquee-right gap-3">
            {[...rowTwo, ...rowTwo].map((skill, idx) => (
              <div
                key={`r2-${skill.name}-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-obsidian-900/90 border border-cyan-400/15 shrink-0"
              >
                <img
                  src={skill.logo}
                  alt={skill.name}
                  className="w-5 h-5 object-contain"
                />
                <span className="text-xs font-mono text-slate-200 whitespace-nowrap">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
              selectedCategory === "all"
                ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-obsidian-950 font-semibold shadow-[0_0_26px_rgba(16,185,129,0.4)]"
                : "glass-panel text-slate-300 hover:text-white"
            }`}
          >
            All Domains
          </button>
          {SKILLS_INFO.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition ${
                selectedCategory === cat.id
                  ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-obsidian-950 font-semibold shadow-[0_0_26px_rgba(16,185,129,0.4)]"
                  : "glass-panel text-slate-300 hover:text-white"
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Color-Coded Bento Grid of Skill Categories */}
        <motion.div
          layout
          className={`grid gap-6 ${
            selectedCategory === "all"
              ? "grid-cols-1 md:grid-cols-2"
              : "grid-cols-1 max-w-3xl mx-auto"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const ct =
                CATEGORY_THEMES[category.id] || CATEGORY_THEMES["ai-ml"];
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <SpotlightCard
                    spotlightColor={ct.spotlight}
                    className="p-6 sm:p-8 h-full relative"
                  >
                    {/* Top Chromatic Accent Line */}
                    <div
                      className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${ct.topBar} opacity-80`}
                    />

                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {category.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 mt-1">
                          {category.subtitle}
                        </p>
                      </div>
                      <span
                        className={`font-mono text-xs px-2.5 py-1 rounded-full border shrink-0 ${ct.badge}`}
                      >
                        {category.skills.length} tools
                      </span>
                    </div>

                    <div className="grid grid-cols-2 xl:grid-cols-3 gap-2.5">
                      {category.skills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          whileHover={{ y: -3, scale: 1.03 }}
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 22,
                          }}
                          className={`group flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-obsidian-950/75 border border-white/[0.07] transition-colors ${ct.pillHover}`}
                        >
                          <div className="w-7 h-7 rounded-lg bg-white/[0.05] p-1 flex items-center justify-center shrink-0">
                            <img
                              src={skill.logo}
                              alt={`${skill.name} logo`}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <span className="text-xs sm:text-[13px] font-medium text-slate-200 group-hover:text-white truncate">
                            {skill.name}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
