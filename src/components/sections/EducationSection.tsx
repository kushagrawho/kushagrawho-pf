"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, Calendar } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";

export default function EducationSection() {
  return (
    <section
      id="education"
      className="relative py-28 scroll-mt-16 px-5 sm:px-8 lg:px-12"
    >
      {/* Royal Sapphire Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-28 left-1/4 w-[440px] h-[340px] rounded-full bg-sky-500/10 blur-[140px]"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeading
          index="04"
          eyebrow="Academic Foundation"
          title="Education &"
          highlight="Credentials"
          theme="sapphire"
          subtitle="My education has been a journey of learning and development. Here are the details of my academic background."
        />

        <div className="space-y-6">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: idx * 0.1 }}
            >
              <SpotlightCard
                className="p-6 sm:p-8 relative"
                spotlightColor="rgba(56, 189, 248, 0.2)"
              >
                <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-sky-400 via-blue-500 to-indigo-500 opacity-80" />

                <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">
                  <div className="flex items-start gap-4 sm:gap-5">
                    <div className="w-16 h-16 sm:w-20 sm:h-16 rounded-2xl bg-white p-1.5 overflow-hidden shrink-0 shadow-lg ring-1 ring-sky-300/30">
                      <img
                        src={edu.img}
                        alt={edu.school}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 text-sky-300 font-mono text-xs uppercase tracking-wider mb-1">
                        <GraduationCap className="w-4 h-4" />
                        <span>{edu.school}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-snug">
                        {edu.degree}
                      </h3>
                    </div>
                  </div>

                  {/* Date & Grade Badges */}
                  <div className="flex flex-wrap md:flex-col items-start md:items-end gap-2 shrink-0">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500/20 to-indigo-500/20 border border-sky-400/35 font-mono text-xs font-semibold text-sky-200">
                      <Award className="w-3.5 h-3.5 text-sky-300" />
                      Grade: {edu.grade}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-mono text-xs text-slate-400">
                      <Calendar className="w-3 h-3 text-indigo-400" />
                      {edu.date}
                    </span>
                  </div>
                </div>

                <p className="mt-5 pt-5 border-t border-white/[0.06] text-sm sm:text-base text-slate-400 leading-relaxed">
                  {edu.desc}
                </p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
