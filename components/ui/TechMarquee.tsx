"use client";

import { FaReact, FaPython, FaDocker } from "react-icons/fa";
import { 
  SiNextdotjs, 
  SiFastapi, 
  SiTypescript, 
  SiTailwindcss, 
  SiSupabase,
  SiRedis,
  SiPostgresql
} from "react-icons/si";
import { PiGraph } from "react-icons/pi"; // 1. Swapped to a proper workflow/graph icon

const TECH_STACK = [
  { name: "React", icon: FaReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Docker", icon: FaDocker, color: "#2496ED" },
  { name: "LangGraph", icon: PiGraph, color: "#339933" }, // 1. Implemented
  { name: "Python", icon: FaPython, color: "#3776AB" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
  { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
];

export default function TechMarquee() {
  const duplicatedStack = [...TECH_STACK, ...TECH_STACK];

  return (
    <section aria-label="Technology Stack" className="relative flex w-full flex-col items-center overflow-hidden border-b border-white/10 bg-[#0A0A0B] py-10">
      
      {/* 3. Updated Section Label */}
      <p className="mb-4 text-xs font-semibold tracking-widest text-[#C9A86A]/80">
        CURRENT STACK
      </p>

      <div className="flex w-full overflow-hidden">
        <div className="flex w-max min-w-full shrink-0 animate-marquee-infinite items-center gap-4 px-4">
          {duplicatedStack.map((tech, index) => (
            <TechPill 
              key={`${tech.name}-${index}`} 
              tech={tech} 
              index={index} 
            />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#0A0A0B] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#0A0A0B] to-transparent" />
    </section>
  );
}

function TechPill({ tech, index }: { tech: typeof TECH_STACK[0]; index: number }) {
  return (
    <div
      style={{ 
        animationDelay: `${index * 0.2}s`,
        // 11. Maintained CSS variable injection
        "--brand-color": tech.color 
      } as React.CSSProperties}
      className="animate-float-pill shrink-0" 
    >
      <div 
        className="
          group/pill flex cursor-default items-center gap-2 rounded-full 
          border border-white/5 bg-white/[0.03] px-4 py-2 
          text-sm font-medium text-[#D4D4D8] backdrop-blur-md 
          transition-all duration-300 
          hover:border-[#C9A86A]/25 hover:bg-[#C9A86A]/[0.03] hover:shadow-[0_8px_30px_rgba(201,168,106,0.08)] hover:text-[#F8F8F8]
          shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_10px_30px_rgba(0,0,0,0.2)]
        "
      >
        <tech.icon 
          // 12. Added the 200ms scale(1.1) and rotate(12deg) tactile hover effect
          className="h-4 w-4 text-white/40 transition-all duration-200 group-hover/pill:scale-110 group-hover/pill:rotate-12 group-hover/pill:text-[var(--brand-color)]" 
        />
        {tech.name}
      </div>
    </div>
  );
}