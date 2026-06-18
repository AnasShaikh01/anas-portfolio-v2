"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/components/constants/links";

export default function Contact() {
return ( <section
   id="contact"
   className="relative overflow-hidden bg-[#0A0A0A] px-6 py-32 md:px-12 lg:px-20"
 >
{/* Divider */} <div className="absolute top-0 left-1/2 h-px w-[90%] -translate-x-1/2 bg-white/10" />

  {/* Ambient Glow */}
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] bg-[#C9A86A]/6 blur-[180px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A86A]/5 blur-[150px]" />
  </div>

  {/* Background Typography */}
  <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
    <span className="select-none font-syne text-[22vw] font-bold tracking-[-0.08em] text-white/[0.025]">
      CONNECT
    </span>
  </div>

  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7 }}
    className="relative mx-auto flex max-w-4xl flex-col items-center text-center"
  >
    {/* Status */}
    <div className="mb-8 flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] shadow-[0_0_30px_rgba(212,175,55,0.04)] px-4 py-2 backdrop-blur-sm">
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
      </span>

      <span className="text-sm text-white/60">
        Open to AI & Software Opportunities
      </span>
    </div>

    <div className="mb-8 h-px w-20 bg-gradient-to-r from-transparent via-[#C9A86A] to-transparent" />

    {/* Main Statement */}
    <h2 className="font-syne text-4xl mx-auto max-w-3xl font-bold leading-[0.9] tracking-tight bg-gradient-to-b from-white via-white to-white/70 bg-clip-text text-transparent md:text-5xl lg:text-6xl">
      Let’s Create
      <br />
      Something Great
    </h2>

    {/* CTA */}
    <a
      href={LINKS.email}
      className="group mt-12 relative overflow-hidden inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-8 h-14 text-base font-medium text-white backdrop-blur-sm transition-all duration-300 border-white/15 hover:border-[#C9A86A]/50 hover:bg-white/[0.06]
      hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(212,175,55,0.08)]"
    >
        <span
        className="
            absolute
            inset-0
            -translate-x-full
            bg-gradient-to-r
            from-transparent
            via-white/10
            to-transparent
            transition-transform
            duration-1000
            group-hover:translate-x-full
        "
        />
      Start a Conversation

      <ArrowUpRight
        size={18}
        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  </motion.div>
</section>

);
}
