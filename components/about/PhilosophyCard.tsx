"use client";

import { 
  motion, 
  useMotionValue, 
  useTransform, 
  useAnimationFrame,
  type MotionValue
} from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";

function AnimatedNode({ progress, label, peak }: { progress: MotionValue<number>, label: string, peak: number }) {
  const bg = useTransform(progress,
    [0, peak - 0.075, peak, peak + 0.075, 1],
    ["rgba(255,255,255,0.05)", "rgba(255,255,255,0.05)", "rgba(201,168,106,0.2)", "rgba(255,255,255,0.05)", "rgba(255,255,255,0.05)"]
  );
  
  const border = useTransform(progress,
    [0, peak - 0.075, peak, peak + 0.075, 1],
    ["rgba(255,255,255,0.2)", "rgba(255,255,255,0.2)", "rgba(201,168,106,0.5)", "rgba(255,255,255,0.2)", "rgba(255,255,255,0.2)"]
  );
  
  const innerBg = useTransform(progress,
    [0, peak - 0.075, peak, peak + 0.075, 1],
    ["rgba(255,255,255,0.4)", "rgba(255,255,255,0.4)", "rgba(201,168,106,1)", "rgba(255,255,255,0.4)", "rgba(255,255,255,0.4)"]
  );
  
  const textColor = useTransform(progress,
    [0, peak - 0.075, peak, peak + 0.075, 1],
    ["#71717A", "#71717A", "#C9A86A", "#71717A", "#71717A"]
  );

  return (
    <div className="relative z-10 flex flex-col items-center gap-4">
      {/* Increased node size to h-5 w-5 */}
      <motion.div
        style={{ backgroundColor: bg, borderColor: border }}
        className="flex h-5 w-5 items-center justify-center rounded-full border backdrop-blur-sm"
      >
        <motion.div
          style={{ backgroundColor: innerBg }}
          className="h-1.5 w-1.5 rounded-full"
        />
      </motion.div>
      <motion.span
        style={{ color: textColor }}
        className="font-poppins text-[10px] uppercase tracking-[0.2em]"
      >
        {label}
      </motion.span>
    </div>
  );
}

export default function PhilosophyCard() {
  const progress = useMotionValue(0);

  useAnimationFrame((t) => {
    progress.set((t / 4000) % 1);
  });

  const particleX = useTransform(progress, [0, 1], ["-100%", "300%"]);

  return (
    <div className="relative h-full w-full">
      <SpotlightCard 
        className="relative z-10 flex h-full flex-col justify-between rounded-[32px] border border-white/[0.08] bg-white/[0.03] p-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-[2px] hover:border-[#C9A86A]/30 hover:bg-[#C9A86A]/[0.02] hover:shadow-[0_0_40px_rgba(201,168,106,0.06)] lg:p-12 overflow-hidden"
        spotlightSize={450}
        spotlightColor="rgba(201,168,106,0.10)"
      >
        <div 
          className="pointer-events-none absolute inset-0 opacity-[0.03]" 
          style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '24px 24px' }} 
        />

        <div className="relative z-10">
          <p className="font-poppins text-[11px] font-medium uppercase tracking-[0.35em] text-[#C9A86A]">
            Core Philosophy
          </p>
          
          <h3 className="mt-6 font-syne text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-[#F8F8F8] md:text-5xl">
            Engineering intelligence <br className="hidden lg:block" />
            into everyday products.
          </h3>
          
          <p className="mt-6 max-w-md font-poppins text-base leading-relaxed text-[#A1A1AA]">
            Every product begins with solving a real problem. Technology, AI, and design are simply tools that help create experiences people trust.
          </p>
        </div>

        {/* mt-12 -> mt-10 */}
        <div className="relative z-10 mt-10 flex min-h-[180px] w-full items-center justify-between rounded-2xl border border-white/5 bg-[#0A0A0B]/40 px-6 md:px-12">
          
          <div className="absolute left-6 right-6 top-1/2 h-[1px] -translate-y-1/2 bg-white/10 md:left-12 md:right-12" />

          <div className="absolute left-6 right-6 top-1/2 h-[1px] -translate-y-1/2 overflow-hidden md:left-12 md:right-12">
            <motion.div
              style={{ x: particleX }}
              className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-transparent via-[#C9A86A] to-transparent"
            />
          </div>

          <AnimatedNode progress={progress} label="Intelligence" peak={0.125} />
          <AnimatedNode progress={progress} label="Architecture" peak={0.500} />
          <AnimatedNode progress={progress} label="Experience"   peak={0.875} />

        </div>
      </SpotlightCard>
    </div>
  );
}