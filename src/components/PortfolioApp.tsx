"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useSpring } from "framer-motion";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import CommandPalette from "@/components/ui/CommandPalette";
import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";
import FooterSection from "@/components/sections/FooterSection";

const NeuralCanvas = dynamic(
  () => import("@/components/three/NeuralCanvas"),
  { ssr: false }
);

export default function PortfolioApp() {
  const [commandOpen, setCommandOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <SmoothScrollProvider>
      <div className="relative min-h-screen bg-obsidian-950 text-slate-50 overflow-x-clip">
        {/* Top Scroll Progress Laser */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-violet-500 via-fuchsia-400 to-cyan-400 origin-left z-[80] shadow-[0_0_12px_rgba(34,211,238,0.85)]"
        />

        {/* Subtle Architectural Grid + Film Grain */}
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 neural-grid opacity-70 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 noise-overlay opacity-[0.03] pointer-events-none"
        />

        {/* Real-Time Three.js Interactive Neural Core & Synaptic Network */}
        <NeuralCanvas />

        {/* Desktop Custom Magnetic Halo Cursor */}
        <CustomCursor />

        {/* Command Palette (Ctrl+K / Cmd+K) */}
        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
        />

        {/* Floating Glassmorphic Navigation */}
        <Navbar onOpenCommand={() => setCommandOpen(true)} />

        {/* Main Portfolio Flow */}
        <main className="relative z-10">
          <HeroSection />
          <SkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <FooterSection />
      </div>
    </SmoothScrollProvider>
  );
}
