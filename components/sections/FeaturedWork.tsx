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
const [selectedProject, setSelectedProject] =
useState<Project | null>(null);

return (
<>
<section
id="work"
className="
relative
overflow-hidden

      py-14
      lg:py-26
    "
  >
    {/* Background */}

    <div
      className="
        pointer-events-none
        absolute
        inset-0
      "
    >
      {/* Top Fade */}

      <div
        className="
          absolute
          inset-x-0
          top-0

          h-40

          bg-gradient-to-b
          from-white/[0.015]
          to-transparent
        "
      />

      {/* Main Glow */}

      <div
        className="
          absolute
          left-1/2
          top-1/2

          h-[700px]
          w-[700px]

          -translate-x-1/2
          -translate-y-1/2

          rounded-full

          bg-[#C9A86A]/5

          blur-[180px]
        "
      />
    </div>

    {/* Container */}

    <div
      className="
        relative
        z-10

        mx-auto
        max-w-7xl

        px-6
        md:px-10
      "
    >
      {/* Header */}

      <motion.div
        initial={{
          opacity: 0,
          y: 30,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.7,
        }}
        className="
          mb-8
          max-w-3xl
        "
      >
        {/* Decorative Line */}

        <div
          className="
            mb-6

            h-px
            w-12

            bg-[#C9A86A]/50
          "
        />

        <p
          className="
            mb-4

            text-[11px]
            uppercase

            tracking-[0.35em]

            text-[#C9A86A]
          "
        >
          Selected Work
        </p>

        <h2
          className="
            font-syne

            text-3xl
            md:text-5xl

            tracking-[-0.03em]
            leading-[1]

            text-[#F8F8F8]
          "
        >
          Featured Work
        </h2>

        <p
          className="
            mt-5

            max-w-xl

            text-base
            leading-8

            text-[#A1A1AA]
          "
        >
         A selection of AI systems, full stack applications,
        and digital products built to solve real-world problems.
        </p>
      </motion.div>

      {/* Projects Grid */}

      <div
        className="
          mx-auto
          grid

          max-w-6xl

          gap-8
          lg:gap-10

          md:grid-cols-3
        "
      >
        {projects.map(
          (project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onClick={setSelectedProject}
            />
          )
        )}
      </div>

      {/* GitHub CTA */}

      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.5,
          delay: 0.15,
        }}
        className="
          mt-18

          flex
          justify-center
        "
      >
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="
            inline-flex
            items-center
            gap-2

            rounded-full

            border
            border-[#C9A86A]/20

            bg-[#C9A86A]/5

            px-6
            py-3

            text-sm
            font-medium

            text-[#C9A86A]

            transition-all
            duration-300

            hover:border-[#C9A86A]/40
            hover:bg-[#C9A86A]/10
            hover:-translate-y-1

          "
        >
          Explore More Projects →
        </a>
      </motion.div>
    </div>
  </section>

  <ProjectShowcase
    project={selectedProject}
    onClose={() =>
      setSelectedProject(null)
    }
  />
</>


);
}
