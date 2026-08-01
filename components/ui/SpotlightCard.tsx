"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tilt?: boolean; // <-- This fixes the TypeScript error
};

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(201,168,106,0.15)", 
  tilt = false,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Spotlight Physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Strict Tilt Physics (Max 5 degrees)
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 150, damping: 20 });
  const springY = useSpring(tiltY, { stiffness: 150, damping: 20 });

  const rotateX = useMotionTemplate`${springX}deg`;
  const rotateY = useMotionTemplate`${springY}deg`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Update Spotlight
    mouseX.set(x);
    mouseY.set(y);

    // Update Tilt (Mapping mouse position to -5deg to 5deg)
    if (tilt) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      tiltX.set(((y - centerY) / centerY) * -5); // Inverted for natural physics
      tiltY.set(((x - centerX) / centerX) * 5);
    }
  }

  function handleMouseLeave() {
    setIsHovered(false);
    if (tilt) {
      tiltX.set(0);
      tiltY.set(0);
    }
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={
        tilt
          ? { rotateX, rotateY, perspective: 1000, transformStyle: "preserve-3d" }
          : {}
      }
      className={`relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.02] backdrop-blur-md transition-colors duration-500 hover:border-white/20 ${className}`}
    >
      {/* Dynamic Cursor Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px z-0 opacity-0 transition-opacity duration-500 ease-out"
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 40%)`,
        }}
      />

      {/* Content Layer */}
      <div
        className="relative z-10 h-full w-full"
        style={tilt ? { transform: "translateZ(20px)" } : {}}
      >
        {children}
      </div>
    </motion.div>
  );
}