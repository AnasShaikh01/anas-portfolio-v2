"use client";

import { lenis } from "@/components/providers/SmoothScroll";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { ArrowUpRight, FileText, X, GitBranch, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "./projects";

type ProjectShowcaseProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectShowcase({ project, onClose }: ProjectShowcaseProps) {
  useEffect(() => {
    if (project) lenis?.stop();
    else lenis?.start();
    return () => lenis?.start();
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 z-[90] bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-[3vh] z-[100] flex h-[94vh] w-[95vw] max-w-5xl -translate-x-1/2 flex-col overflow-hidden rounded-[32px] border border-white/10 bg-[#0A0A0B] shadow-2xl"
          >
            {/* Ambient Modal Glow */}
            <div className="absolute top-0 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A86A]/5 blur-[120px] pointer-events-none" />

            {/* Header */}
            <div className="relative z-20 flex items-center justify-between border-b border-white/5 bg-white/[0.01] px-8 py-5">
              <span className="font-poppins text-[11px] uppercase tracking-[0.35em] text-[#C9A86A]">
                Case Study
              </span>
              <button
                onClick={onClose}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.05] text-[#F8F8F8] transition-colors hover:border-[#C9A86A]/30 hover:bg-[#C9A86A]/10"
              >
                <X size={16} />
              </button>
            </div>

            {/* Content Body (No Visual!) */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="relative z-10 flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
            >
              <div className="mx-auto flex max-w-4xl flex-col gap-12 px-6 pt-16 pb-12 md:px-12">
                
                {/* Intro Section */}
                <div className="flex flex-col gap-4 text-center">
                  <h1 className="font-syne text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#F8F8F8] md:text-5xl">
                    {project.title}
                  </h1>
                  <p className="font-poppins text-[11px] uppercase tracking-[0.2em]" style={{ color: project.theme.accent }}>
                    {project.subtitle}
                  </p>
                </div>

                {/* Overview & Tech Bento */}
                <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
                  <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8">
                    <h3 className="mb-4 font-syne text-2xl font-semibold text-white">Overview</h3>
                    <p className="font-poppins text-base leading-relaxed text-[#A1A1AA]">
                      {project.overview}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8">
                    <h3 className="mb-4 font-syne text-xl font-semibold text-white">Tech Stack</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-poppins text-[11px] text-[#D4D4D8]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Architecture Flow */}
                <div className="flex flex-col gap-6 rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8">
                  <h3 className="font-syne text-2xl font-semibold text-white">Execution Flow</h3>
                  <div className="flex flex-wrap items-center gap-y-4">
                    {project.narrative.architectureFlow.map((step, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className="flex h-12 items-center justify-center rounded-xl border border-[#C9A86A]/20 bg-[#C9A86A]/5 px-5 font-mono text-[11px] text-[#C9A86A] shadow-md">
                          {step}
                        </div>
                        {idx < project.narrative.architectureFlow.length - 1 && (
                          <div className="px-3 text-white/20">
                            <ArrowRight size={14} />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Problem & Challenges */}
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8">
                    <h3 className="mb-4 font-syne text-xl font-semibold text-white">The Problem</h3>
                    <p className="font-poppins text-sm leading-relaxed text-[#A1A1AA]">
                      {project.narrative.problem}
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8">
                    <h3 className="mb-4 font-syne text-xl font-semibold text-white">Challenges</h3>
                    <p className="font-poppins text-sm leading-relaxed text-[#A1A1AA]">
                      {project.narrative.challenges}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <div className="rounded-[24px] border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-transparent p-8">
                  <h3 className="mb-6 font-syne text-2xl font-semibold text-white">Key Features</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <div key={item} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                        <span className="shrink-0" style={{ color: project.theme.accent }}>✦</span>
                        <p className="font-poppins text-[13px] leading-relaxed text-[#A1A1AA]">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Resources */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4 pb-8">
                  {project.demo && (
                    <Button asChild className="h-14 rounded-full border-0 px-8 font-poppins font-medium text-[#0A0A0B] transition-transform hover:-translate-y-1 hover:shadow-lg" style={{ backgroundColor: project.theme.accent, boxShadow: `0 10px 40px ${project.theme.accent}30` }}>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        Live Deployment <ArrowUpRight size={16} />
                      </a>
                    </Button>
                  )}
                  {project.github && (
                    <Button asChild variant="outline" className="h-14 rounded-full border-white/10 bg-white/[0.02] px-8 font-poppins text-[#F8F8F8] backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#C9A86A]/40 hover:bg-[#C9A86A]/10">
                      <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        <GitBranch size={16} /> Source Code
                      </a>
                    </Button>
                  )}
                  {project.paper && (
                    <Button asChild variant="outline" className="h-14 rounded-full border-white/10 bg-white/[0.02] px-8 font-poppins text-[#F8F8F8] backdrop-blur-md transition-all hover:-translate-y-1 hover:border-[#C9A86A]/40 hover:bg-[#C9A86A]/10">
                      <a href={project.paper} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                        <FileText size={16} /> Research Paper
                      </a>
                    </Button>
                  )}
                </div>

              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}