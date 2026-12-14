import type { JourneyItem } from "@/components/journey/journey-data";

interface JourneyRowProps {
  item: JourneyItem;
}

export default function JourneyRow({ item }: JourneyRowProps) {
  return (
    <article className="group border-b border-line py-7 sm:py-9">
      <div className="grid grid-cols-[1fr_auto] items-start gap-x-4 gap-y-4 sm:grid-cols-[7.25rem_minmax(0,1fr)_1.5rem] sm:gap-x-6">
        {/* Left: Year & Date Range */}
        <div className="min-w-0">
          <p className="font-serif text-[clamp(2.5rem,4.4vw,4rem)] font-normal leading-[0.95] tracking-[-0.02em] text-ink">
            {item.year}
          </p>
          <p className="mt-1.5 font-mono text-[12px] leading-[1.4] tracking-[0.02em] text-mut sm:mt-2 sm:text-[13px]">
            {item.range}
          </p>
        </div>

        {/* Right on Mobile / Far Right on Desktop: Decorative Diamond Glyph */}
        <div
          aria-hidden="true"
          className="pt-1 text-right font-mono text-[16px] leading-none text-mut sm:order-3 sm:pt-2"
        >
          <span className="inline-block transition-[transform,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:text-acc motion-reduce:transition-none motion-reduce:group-hover:rotate-0">
            ◇
          </span>
        </div>

        {/* Middle: Role, Company & Concise Description */}
        <div className="col-span-2 min-w-0 sm:order-2 sm:col-span-1">
          <h3 className="font-serif text-[clamp(1.625rem,3vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.015em] text-ink">
            {item.role}
          </h3>

          <p className="mt-1.5 font-mono text-[13px] tracking-[0.04em] uppercase text-mut sm:mt-2">
            {item.company}
          </p>

          <p className="mt-3 max-w-[36rem] text-[17px] leading-[1.65] text-mut sm:mt-4">
            {item.summary}
          </p>
        </div>
      </div>
    </article>
  );
}