"use client";

import { motion } from "framer-motion";
import type { Project } from "../projects";
import { FileText, Briefcase } from "lucide-react";

export default function ResumeTeaser({ project }: { project: Project }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#050505] p-6 select-none font-mono">
      <div className="relative flex w-full max-w-[320px] items-center justify-between">
        
        {/* Connection Line */}
        <div className="absolute left-10 right-10 top-[24px] h-[1px] bg-white/5 z-0" />

        {/* 1. Resume */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0A0A0C] shadow-xl">
            <FileText size={16} className="text-white/50" />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-white/50">Resume</span>
        </div>

        {/* 2. Semantic Embedding Space (Sequential Vector Processing) */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="relative flex h-14 w-28 overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0C] shadow-2xl">
            
            {/* Cascading Ripple Effect */}
            <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="h-1 w-full rounded-full bg-white/20"
                  animate={{ opacity: [0.15, 0.7, 0.15] }}
                  transition={{ 
                    duration: 3, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    delay: i * 0.4 
                  }}
                />
              ))}
            </div>

          </div>
          
          <div className="flex flex-col items-center">
            <span className="text-[10px] uppercase tracking-widest text-white/50">Embedding</span>
            <span className="mt-1 font-syne text-sm font-bold" style={{ color: project.theme.accent }}>73% Match</span>
          </div>
        </div>

        {/* 3. Job Description */}
        <div className="relative z-10 flex flex-col items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0A0A0C] shadow-xl">
            <Briefcase size={16} className="text-white/50" />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-white/50">Target JD</span>
        </div>

      </div>
    </div>
  );
}