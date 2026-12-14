import { DATASHEET_ITEMS } from "@/components/about/about-data";
import { SITE } from "@/components/constants/site";

export default function Datasheet() {
  const revisionYear = new Date().getFullYear();

  return (
    <aside
      aria-label="Professional datasheet"
      className="w-full rounded-control border border-line bg-bg lg:max-w-[440px]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 font-mono text-[12px] tracking-[0.06em] uppercase text-mut sm:px-5">
        <span>Datasheet</span>
        <span>Rev. {revisionYear}</span>
      </div>

      {/* Monogram Identity Area */}
      <div
        aria-hidden="true"
        className="relative flex items-center justify-center border-b border-line px-6 py-10 sm:py-12"
      >
        <span className="absolute left-3.5 top-3 font-mono text-[12px] leading-none text-mut/70 select-none">
          +
        </span>
        <span className="absolute right-3.5 top-3 font-mono text-[12px] leading-none text-mut/70 select-none">
          +
        </span>
        <span className="absolute bottom-3 left-3.5 font-mono text-[12px] leading-none text-mut/70 select-none">
          +
        </span>
        <span className="absolute bottom-3 right-3.5 font-mono text-[12px] leading-none text-mut/70 select-none">
          +
        </span>

        <span className="select-none font-serif text-[clamp(5rem,8vw,7.5rem)] font-normal leading-none tracking-[-0.03em] text-ink">
          AS
        </span>
      </div>

      {/* Information Rows (Valid <dl> with <dt> + <dd> only) */}
      <dl className="divide-y divide-line/60 px-4 py-1 font-mono text-[13px] leading-[1.5] sm:px-5">
        {DATASHEET_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex items-baseline justify-between gap-3 py-3"
          >
            <dt className="flex min-w-0 flex-1 items-baseline gap-2.5 text-mut after:min-w-4 after:flex-1 after:border-b after:border-dotted after:border-line after:content-['']">
              <span className="shrink-0">{item.label}</span>
            </dt>
            <dd className="max-w-[14.5rem] shrink-0 text-right text-ink">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Availability Footer */}
      <div className="flex items-center gap-2.5 border-t border-line px-4 py-3 font-mono text-[12px] tracking-[0.02em] text-mut sm:px-5">
        <span
          aria-hidden="true"
          className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-acc"
        />
        <span>{SITE.availability}</span>
      </div>
    </aside>
  );
}