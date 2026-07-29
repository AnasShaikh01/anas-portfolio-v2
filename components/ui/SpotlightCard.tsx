"use client";

import { useRef, useState } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
}

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(201, 168, 106, 0.10)", 
  spotlightSize = 500, 
  ...props 
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;

    const rect = divRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    divRef.current.style.setProperty("--x", `${x}px`);
    divRef.current.style.setProperty("--y", `${y}px`);
  };

  const handleMouseEnter = () => setOpacity(1);
  const handleMouseLeave = () => setOpacity(0);

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0B] transition-all duration-300 hover:border-[#C9A86A]/30 ${className}`}
      // 1. Initialized CSS variables to perfectly center the initial hidden glow
      style={{
        "--x": "50%",
        "--y": "50%",
      } as React.CSSProperties}
      {...props}
    >
      {/* Dynamic Radial Gradient Overlay */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-700"
        style={{
          opacity,
          background: `radial-gradient(${spotlightSize}px circle at var(--x) var(--y), ${spotlightColor}, transparent 70%)`,
          // 2 & 3. Removed mix-blend-mode and corrected willChange
          willChange: "opacity", 
        }}
      />
      
      {/* Content wrapper */}
      <div className="relative z-10 h-full w-full">
        {children}
      </div>
    </div>
  );
}