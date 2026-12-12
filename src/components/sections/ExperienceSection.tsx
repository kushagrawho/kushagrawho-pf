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
    <section id="experience" className="relative py-28 scroll-mt-16 px-5 sm:px-8 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          index="02"
          eyebrow="Career Trajectory"
          title="Industry"
          highlight="Experience"
          subtitle="A collection of my work experience and the roles I have taken in various organizations."
        />

        {/* Animated Neural Beam Timeline */}
        <div ref={containerRef} className="relative pl-6 sm:pl-12 space-y-10">
          {/* Static track */}
          <div className="absolute left-2 sm:left-4 top-2 bottom-2 w-px bg-white/10" />
          {/* Scroll-driven glowing energy beam */}
          <motion.div
            style={{ scaleY: beamScaleY, originY: 0 }}
            className="absolute left-2 sm:left-4 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-gradient-to-b from-violet-500 via-cyan-400 to-purple-500 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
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
                <span className="relative flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-obsidian-950 border-2 border-cyan-400 shadow-[0_0_18px_rgba(34,211,238,0.75)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                </span>
              </div>

              <SpotlightCard
                className="p-6 sm:p-8"
                spotlightColor="rgba(34, 211, 238, 0.16)"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-1.5 overflow-hidden shrink-0 shadow-lg ring-1 ring-white/20">
                      <img
                        src={exp.img}
                        alt={exp.company}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-violet-400" />
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                          {exp.role}
                        </h3>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-cyan-300 mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 self-start sm:self-center px-3.5 py-1.5 rounded-full bg-white/[0.05] border border-white/10 font-mono text-xs text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-violet-400" />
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
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-400"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Skill Tags */}
                <div className="mt-6 pt-5 border-t border-white/[0.06] flex flex-wrap gap-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-violet-500/10 text-violet-200 border border-violet-400/25"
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
