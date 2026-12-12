"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowDownRight,
  Download,
  Sparkles,
  Cpu,
  Layers,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import MagneticButton from "@/components/ui/MagneticButton";

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  // 3D holographic card tilt physics
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-14, 14]), {
    stiffness: 200,
    damping: 22,
  });

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleCardMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Ambient volumetric light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/4 w-[520px] h-[520px] rounded-full bg-violet-600/15 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-1/4 w-[420px] h-[420px] rounded-full bg-cyan-500/12 blur-[130px]"
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Live Telemetry Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel mb-6"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-slate-300">
              System Online // Available for AI &amp; ML Roles
            </span>
          </motion.div>

          {/* Greeting + Name */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-mono text-sm sm:text-base text-cyan-300 tracking-wide mb-2"
          >
            Hi, I am
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.03] text-white"
          >
            {PROFILE.firstName}{" "}
            <span className="text-gradient-neural">{PROFILE.lastName}</span>
          </motion.h1>

          {/* Animated Kinetic Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-5 flex items-center justify-center lg:justify-start gap-2.5 text-xl sm:text-2xl md:text-3xl font-display font-semibold"
          >
            <span className="text-slate-300">I am a</span>
            <div className="relative h-9 sm:h-10 overflow-hidden inline-flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PROFILE.roles[roleIndex]}
                  initial={{ y: 28, opacity: 0, filter: "blur(6px)" }}
                  animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                  exit={{ y: -28, opacity: 0, filter: "blur(6px)" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent"
                >
                  {PROFILE.roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Original About Me Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-6 text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto lg:mx-0"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Primary & Secondary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4"
          >
            <MagneticButton
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-violet-600 via-purple-600 to-cyan-500 shadow-[0_0_35px_rgba(139,92,246,0.45)] hover:shadow-[0_0_50px_rgba(34,211,238,0.5)] transition-shadow duration-300"
            >
              <span className="relative z-10 flex items-center gap-2.5">
                <Download className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                <span>DOWNLOAD CV</span>
              </span>
            </MagneticButton>

            <MagneticButton
              onClick={() =>
                document
                  .getElementById("work")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-200 glass-panel hover:border-cyan-400/40 hover:text-white transition flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-4 h-4 text-cyan-400" />
            </MagneticButton>
          </motion.div>

          {/* Telemetry Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0"
          >
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                8.73
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
                VIT Chennai CGPA
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                35+
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
                AI &amp; Cloud Tools
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                92+
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
                Nifty Firms Modeled
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Holographic 3D Portrait Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex justify-center"
        >
          <div
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{ perspective: 1100 }}
            className="relative w-72 h-72 sm:w-96 sm:h-96 flex items-center justify-center"
          >
            {/* Outer Animated Orbital Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-violet-500/30 animate-spin-slow" />
            <div className="absolute -inset-4 rounded-full border border-cyan-400/15 animate-spin-reverse-slow" />

            {/* Glow Aura Behind Portrait */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-tr from-violet-600/40 via-fuchsia-500/25 to-cyan-400/35 blur-3xl animate-pulse-glow" />

            {/* Interactive 3D Tilting Portrait Frame */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full p-[3px] bg-gradient-to-br from-violet-500 via-cyan-400 to-purple-600 shadow-[0_20px_70px_rgba(139,92,246,0.45)]"
            >
              <div className="relative w-full h-full rounded-full overflow-hidden bg-obsidian-900">
                <img
                  src={PROFILE.profileImage}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover scale-[1.03]"
                />
                {/* Subtle holographic glass sheen */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-violet-600/15 via-transparent to-cyan-400/15" />
              </div>

              {/* Floating Telemetry Chips in 3D Z-space */}
              <div
                style={{ transform: "translateZ(40px)" }}
                className="hidden sm:flex absolute -left-8 top-10 items-center gap-2 px-3.5 py-2 rounded-xl bg-obsidian-900/90 backdrop-blur-xl border border-violet-400/35 shadow-xl"
              >
                <Cpu className="w-4 h-4 text-violet-400" />
                <span className="font-mono text-xs text-slate-200">
                  LLMs • RAG • Agents
                </span>
              </div>

              <div
                style={{ transform: "translateZ(48px)" }}
                className="hidden sm:flex absolute -right-6 bottom-12 items-center gap-2 px-3.5 py-2 rounded-xl bg-obsidian-900/90 backdrop-blur-xl border border-cyan-400/35 shadow-xl"
              >
                <Layers className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs text-slate-200">
                  PyTorch • FastAPI
                </span>
              </div>

              <div
                style={{ transform: "translateZ(35px)" }}
                className="hidden sm:flex absolute left-8 -bottom-3 items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian-900/95 border border-white/15 shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span className="font-mono text-[11px] text-slate-300">
                  Production ML
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2 text-xs font-mono text-slate-500"
      >
        <Terminal className="w-3.5 h-3.5 text-violet-400" />
        <span>SCROLL TO EXPLORE NEURAL STACK</span>
      </motion.div>
    </section>
  );
}
