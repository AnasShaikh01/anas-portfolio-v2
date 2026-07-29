"use client";

import { motion, type Variants } from "framer-motion";
import PhilosophyCard from "@/components/about/PhilosophyCard";
import FactsCard from "@/components/about/FactsCard";
import PrinciplesCard from "@/components/about/PrinciplesCard";
import WorkflowCard from "@/components/about/WorkflowCard";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] } 
  },
};

export default function AboutSection() {
  return (
    <section id="about" className="relative py-20 lg:py-32 overflow-hidden">
      {/* Ambient Gold Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="h-[700px] w-[700px] -translate-y-1/4 rounded-full bg-[#C9A86A]/5 blur-[180px]" />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        {/* Header - Strictly Standardized */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 flex flex-col items-center text-center"
        >
          <p className="font-poppins text-[11px] font-medium uppercase tracking-[0.35em] text-[#C9A86A]">
            About
          </p>
          <h2 className="mt-6 font-syne text-4xl font-bold leading-[0.95] tracking-[-0.04em] text-white md:text-5xl lg:text-6xl">
            Building products <br className="hidden md:block" />
            <span className="text-white/40">where intelligence meets craftsmanship.</span>
          </h2>
        </motion.div>

        {/* Grid Layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-3 md:grid-rows-[auto_auto]"
        >
          <motion.div variants={itemVariants} className="md:col-span-2 md:row-span-2">
            <PhilosophyCard />
          </motion.div>
          
          <motion.div variants={itemVariants} className="md:col-span-1 h-full">
            <FactsCard />
          </motion.div>
          
          <motion.div variants={itemVariants} className="md:col-span-1 h-full">
            <PrinciplesCard />
          </motion.div>
          
          <motion.div variants={itemVariants} className="md:col-span-3">
            <WorkflowCard />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}