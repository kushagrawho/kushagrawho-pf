"use client";

import { motion } from "framer-motion";

export type SectionTheme =
  | "neural"
  | "emerald"
  | "amber"
  | "fuchsia"
  | "sapphire"
  | "coral";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  highlight?: string;
  subtitle: string;
  align?: "left" | "center";
  theme?: SectionTheme;
}

const THEME_STYLES: Record<
  SectionTheme,
  {
    pill: string;
    indexColor: string;
    dotColor: string;
    eyebrowColor: string;
    gradientClass: string;
  }
> = {
  neural: {
    pill: "border-cyan-400/30 bg-cyan-500/10",
    indexColor: "text-amber-300",
    dotColor: "bg-cyan-400",
    eyebrowColor: "text-cyan-200",
    gradientClass: "text-gradient-neural",
  },
  emerald: {
    pill: "border-emerald-400/30 bg-emerald-500/10",
    indexColor: "text-teal-300",
    dotColor: "bg-emerald-400",
    eyebrowColor: "text-emerald-200",
    gradientClass: "text-gradient-emerald",
  },
  amber: {
    pill: "border-amber-400/30 bg-amber-500/10",
    indexColor: "text-rose-300",
    dotColor: "bg-amber-400",
    eyebrowColor: "text-amber-200",
    gradientClass: "text-gradient-amber",
  },
  fuchsia: {
    pill: "border-pink-400/30 bg-pink-500/10",
    indexColor: "text-sky-300",
    dotColor: "bg-pink-400",
    eyebrowColor: "text-pink-200",
    gradientClass: "text-gradient-fuchsia",
  },
  sapphire: {
    pill: "border-sky-400/30 bg-sky-500/10",
    indexColor: "text-indigo-300",
    dotColor: "bg-sky-400",
    eyebrowColor: "text-sky-200",
    gradientClass: "text-gradient-sapphire",
  },
  coral: {
    pill: "border-rose-400/30 bg-rose-500/10",
    indexColor: "text-amber-300",
    dotColor: "bg-rose-400",
    eyebrowColor: "text-rose-200",
    gradientClass: "text-gradient-coral",
  },
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "center",
  theme = "neural",
}: SectionHeadingProps) {
  const centered = align === "center";
  const styles = THEME_STYLES[theme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={centered ? "text-center max-w-3xl mx-auto mb-16" : "max-w-3xl mb-16"}
    >
      <div
        className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border backdrop-blur-md mb-5 ${
          styles.pill
        } ${centered ? "mx-auto" : ""}`}
      >
        <span
          className={`font-mono text-[11px] font-semibold tracking-widest ${styles.indexColor}`}
        >
          {index}
        </span>
        <span className={`w-1.5 h-1.5 rounded-full ${styles.dotColor}`} />
        <span
          className={`font-mono text-[11px] uppercase tracking-[0.2em] ${styles.eyebrowColor}`}
        >
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.12]">
        {title}{" "}
        {highlight && <span className={styles.gradientClass}>{highlight}</span>}
      </h2>

      <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
        {subtitle}
      </p>
    </motion.div>
  );
}
