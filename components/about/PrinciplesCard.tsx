import SpotlightCard from "@/components/ui/SpotlightCard";

export default function PrinciplesCard() {
  const principles = [
    { text: "Clean Architecture", flex: "flex-[1_1_100%]" },
    { text: "Performant", flex: "flex-[1_1_40%]" },
    { text: "Scalable", flex: "flex-[1_1_40%]" },
    { text: "Accessibility", flex: "flex-[1_1_40%]" },
    { text: "Simplicity", flex: "flex-[1_1_40%]" },
    { text: "User First", flex: "flex-[1_1_100%]" },
  ];

  return (
    <SpotlightCard 
      className="flex h-full flex-col justify-start rounded-[32px] border border-white/[0.08] bg-white/[0.03] px-8 py-8 backdrop-blur-md transition-all duration-500 hover:-translate-y-[2px] hover:border-[#C9A86A]/30 hover:bg-[#C9A86A]/[0.02] hover:shadow-[0_0_40px_rgba(201,168,106,0.06)]"
      spotlightSize={450}
      spotlightColor="rgba(201,168,106,0.10)"
    >
      <p className="font-poppins text-[11px] font-medium uppercase tracking-[0.35em] text-[#C9A86A]">
        Principles
      </p>
      
      {/* Standardized mt-6 spacing rhythm */}
      <div className="mt-6 flex flex-wrap content-start gap-2.5">
        {principles.map((principle, i) => (
          <div 
            key={i} 
            className={`flex h-10 items-center justify-center rounded-xl border border-white/5 bg-white/[0.03] px-4 text-center transition-colors hover:border-[#C9A86A]/30 hover:bg-[#C9A86A]/5 ${principle.flex}`}
          >
            <span className="font-poppins text-[10px] uppercase tracking-[0.15em] text-[#A1A1AA]">
              {principle.text}
            </span>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
}