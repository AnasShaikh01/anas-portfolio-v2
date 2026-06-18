"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { LINKS } from "@/components/constants/links";

const stats = [
{
value: "10+",
label: "Projects Built",
},
{
value: "2+",
label: "Years Learning & Building",
},
{
value: "AI +",
label: "Full Stack Development",
},
];

export default function Hero() {
return ( <section
   id="hero"
   className="
     relative
     min-h-screen
     overflow-hidden
   "
 >
{/* Background Glow */}

  <div
    className="
      pointer-events-none
      absolute
      inset-0
    "
  >
    <div
      className="
        absolute
        left-1/2
        top-1/2

        h-[900px]
        w-[900px]

        -translate-x-1/2
        -translate-y-1/2

        rounded-full

        bg-[#C9A86A]/9

        blur-[220px]
      "
    />

    <div
      className="
        absolute
        top-[15%]
        left-[20%]

        h-[350px]
        w-[350px]

        rounded-full

        bg-[#C9A86A]/5

        blur-[180px]
      "
    />

    <div
      className="
        absolute
        bottom-[10%]
        right-[20%]

        h-[350px]
        w-[350px]

        rounded-full

        bg-[#C9A86A]/5

        blur-[180px]
      "
    />
  </div>

  <div
    className="
      mx-auto
      max-w-[1400px]
      px-6
      md:px-10
    "
  >
    <div
      className="
        min-h-screen

        pt-25
        pb-8

        flex
        items-center
        justify-center
      "
    >
      <div
        className="
          mx-auto
          max-w-[1200px]

          text-center
        "
      >
        {/* Eyebrow */}

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="
            mb-8

            text-[11px]
            uppercase

            tracking-[0.35em]

            text-[#C9A86A]
            opacity-80
          "
        >
          AI Engineer • Full Stack Developer
        </motion.p>

        {/* Badge */}

        {/* <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="
            mb-6

            inline-flex
            items-center

            rounded-full

            border
            border-[#C9A86A]/25

            bg-[#C9A86A]/5

            px-5
            py-2.5

            text-sm
            font-medium

            text-[#C9A86A]
          "
        >
          <div
            className="
              inline-flex
              items-center
              gap-2
            "
          >
            <span
              className="
                h-2
                w-2
                rounded-full

                bg-emerald-400

                shadow-[0_0_10px_rgba(74,222,128,0.8)]
              "
            />

            Available for Opportunities
          </div>
        </motion.div> */}

        {/* Headline */}

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.15,
          }}
          className="
            font-syne

            bg-gradient-to-b
            from-white
            via-white
            to-white/70

            bg-clip-text
            text-transparent

            tracking-[-0.04em]
            leading-[0.95]

            text-3xl
            md:text-4xl
            xl:text-[3.50rem]
          "
        >
          Building intelligent products
          <br />
          for real world impact.
        </motion.h1>

        {/* Description */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.3,
          }}
          className="
            mx-auto
            mt-6
            max-w-xl

            text-base
            leading-7

            text-[#A1A1AA]
          "
        >
          I design and develop AI powered systems,
          full stack applications, and digital products
          focused on solving meaningful real world problems.
        </motion.p>

        {/* CTA */}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: 0.45,
          }}
          className="
            mt-8

            flex
            flex-wrap
            justify-center

            gap-4
          "
        >
          <Link
            href="#work"
            className="
              inline-flex
              items-center
              justify-center

              rounded-full

              bg-gradient-to-b
              from-[#D6B47A]
              to-[#C9A86A]

              h-14
              px-8

              font-medium
              text-[#0A0A0B]

              transition-all
              duration-300

              hover:-translate-y-1
              hover:shadow-[0_10px_40px_rgba(201,168,106,0.25)]
            "
          >
            View Work
          </Link>

          <Link
            href={LINKS.resume}
            target="_blank"
            className="
              inline-flex
              items-center
              justify-center

              rounded-full

              border
              border-white/10

              bg-white/[0.02]

              px-8
              h-14

              text-[#F8F8F8]

              backdrop-blur-md

              transition-all
              duration-300

              hover:border-[#C9A86A]/25
              hover:bg-white/[0.04]
              hover:-translate-y-1
            "
          >
            Resume
          </Link>
        </motion.div>

        <div
          className="
            mx-auto
            mt-7
            h-px
            w-full
            max-w-4xl
            bg-gradient-to-r
            from-transparent
            via-white/10
            to-transparent
          "
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: 0.85,
          }}
          className="
            mt-6
            grid
            grid-cols-1
            gap-5

            md:grid-cols-3
          "
        >
          {stats.map((item) => (
          <div
            key={item.label}
            className="
              rounded-2xl

              border
              border-white/8

              bg-white/[0.02]

              px-6
              py-5
              h-full
              items-stretch

              backdrop-blur-sm

              transition-all
              duration-300

              hover:border-[#C9A86A]/25
              hover:bg-[#C9A86A]/[0.03]
              hover:-translate-y-1
              transform-gpu
              hover:shadow-[0_0_30px_rgba(201,168,106,0.08)]
            "
          >
            <div
              className="
                font-syne

                text-3xl

                bg-gradient-to-b
                from-white
                to-[#C9A86A]

                bg-clip-text
                text-transparent
              "
            >
              {item.value}
            </div>

            <p
              className="
                mt-1.5

                text-sm

                text-[#A1A1AA]
              "
            >
              {item.label}
            </p>
          </div>
        ))}
        </motion.div>

        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="
            absolute
            bottom-6
            left-1/2

            -translate-x-1/2

            flex
            flex-col
            items-center

            gap-3
          "
        >
          <span
            className="
              text-[11px]
              uppercase
              tracking-[0.25em]

              text-[#A1A1AA]
            "
          >
            Scroll
          </span>

          <div
            className="
              h-6
              w-px

              bg-[#C9A86A]/50
            "
          />
        </motion.div>
      </div>
    </div>
  </div>
</section>


);
}
