"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  align?: "left" | "center";
}

export default function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? "text-center max-w-3xl mx-auto mb-16" : "max-w-3xl mb-16"}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 backdrop-blur-md mb-5 ${
          centered ? "mx-auto" : ""
        }`}
      >
        <span className="font-mono text-[11px] font-semibold tracking-widest text-cyan-300">
          {index}
        </span>
        <span className="w-1 h-1 rounded-full bg-violet-400" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-violet-200">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}{" "}
        {highlight && <span className="text-gradient-neural">{highlight}</span>}
      </h2>

      <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
}
