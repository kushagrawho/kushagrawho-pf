"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 });

  useEffect(() => {
    // Only enable on fine pointer devices (desktop)
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);

    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'a, button, input, textarea, [role="button"], [data-cursor="pointer"]'
        )
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mouseover", onOver, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mouseover", onOver);
    };
  }, [mouseX, mouseY]);

  if (!visible) return null;

  return (
    <>
      {/* Outer neural halo */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[90] pointer-events-none hidden md:block rounded-full border border-violet-400/50 mix-blend-screen"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovering ? 46 : 28,
          height: hovering ? 46 : 28,
          borderColor: hovering
            ? "rgba(34, 211, 238, 0.85)"
            : "rgba(139, 92, 246, 0.5)",
          backgroundColor: hovering
            ? "rgba(34, 211, 238, 0.08)"
            : "rgba(139, 92, 246, 0.02)",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
      {/* Precision center dot */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 z-[91] pointer-events-none hidden md:block w-1.5 h-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#22d3ee]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
