"use client";

import { motion } from "framer-motion";
import type { JourneyItem } from "./journey-data";

export default function JourneyCard({
  item,
}: {
  item: JourneyItem;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 80,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 0.8,
      }}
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
        p-5
        md:p-8
        
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          inset-0
          opacity-20
          blur-[120px]
        "
        style={{
          background: `radial-gradient(circle at top right, ${item.accent}, transparent 60%)`,
        }}
      />

      {/* Watermark Year */}
      {/* <span
        className="
          pointer-events-none
          absolute
          right-6
          top-2
          font-bold
          text-[120px]
          leading-none
          tracking-[-0.08em]
          text-white/[0.03]
        "
      >
        {item.year}
      </span> */}

      <div className="relative z-10">
        {/* Meta */}
        <div className="flex items-center justify-between">
          <span
            className="
              rounded-full
              border
              px-3.5
              py-1.5
              text-[11px]
              uppercase
              tracking-[0.3em]
            "
            style={{
              color: item.accent,
              borderColor: `${item.accent}40`,
            }}
          >
            {item.year}
          </span>

          <span className="text-sm text-[#A1A1AA]">
            {item.duration}
          </span>
        </div>

        {/* Title */}
        <div className="mt-8">
          <h3
            className="
              font-syne
              text-3xl
              md:text-4xl
              tracking-[-0.05em]
              text-white
            "
          >
            {item.role}
          </h3>

          <p className="mt-4 text-sm tracking-[0.25em] uppercase text-[#C9A86A]" 
          style={{
  color: item.accent,
}}>
            
            {item.company}
          </p>
        </div>

        {/* Summary */}
        <p
        className="
            mt-4
            max-w-xl
            text-base
            leading-7
            text-[#A1A1AA]
        "
        >
        {item.summary}
        </p>

        {/* Achievements */}
        <div className="mt-8 grid gap-3 md:grid-cols-2">
          {item.achievements.map(
            (achievement) => (
              <div
                key={achievement}
                className="
                  flex
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  px-4 py-3
                  transition-all
                  duration-300
                  hover:bg-white/[0.05]
hover:border-white/20
                "
              >
                <span
                  className="shrink-0"
                  style={{
                    color: item.accent,
                  }}
                >
                  ✦
                </span>

                <span className="text-white/75">
                  {achievement}
                </span>
              </div>
            )
          )}
        </div>

        <div
        className="
            mt-6
            h-px
            w-full
            bg-gradient-to-r
            from-white/10
            via-white/5
            to-transparent
        "
        />

        {/* Stack */}
        <div className="mt-8">
          <p
            className="
              mb-3
              text-[11px]
              uppercase
              tracking-[0.4em]
              text-white/30
            "
          >
            Built With
          </p>

          <div className="flex flex-wrap gap-2">
            {item.stack.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.03]
                  px-4
                  py-2
                  text-sm
                  text-[#D4D4D8]
                  transition-all
                  duration-300
                  hover:-translate-y-0.5

                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}