"use client";

import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";

export default function WorkflowCard() {
  const steps = ["Problem", "Strategy", "Design", "Development", "Iteration", "Scale"];
  
  const lineDuration = 1.5;
  const lineDelay = 0.5;

  return (
    <SpotlightCard 
      className="rounded-[32px] border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-[2px] hover:border-[#C9A86A]/30 hover:bg-[#C9A86A]/[0.02] hover:shadow-[0_0_40px_rgba(201,168,106,0.06)] md:p-12"
      spotlightSize={450}
      spotlightColor="rgba(201,168,106,0.10)"
    >
      <div>
        <p className="font-poppins text-[11px] font-medium uppercase tracking-[0.35em] text-[#C9A86A]">
          How I Build
        </p>
      </div>

      <div className="relative mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-center md:gap-0">
        <div className="absolute left-[15px] top-[15px] hidden h-[1px] w-[calc(100%-30px)] bg-white/5 md:block" />

        <motion.div
          initial={{ width: "0%" }}
          whileInView={{ width: "100%" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: lineDuration, ease: "linear", delay: lineDelay }}
          className="absolute left-[15px] top-[15px] hidden h-[1px] bg-gradient-to-r from-transparent via-[#C9A86A] to-transparent md:block shadow-[0_0_15px_rgba(201,168,106,0.5)]"
        />

        {steps.map((step, i) => {
          const hitTime = lineDelay + (lineDuration / (steps.length - 1)) * i;

          return (
            <div key={step} className="relative z-10 flex items-center gap-5 md:flex-col md:gap-5">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-[#0A0A0B]"
              >
                <motion.div 
                  initial={{ backgroundColor: "rgba(255,255,255,0.1)", boxShadow: "0 0 0px rgba(0,0,0,0)" }}
                  whileInView={{ 
                    backgroundColor: "#C9A86A",
                    boxShadow: "0 0 12px rgba(201,168,106,0.8)",
                  }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.3, delay: hitTime }}
                  className="h-2 w-2 rounded-full"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                className="font-syne text-[14px] font-medium tracking-wide text-[#D4D4D8]"
              >
                {step}
              </motion.div>

              {i !== steps.length - 1 && (
                <div className="absolute left-4 top-8 h-8 w-[1px] bg-white/5 md:hidden" />
              )}
            </div>
          );
        })}
      </div>
    </SpotlightCard>
  );
}