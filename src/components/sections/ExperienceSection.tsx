"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

export default function ExperienceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });

  const beamScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-28 scroll-mt-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Solar Amber & Rose Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-32 left-1/5 w-[440px] h-[360px] rounded-full bg-amber-500/10 blur-[140px]"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          index="02"
          eyebrow="Career Trajectory"
          title="Industry"
          highlight="Experience"
          theme="amber"
          subtitle="A collection of my work experience and the roles I have taken in various organizations."
        />

        {/* Animated Molten-Gold-to-Coral Neural Beam Timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-12 space-y-10">
          <div className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-white/10" />
          <motion.div
            style={{ scaleY: beamScaleY, originY: 0 }}
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-amber-400 via-orange-500 to-rose-500 shadow-[0_0_18px_rgba(245,158,11,0.85)]"
          />

          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: idx * 0.12 }}
              className="relative"
            >
              {/* Timeline Node Checkpoint */}
              <div className="absolute -left-6 sm:-left-12 top-8 flex items-center justify-center">
                <span className="relative flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-obsidian-950 border-2 border-amber-400 shadow-[0_0_18px_rgba(245,158,11,0.8)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
                </span>
              </div>

              <SpotlightCard
                className="p-6 sm:p-8 relative"
                spotlightColor={
                  idx === 0
                    ? "rgba(245, 158, 11, 0.2)"
                    : "rgba(244, 63, 94, 0.2)"
                }
              >
                <div
                  className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${
                    idx === 0
                      ? "from-amber-400 via-orange-500 to-rose-500"
                      : "from-rose-400 via-pink-500 to-amber-400"
                  } opacity-80`}
                />

                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 overflow-hidden shrink-0 shadow-lg ring-1 ring-amber-300/30">
                      <img
                        src={exp.img}
                        alt={exp.company}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-amber-400" />
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-amber-300 mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start sm:self-center px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/25 font-mono text-xs text-amber-200">
                    <Calendar className="w-3.5 h-3.5 text-amber-400" />
                    <span>{exp.date}</span>
                  </div>
                </div>

                {/* Original Description */}
                <p className="mt-6 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {exp.desc}
                </p>

                {/* Key Deliverables */}
                <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {exp.highlights.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                    >
                      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Skill Tags */}
                <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-amber-500/10 text-amber-200 border border-amber-400/25"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
