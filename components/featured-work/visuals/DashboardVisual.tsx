"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import type { Project } from "../projects";

export default function DashboardTeaser({ project }: { project: Project }) {
  const count = useMotionValue(21000);
  const roundedValue = useTransform(count, (latest) => 
    `₹${Math.round(latest).toLocaleString('en-IN')}`
  );

  useEffect(() => {
    // Animates exactly ONCE on mount with a premium easing curve. No looping or bouncing.
    const controls = animate(count, 31400, { 
      duration: 2, 
      ease: [0.16, 1, 0.3, 1], 
      delay: 0.3 
    });
    
    return () => controls.stop();
  }, [count]);

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#050505] p-6 select-none font-sans">
      
      {/* Rock-solid, static container. Zero movement or vibration. */}
      <div className="flex w-full max-w-[220px] flex-col items-center rounded-2xl border border-white/10 bg-[#0A0A0C] p-6 shadow-2xl">
        <h4 className="text-base font-semibold text-white/90">iPhone 14 Pro</h4>
        <span className="mt-1 text-[11px] text-white/40 tracking-wide">Excellent Condition</span>
        
        <div className="my-5 h-[1px] w-12 bg-white/10" />
        
        <span className="mb-1 font-mono text-[10px] uppercase tracking-widest text-white/30">
          Estimated Resale
        </span>
        
        {/* Only the text ticks up */}
        <motion.div 
          className="font-syne text-3xl font-bold tracking-tight"
          style={{ color: project.theme.accent }}
        >
          {roundedValue}
        </motion.div>
      </div>

    </div>
  );
}