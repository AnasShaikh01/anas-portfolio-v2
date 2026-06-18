"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "./projects";

type ProjectCardProps = {
  project: Project;
  index: number;
  onClick: (project: Project) => void;
};

export default function ProjectCard({
  project,
  index,
  onClick,
}: ProjectCardProps) {
  const visibleTech = project.technologies.slice(
    0,
    3
  );

  const remainingTech =
    project.technologies.length - 3;

  return (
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
        amount: 0.2,
      }}
      transition={{
        duration: 0.5,
        delay: index * 0.12,
      }}
      onClick={() => onClick(project)}
      className={`
        group
        relative
        cursor-pointer

        flex
        flex-col

        min-h-[260px]

        rounded-[32px]

        border
        border-white/10

        bg-white/[0.03]

        p-6

        backdrop-blur-md

        transition-all
        duration-500

       hover:border-[#C9A86A]/30
       hover:bg-white/[0.05]
       hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]

        ${
          index % 3 === 1
            ? "lg:translate-y-8"
            : ""
        }
      `}
    >
      {/* Glow */}

      <div
        className="
          absolute
          inset-0

          rounded-[32px]

          opacity-0

          transition-opacity
          duration-500

          group-hover:opacity-100
        "
      >
        <div
          className="
            absolute
            inset-0

            rounded-[32px]

            bg-gradient-to-br
            from-[#C9A86A]/5
            via-transparent
            to-transparent
          "
        />

        <div
          className="
            absolute
            right-0
            top-0

            h-32
            w-32

            rounded-full

            bg-[#C9A86A]/10

            blur-3xl
          "
        />
      </div>

      <div className="relative z-10 flex h-full flex-col">
        {/* Number Badge */}

        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center

            rounded-full

            border
            border-[#C9A86A]/20

            group-hover:bg-[#C9A86A]/10
            transition-all
duration-300

            text-xs
            font-medium

            text-[#C9A86A]
          "
        >
          {project.number}
        </div>

        {/* Title */}

        <h3
          className="
            mt-5

            font-syne

            text-2xl

            leading-tight

            text-[#F8F8F8]
            transition-colors
            duration-300
            group-hover:text-[#C9A86A]
          "
        >
          {project.title}
        </h3>

        {/* Description */}

        <p
          className="
            mt-4

            line-clamp-3

            text-sm
            leading-6

            text-[#A1A1AA]
          "
        >
          {project.description}
        </p>

        {/* Technologies */}

        <div
          className="
            mt-5

            flex
            flex-wrap

            gap-2
          "
        >
          {visibleTech.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full

                border
                border-white/10
                bg-white/[0.03]

                px-3
                py-1.5

                text-[11px]

                text-[#B8B8BD]
              "
            >
              {tech}
            </span>
          ))}

          {remainingTech > 0 && (
            <span
              className="
                rounded-full

                border
                border-white/10

                px-3
                py-1.5

                text-[11px]

                text-[#777]
              "
            >
              +{remainingTech}
            </span>
          )}
        </div>

        {/* CTA */}

        <div
          className="
            mt-auto
            pt-6

            flex
            items-center

            gap-2

            text-sm
            font-medium

            text-[#C9A86A]
            opacity-80
            group-hover:opacity-100
            transition-opacity
          "
        >
          <span>View Project</span>

          <ArrowUpRight
            size={16}
            className="
              transition-transform
              duration-300

              group-hover:translate-x-1
              group-hover:-translate-y-1
            "
          />
        </div>
      </div>

      {/* Bottom Accent

      <div
        className="
          absolute
          bottom-0
          left-0

          h-[2px]
          w-0

          bg-[#C9A86A]

          transition-all
          duration-500

          group-hover:w-full
        "
      /> */}
    </motion.div>
  );
}