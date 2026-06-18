"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  X,
  GitBranch,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import type { Project } from "./projects";

type ProjectShowcaseProps = {
  project: Project | null;
  onClose: () => void;
};

export default function ProjectShowcase({
  project,
  onClose,
}: ProjectShowcaseProps) {
  return (
    <AnimatePresence>
      {project && (
        <>
          {/* Backdrop */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.25,
            }}
            onClick={onClose}
            className="
              fixed
              inset-0
              z-[90]

              bg-black/60

              backdrop-blur-md
            "
          />

          {/* Panel */}

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 20,
              scale: 0.98,
            }}
            transition={{
              duration: 0.35,
            }}
            className="
              fixed
              left-1/2
              top-1/2
              z-[100]

              h-[80vh]
              w-[92vw]
              max-w-5xl

              -translate-x-1/2
              -translate-y-1/2

              overflow-hidden

              rounded-[32px]

              border
              border-white/10

              bg-[#0F0F10]

              shadow-[0_20px_80px_rgba(0,0,0,0.5)]
            "
          >
            {/* Close */}

            <button
              onClick={onClose}
              className="
                absolute
                right-6
                top-6
                z-20

                flex
                h-9
                w-9
                items-center
                justify-center

                rounded-full

                border
                border-white/10

                bg-white/[0.05]

                text-[#F8F8F8]

                transition-all
                duration-300

                hover:border-[#C9A86A]/25
              "
            >
              <X size={18} />
            </button>

            {/* Scroll Area */}

            <div
              className="
                h-full
                overflow-y-auto
                px-8
                py-8

                md:px-12
                md:py-12
              "
            >
              {/* Hero */}

              <div
                className="
                  grid
                  gap-12

                  lg:grid-cols-[1.5fr_0.8fr]
                "
              >
                {/* Left */}

                <div className="relative">
                  <div
                    className="
                      absolute
                      left-0
                      top-0

                      h-32
                      w-32

                      rounded-full

                      bg-[#C9A86A]/10

                      blur-3xl
                    "
                  />

                  <div
                    className="
                      relative

                      flex
                      h-10
                      w-10
                      items-center
                      justify-center

                      rounded-full

                      border
                      border-[#C9A86A]/20

                      bg-[#C9A86A]/5

                      text-xs

                      text-[#C9A86A]
                    "
                  >
                    {project.number}
                  </div>

                  <h2
                    className="
                      mt-6

                      font-syne

                      text-4xl
                      md:text-5xl

                      leading-none

                      text-[#F8F8F8]
                    "
                  >
                    {project.title}
                  </h2>

                  <p
                    className="
                      mt-4

                      text-lg

                      text-[#C9A86A]
                    "
                  >
                    {project.subtitle}
                  </p>

                  <p
                    className="
                      mt-8

                      max-w-3xl

                      text-base
                      leading-8

                      text-[#A1A1AA]
                    "
                  >
                    {project.overview}
                  </p>
                </div>

                {/* Right */}

                <div>
                  <div
                    className="
                      rounded-[24px]

                      border
                      border-white/10

                      bg-white/[0.03]

                      p-6
                    "
                  >
                    <h3
                      className="
                        font-syne
                        text-xl

                        text-[#F8F8F8]
                      "
                    >
                      Project Links
                    </h3>

                    <div
                      className="
                        mt-6
                        flex
                        flex-col
                        gap-3
                      "
                    >
                      {project.demo && (
                        <Button
                          asChild
                          className="
                            justify-between
                            bg-[#C9A86A]
                            text-black
                            hover:bg-[#d4b47a]
                          "
                        >
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Live Demo
                            <ArrowUpRight size={16} />
                          </a>
                        </Button>
                      )}

                      {project.github && (
                        <Button
                          asChild
                          variant="outline"
                          className="
                            justify-between
                            border-white/10
                          "
                        >
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Source Code
                            <GitBranch size={16} />
                          </a>
                        </Button>
                      )}

                      {project.paper && (
                        <Button
                          asChild
                          variant="outline"
                          className="
                            justify-between
                            border-white/10
                          "
                        >
                          <a
                            href={project.paper}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            Research Paper
                            <FileText size={16} />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>

                  <div
                    className="
                      mt-4

                      rounded-[24px]

                      border
                      border-white/10

                      bg-white/[0.03]

                      p-6
                    "
                  >
                    <p
                      className="
                        text-[11px]
                        uppercase
                        tracking-[0.25em]

                        text-[#777]
                      "
                    >
                      Technologies Used
                    </p>

                    <p
                      className="
                        mt-3

                        font-syne

                        text-3xl

                        text-[#F8F8F8]
                      "
                    >
                      {project.technologies.length}
                    </p>

                    <div
                      className="
                        mt-5

                        h-px

                        bg-white/10
                      "
                    />

                    <p
                      className="
                        mt-5

                        text-sm

                        text-[#A1A1AA]
                      "
                    >
                      Built using modern technologies
                      focused on performance,
                      scalability and user experience.
                    </p>
                  </div>
                </div>
              </div>

              {/* Divider */}

              <div
                className="
                  my-12

                  flex
                  items-center
                "
              >
                <div className="h-px flex-1 bg-white/10" />

                <div
                  className="
                    mx-4

                    h-2
                    w-2

                    rounded-full

                    bg-[#C9A86A]/40
                  "
                />

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Highlights */}

              <div>
                <h3
                  className="
                    font-syne
                    text-3xl

                    text-[#F8F8F8]
                  "
                >
                  Key Highlights
                </h3>

                <div
                  className="
                    mt-8

                    grid
                    gap-4

                    md:grid-cols-2
                  "
                >
                  {project.highlights.map(
                    (item) => (
                      <div
                        key={item}
                        className="
                          flex
                          items-start
                          gap-4

                          rounded-[20px]

                          border
                          border-white/10

                          bg-white/[0.03]

                          p-5
                        "
                      >
                        <div
                          className="
                            mt-2

                            h-2
                            w-2

                            rounded-full

                            bg-[#C9A86A]
                          "
                        />

                        <p className="text-[#A1A1AA]">
                          {item}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Divider */}

              <div
                className="
                  my-12

                  flex
                  items-center
                "
              >
                <div className="h-px flex-1 bg-white/10" />

                <div
                  className="
                    mx-4

                    h-2
                    w-2

                    rounded-full

                    bg-[#C9A86A]/40
                  "
                />

                <div className="h-px flex-1 bg-white/10" />
              </div>

              {/* Tech */}

              <div>
                <h3
                  className="
                    font-syne
                    text-3xl

                    text-[#F8F8F8]
                  "
                >
                  Technology Stack
                </h3>

                <div
                  className="
                    mt-8

                    flex
                    flex-wrap

                    gap-3
                  "
                >
                  {project.technologies.map(
                    (tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-[24px]

                          border
                          border-[#C9A86A]/20

                          bg-[#C9A86A]/5

                          px-4
                          py-2

                          text-sm

                          text-[#C9A86A]
                        "
                      >
                        {tech}
                      </span>
                    )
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