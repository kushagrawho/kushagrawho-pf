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
  User,
  Wand2,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import MagneticButton from "@/components/ui/MagneticButton";

// Floating animated synaptic sparks orbiting the 3D character's hands
const HAND_SPARKS = [
  { x: "38%", y: "66%", color: "#fbbf24", delay: 0, duration: 2.6 },
  { x: "49%", y: "58%", color: "#22d3ee", delay: 0.4, duration: 2.9 },
  { x: "59%", y: "68%", color: "#ec4899", delay: 0.8, duration: 2.5 },
  { x: "44%", y: "76%", color: "#34d399", delay: 1.1, duration: 3.1 },
  { x: "55%", y: "74%", color: "#a855f7", delay: 0.6, duration: 2.7 },
  { x: "50%", y: "67%", color: "#fde68a", delay: 0.2, duration: 2.3 },
];

export default function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"3d" | "photo">("3d");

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
      {/* Multi-Chromatic Ambient Volumetric Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/5 w-[480px] h-[480px] rounded-full bg-cyan-500/12 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-1/5 w-[440px] h-[440px] rounded-full bg-amber-500/10 blur-[145px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/3 w-[360px] h-[360px] rounded-full bg-fuchsia-500/10 blur-[140px]"
      />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 text-center lg:text-left">
          {/* Live Telemetry Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border-emerald-400/25 mb-6"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.16em] uppercase text-slate-200">
              System Online // Available for AI &amp; ML Roles
            </span>
          </motion.div>

          {/* Greeting + Name */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="font-mono text-sm sm:text-base text-amber-300 tracking-wide mb-2"
          >
            Hi, I am
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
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
                  className="inline-block bg-gradient-to-r from-cyan-300 via-amber-300 to-pink-400 bg-clip-text text-transparent"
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
            className="mt-6 text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-2xl mx-auto lg:mx-0"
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
              className="group relative overflow-hidden rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-amber-500 shadow-[0_0_35px_rgba(236,72,153,0.4)] hover:shadow-[0_0_50px_rgba(245,158,11,0.5)] transition-shadow duration-300"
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
              className="rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold text-slate-200 glass-panel hover:border-cyan-400/45 hover:text-white transition flex items-center gap-2"
            >
              <span>Explore Projects</span>
              <ArrowDownRight className="w-4 h-4 text-cyan-400" />
            </MagneticButton>
          </motion.div>

          {/* Multi-Colored Telemetry Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mt-10 pt-8 border-t border-white/[0.08] grid grid-cols-3 gap-4 max-w-xl mx-auto lg:mx-0"
          >
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-cyan-300">
                8.73
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
                VIT Chennai CGPA
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-amber-300">
                35+
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
                AI &amp; Cloud Tools
              </p>
            </div>
            <div>
              <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-300">
                92+
              </p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mt-0.5">
                Nifty Firms Modeled
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive 3D Animated Avatar + Holographic Neural Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col items-center"
        >
          <div
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            style={{ perspective: 1200 }}
            className="relative w-80 h-80 sm:w-[410px] sm:h-[410px] flex items-center justify-center"
          >
            {/* Outer Animated Multi-Color Orbital Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-cyan-400/30 animate-spin-slow" />
            <div className="absolute -inset-3 rounded-full border border-amber-400/20 animate-spin-reverse-slow" />

            {/* Multi-Chromatic Aura Behind 3D Avatar */}
            <div className="absolute inset-6 rounded-full bg-gradient-to-tr from-cyan-500/35 via-fuchsia-500/25 to-amber-400/35 blur-3xl animate-pulse-glow" />

            {/* Interactive 3D Tilting & Floating Character Card */}
            <motion.div
              style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-72 h-72 sm:w-[356px] sm:h-[356px] rounded-[2.25rem] p-[2.5px] bg-gradient-to-br from-cyan-400 via-fuchsia-500 to-amber-400 shadow-[0_24px_80px_rgba(34,211,238,0.28),0_0_60px_rgba(245,158,11,0.18)]"
            >
              <div className="relative w-full h-full rounded-[2.1rem] overflow-hidden bg-obsidian-950">
                <AnimatePresence mode="wait">
                  {viewMode === "3d" ? (
                    <motion.div
                      key="3d-avatar"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4 }}
                      className="relative w-full h-full"
                    >
                      <img
                        src={PROFILE.avatar3D}
                        alt={`${PROFILE.name} 3D AI Engineer playing with neural network`}
                        className="w-full h-full object-cover"
                      />

                      {/* Live Animated Holographic Neural Sparks & Energy Pulse over the Hands */}
                      <div className="pointer-events-none absolute inset-0">
                        {/* Subtle radial pulse right over the neural hologram */}
                        <motion.div
                          animate={{
                            scale: [0.92, 1.15, 0.92],
                            opacity: [0.35, 0.72, 0.35],
                          }}
                          transition={{
                            duration: 3.2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-gradient-to-tr from-cyan-400/30 via-amber-300/25 to-fuchsia-400/30 blur-2xl mix-blend-screen"
                        />

                        {/* Orbiting animated synaptic particles */}
                        {HAND_SPARKS.map((spark, i) => (
                          <motion.span
                            key={i}
                            style={{
                              left: spark.x,
                              top: spark.y,
                              backgroundColor: spark.color,
                              boxShadow: `0 0 14px 3px ${spark.color}`,
                            }}
                            animate={{
                              y: [0, -14, 4, 0],
                              x: [0, i % 2 === 0 ? 8 : -8, 0],
                              scale: [0.7, 1.35, 0.7],
                              opacity: [0.45, 1, 0.45],
                            }}
                            transition={{
                              duration: spark.duration,
                              delay: spark.delay,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="absolute w-2 h-2 rounded-full mix-blend-screen"
                          />
                        ))}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="real-photo"
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.4 }}
                      className="relative w-full h-full"
                    >
                      <img
                        src={PROFILE.profileImage}
                        alt={PROFILE.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-cyan-500/15 via-transparent to-amber-400/15" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Subtle Vignette */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-obsidian-950/75 to-transparent" />
              </div>

              {/* Floating Multi-Color 3D Telemetry Chips */}
              <div
                style={{ transform: "translateZ(42px)" }}
                className="hidden sm:flex absolute -left-8 top-8 items-center gap-2 px-3.5 py-2 rounded-xl bg-obsidian-900/90 backdrop-blur-xl border border-cyan-400/40 shadow-xl"
              >
                <Cpu className="w-4 h-4 text-cyan-400" />
                <span className="font-mono text-xs text-cyan-100">
                  LLMs • RAG • Agents
                </span>
              </div>

              <div
                style={{ transform: "translateZ(48px)" }}
                className="hidden sm:flex absolute -right-7 bottom-12 items-center gap-2 px-3.5 py-2 rounded-xl bg-obsidian-900/90 backdrop-blur-xl border border-amber-400/40 shadow-xl"
              >
                <Layers className="w-4 h-4 text-amber-400" />
                <span className="font-mono text-xs text-amber-100">
                  PyTorch • FastAPI
                </span>
              </div>

              <div
                style={{ transform: "translateZ(36px)" }}
                className="hidden sm:flex absolute left-6 -bottom-3 items-center gap-1.5 px-3 py-1.5 rounded-full bg-obsidian-900/95 border border-emerald-400/35 shadow-lg"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono text-[11px] text-emerald-200">
                  Live Neural Core
                </span>
              </div>
            </motion.div>
          </div>

          {/* Interactive Avatar Switcher Pill (3D Neural Avatar <-> Original Photo) */}
          <div className="mt-7 inline-flex items-center p-1 rounded-full glass-panel border border-white/10">
            <button
              onClick={() => setViewMode("3d")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition ${
                viewMode === "3d"
                  ? "bg-gradient-to-r from-cyan-500 to-indigo-500 text-white font-semibold shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Wand2 className="w-3.5 h-3.5" />
              <span>3D Neural Avatar</span>
            </button>
            <button
              onClick={() => setViewMode("photo")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono transition ${
                viewMode === "photo"
                  ? "bg-gradient-to-r from-amber-500 to-rose-500 text-white font-semibold shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <User className="w-3.5 h-3.5" />
              <span>Original Photo</span>
            </button>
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
        <Terminal className="w-3.5 h-3.5 text-cyan-400" />
        <span>SCROLL TO EXPLORE NEURAL STACK</span>
      </motion.div>
    </section>
  );
}
