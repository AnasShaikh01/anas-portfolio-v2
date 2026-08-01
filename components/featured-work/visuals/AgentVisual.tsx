"use client";

import type { Project } from "../projects";
import { BrainCircuit, Code2, Database, Globe, ShieldCheck } from "lucide-react";

export default function AgentTeaser({ project }: { project: Project }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#050505] p-6 select-none font-mono">
      
      {/* Strict coordinate box for perfect SVG alignment */}
      <div className="relative h-[200px] w-[300px]">
        
        <svg className="absolute inset-0 h-full w-full overflow-visible pointer-events-none" style={{ zIndex: 0 }}>
          <defs>
            {/* Elegant arrowhead markers */}
            <marker id="arrow-forward" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="rgba(255,255,255,0.2)" />
            </marker>
            <marker id="arrow-loop" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M 0 1 L 8 5 L 0 9 z" fill={project.theme.accent} opacity="0.4" />
            </marker>
          </defs>

          {/* Direct Connection: Planner (x:40) to Executors (x:150) */}
          <path d="M 68 100 L 92 100" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow-forward)" />
          
          {/* Direct Connection: Executors (x:150) to Verifier (x:260) */}
          <path d="M 208 100 L 232 100" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow-forward)" />

          {/* Reflection Loop (Verifier back to Planner) */}
          <path 
            d="M 260 135 C 260 195, 40 195, 40 135" 
            stroke={project.theme.accent} 
            strokeOpacity="0.4"
            strokeWidth="1.5" 
            strokeDasharray="4 4" 
            fill="none" 
            markerEnd="url(#arrow-loop)"
          />
        </svg>

        {/* 1. PLANNER */}
        <div className="absolute left-[40px] top-[100px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2">
          <div 
            className="flex h-12 w-12 items-center justify-center rounded-xl border bg-[#0A0A0C] shadow-lg"
            style={{ borderColor: `${project.theme.accent}40`, color: project.theme.accent }}
          >
            <BrainCircuit size={20} />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-white/50">Planner</span>
        </div>

        {/* 2. EXECUTORS */}
        <div className="absolute left-[150px] top-[100px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col gap-1.5 rounded-xl border border-white/5 bg-[#0A0A0C] p-2 shadow-xl backdrop-blur-md">
          <div className="flex w-24 items-center gap-2 rounded border border-white/5 bg-white/[0.02] px-2 py-1 text-white/70">
            <Code2 size={10} /> <span className="text-[9px] tracking-wide">Code</span>
          </div>
          <div className="flex w-24 items-center gap-2 rounded border border-white/5 bg-white/[0.02] px-2 py-1 text-white/70">
            <Database size={10} /> <span className="text-[9px] tracking-wide">Memory</span>
          </div>
          <div className="flex w-24 items-center gap-2 rounded border border-white/5 bg-white/[0.02] px-2 py-1 text-white/70">
            <Globe size={10} /> <span className="text-[9px] tracking-wide">Research</span>
          </div>
        </div>

        {/* 3. VERIFIER */}
        <div className="absolute left-[260px] top-[100px] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center gap-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#0A0A0C] text-white/70 shadow-lg">
            <ShieldCheck size={20} />
          </div>
          <span className="text-[10px] uppercase tracking-widest text-white/50">Verifier</span>
        </div>

        {/* REFLECTION LOOP TEXT */}
        <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 z-10">
          <span className="text-[9px] uppercase tracking-widest text-white/30">Reflection Loop</span>
        </div>

      </div>
    </div>
  );
}