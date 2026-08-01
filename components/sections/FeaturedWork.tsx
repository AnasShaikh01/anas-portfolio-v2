"use client";

import { useState } from "react";
import { motion } from "framer-motion";

import ProjectCard from "@/components/featured-work/ProjectCards";
import ProjectShowcase from "@/components/featured-work/ProjectShowcase";
import { LINKS } from "@/components/constants/links";

import {
  projects,
  type Project,
} from "@/components/featured-work/projects";

export default function FeaturedWork() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
      <section id="work" className="relative overflow-hidden bg-[#0A0A0B] py-24 lg:py-32">
        {/* Ambient Background Glow */}
        <div className="pointer-events-none absolute inset-0">
          {/* Top Fade */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.015] to-transparent" />

          {/* Main Center Glow */}
          <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A86A]/5 blur-[180px]" />
        </div>

        {/* Container */}
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-16 max-w-3xl"
          >
            {/* Decorative Line */}
            <div className="mb-6 h-px w-12 bg-[#C9A86A]/50" />

            <p className="mb-4 font-poppins text-[11px] font-medium uppercase tracking-[0.35em] text-[#C9A86A]">
              Selected Work
            </p>

            <h2 className="font-syne text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-[#F8F8F8] md:text-5xl lg:text-6xl">
              Featured Work
            </h2>

            <p className="mt-6 max-w-xl font-poppins text-base leading-8 text-[#A1A1AA]">
              A selection of AI systems, full-stack applications, and digital
              products built to solve real-world problems.
            </p>
          </motion.div>

          {/* Projects Grid */}
          <div className="mx-auto grid gap-8 md:grid-cols-3 lg:gap-10">
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onClick={setSelectedProject}
              />
            ))}
          </div>

          {/* GitHub CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-16 flex justify-center lg:mt-24"
          >
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-[#C9A86A]/20 bg-[#C9A86A]/5 px-8 py-3.5 font-poppins text-sm font-medium text-[#C9A86A] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A86A]/40 hover:bg-[#C9A86A]/10 hover:shadow-[0_10px_30px_rgba(201,168,106,0.1)]"
            >
              Explore More Projects <span>⟶</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Deep-Dive Case Study Modal */}
      <ProjectShowcase
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}