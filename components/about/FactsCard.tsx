"use client";

import SpotlightCard from "@/components/ui/SpotlightCard";

export default function FactsCard() {
  const facts = [
    { label: "Building", value: "AI Products" },
    { label: "Learning", value: "Agentic Systems" },
  ];

  return (
    <SpotlightCard className="flex h-full flex-col justify-between rounded-[32px] border border-white/[0.08] bg-white/[0.03] py-10 px-8 backdrop-blur-md transition-all duration-500 hover:border-[#C9A86A]/20 hover:bg-[#C9A86A]/[0.02] hover:shadow-[0_0_40px_rgba(201,168,106,0.06)]">
      <h4 className="font-poppins text-[11px] font-medium uppercase tracking-[0.35em] text-[#C9A86A]">
        Current Status
      </h4>
      
      <div className="my-8 flex flex-col gap-6">
        {facts.map((fact, i) => (
          <div key={i} className="flex flex-col gap-0.5 border-b border-white/5 pb-1">
            <span className="font-poppins text-[10px] uppercase tracking-[0.2em] text-[#71717A]">
              {fact.label}
            </span>
            <span className="font-syne text-base font-medium tracking-wide text-[#F8F8F8]">
              {fact.value}
            </span>
          </div>
        ))}
      </div>
      
      <div className="flex w-max items-center gap-3 font-poppins text-xs font-medium text-[#F8F8F8] bg-white/[0.04] py-2 px-3 rounded-xl border border-white/5">
        <div className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
        </div>
        Available for Freelance
      </div>
    </SpotlightCard>
  );
}