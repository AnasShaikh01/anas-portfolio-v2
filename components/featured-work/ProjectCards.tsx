"use client";

import { motion } from "framer-motion";
import type { Project } from "./projects";
import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight } from "lucide-react";

type ProjectCardProps = {
  project: Project;
  index: number;
  onClick: (project: Project) => void;
};

export default function ProjectCard({ project, index, onClick }: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 2);
  const totalTech = project.technologies.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      className={`h-full w-full ${index % 3 === 1 ? "lg:translate-y-12" : ""}`}
    >
      <div 
        onClick={() => onClick(project)}
        className="group relative flex h-[500px] cursor-pointer flex-col overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent backdrop-blur-sm transition-all duration-500 hover:border-[#C9A86A]/30 hover:bg-white/[0.05]"
      >
        {/* Top 55%: Visual Hero Canvas */}
        <div className="relative h-[55%] w-full shrink-0 border-b border-white/5 bg-[#050505] transition-all duration-500 group-hover:brightness-110">
          <ProjectVisual project={project} />
        </div>

        {/* Bottom 45%: Strict Layout */}
        <div className="flex flex-1 flex-col p-6 md:p-8">
          
          <div className="flex flex-col gap-2">
            <h3 
              className="font-syne text-2xl font-bold leading-tight tracking-[-0.02em] text-[#F8F8F8] transition-colors duration-300 line-clamp-1"
              style={{ "--hover-accent": project.theme.accent } as React.CSSProperties}
            >
              {project.title}
            </h3>
            <p className="font-poppins text-[11px] uppercase tracking-[0.2em] text-white/40 line-clamp-1">
              {project.subtitle}
            </p>
          </div>

          <div className="mt-4">
            <p className="font-poppins text-sm leading-relaxed text-[#A1A1AA] line-clamp-2">
              {project.description}
            </p>
          </div>

          {/* Tech Stack Wrapper + Silent Affordance */}
          <div className="mt-auto flex items-center justify-between pt-4 overflow-hidden">
            
            <div className="flex flex-wrap items-center gap-1.5 overflow-hidden">
              {visibleTech.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-poppins text-[10px] text-[#D4D4D8] whitespace-nowrap">
                  {tech}
                </span>
              ))}
              {totalTech > 2 && (
                <span className="ml-1 font-poppins text-[10px] font-medium tracking-wide text-[#C9A86A]/70 whitespace-nowrap">
                  +{totalTech - 2} Tech
                </span>
              )}
            </div>

            {/* Premium, Static Affordance Icon */}
            <div className="ml-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.03] text-white/30 shadow-sm backdrop-blur-md">
              <ArrowUpRight size={14} strokeWidth={1.5} />
            </div>

          </div>
        </div>
        
        <style jsx>{`
          .group:hover h3 { color: var(--hover-accent) !important; }
        `}</style>
      </div>
    </motion.div>
  );
}