"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { pillars } from "@/components/what-i-build/pillars";

type Pillar = (typeof pillars)[number];

export default function WhatIBuild() {
  const [active, setActive] = useState<Pillar>(pillars[0]);

  const activeIndex = pillars.findIndex(
  (pillar) => pillar.id === active.id
);

  return (
    <section
      id="build"
      className="relative overflow-hidden bg-[#0A0A0B] px-6 py-32 md:px-10 lg:px-20"
    >
      {/* Ambient Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A86A]/5 blur-[180px]" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="font-poppins text-sm uppercase tracking-[0.35em] text-[#C9A86A]">
            What I Build
          </span>

          <h2 className="mt-5 font-syne text-4xl leading-tight text-[#F8F8F8] md:text-5xl">
            Engineering intelligent products
            that solve real world problems.
          </h2>

          <p className="mt-6 max-w-2xl font-poppins text-base leading-8 text-[#A1A1AA]">
            Combining AI, full stack development, and product focused engineering
            to build solutions that are intelligent, scalable, and ready for
            real world impact.
          </p>
        </motion.div>

        {/* Main Layout */}
        <div className="mt-24 grid gap-12 lg:grid-cols-[260px_1fr]">
          {/* Navigation */}
          <div className="lg:sticky lg:top-32 lg:h-fit">
            <div className="space-y-4">
              {pillars.map((pillar, index) => {
                const isActive = pillar.id === active.id;

                return (
                  <button
                    key={pillar.id}
                    onMouseEnter={() => setActive(pillar)}
                    onClick={() => setActive(pillar)}
                    className="group w-full text-left"
                  >
                    <div
                      className={`
                        relative overflow-hidden rounded-[24px] border
                        transition-all duration-300
                        ${
                          isActive
                            ? "border-[#C9A86A]/30 bg-[#C9A86A]/5 shadow-[0_0_30px_rgba(201,168,106,0.06)]"
                            : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:-translate-y-[2px] hover:shadow-[0_10px_30px_rgba(0,0,0,0.25)]" 
                        }
                      `}
                    >
                      <div className="h-[80px] px-5 py-4">
                        <div className="flex h-full items-center gap-4">
                          <span
                            className={`
                              font-poppins
                                text-[11px]
                                font-medium
                                tracking-[0.35em]
                              ${
                                isActive
                                  ? "text-[#C9A86A]"
                                  : "text-[#71717A]"
                              }
                            `}
                          >
                            0{index + 1}
                          </span>

                          <div className="flex min-h-[56px] flex-1 items-center">
                            <h3
                              className={`
                                font-syne
                                text-[22px]
                                font-medium
                                leading-[1.15]
                                transition-all
                                ${
                                  isActive
                                    ? "text-[#F8F8F8]"
                                    : "text-[#D4D4D8]"
                                }
                              `}
                            >
                              {pillar.title}
                            </h3>
                          </div>

                          <motion.div
                            animate={{
                                x: isActive ? 4 : 0,
                                opacity: isActive ? 1 : 0.35,
                            }}
                            className="text-[#C9A86A]"
                            transition={{
                              duration: 0.25
                            }}
                            >
                            ⟶
                          </motion.div>
                          {isActive && (
                            <motion.div
                                layoutId="active-line"
                                className="
                                absolute
                                left-0
                                top-6
                                h-10
                                w-[2px]
                                rounded-full
                                bg-[#C9A86A]
                                "
                            />
                            )}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Content */}

        <div>
        <AnimatePresence mode="wait">
            <motion.div
            key={active.id}
            initial={{
        opacity: 0,
        y: 20,
        filter: "blur(8px)",
        }}

        animate={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        }}

        exit={{
        opacity: 0,
        y: -20,
        filter: "blur(8px)",
        }}
            transition={{ duration: 0.35 }}
            className="
                relative
                overflow-hidden
                rounded-[32px]
                border
                border-white/10
                bg-gradient-to-br
                from-white/[0.04]
                via-white/[0.02]
                to-transparent
                p-8
                backdrop-blur-2xl
                md:p-12
                hover:border-[#C9A86A]/15
                transition-all
                duration-500
            "
            >
            {/* Background Number */}
            <motion.div
        key={active.id}
        initial={{
            opacity: 0,
            scale: 0.9,
        }}
        animate={{
            opacity: 1,
            scale: 1,
        }}
        transition={{
            duration: 0.4,
        }}
        className="
            pointer-events-none
            absolute
            right-6
            top-2
            select-none
            font-syne
            text-[140px]
            font-bold
            leading-none
            text-white/[0.025]
            md:text-[200px]
            lg:text-[240px]
        "
        >
        {String(activeIndex + 1).padStart(2, "0")}
        </motion.div>

      {/* Ambient Glow */}
      <div
        className="
          pointer-events-none
          absolute
          right-0
          top-0
          h-[350px]
          w-[350px]
          rounded-full
          bg-[#C9A86A]/10
          blur-[140px]
        "
      />

      {/* Top */}
      <div className="relative z-10">
        <div className="max-w-3xl">
          <div className="mb-5 h-px w-14 bg-[#C9A86A]" />

          <h3
            className="
                font-syne
                text-5xl
                font-semibold
                tracking-tight
                bg-gradient-to-r
                from-[#FFFFFF]
                to-[#D9C08A]
                bg-clip-text
                text-transparent
                md:text-6xl
            "
            >
            {active.title}
          </h3>

          <p className="mt-6 font-poppins text-lg leading-relaxed text-[#A1A1AA]">
            {active.subtitle}
          </p>
        </div>
      </div>

      {/* Technologies */}
      <div className="relative z-10 mt-14">
        <h4 className="mb-6 font-poppins text-xs uppercase tracking-[0.25em] text-[#71717A]">
          Core Technologies
        </h4>

        <div className="flex flex-wrap gap-3">
          {active.technologies.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.04,
              }}
              className="
                group
                rounded-full
                border
                border-white/10
                bg-white/[0.02]
                px-5
                py-3
                transition-all
                duration-300
                hover:border-[#C9A86A]/30
                hover:bg-[#C9A86A]/8
                hover:shadow-[0_8px_30px_rgba(201,168,106,0.08)]
                hover:-translate-y-0.5
              "
            >
              <div className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-[#C9A86A]" />

                <span className="font-poppins text-sm text-[#D4D4D8]">
                  {tech}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  </AnimatePresence>
</div>
        </div>
      </div>
    </section>
  );
}