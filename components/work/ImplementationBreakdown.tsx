import type { ImplementationModule } from "@/components/work/projects";

interface ImplementationBreakdownProps {
  modules: readonly ImplementationModule[];
}

export default function ImplementationBreakdown({
  modules,
}: ImplementationBreakdownProps) {
  return (
    <ol className="divide-y divide-line border-t border-b border-line">
      {modules.map((mod) => (
        <li
          key={mod.number}
          className="case-study-row grid grid-cols-1 gap-x-4 gap-y-2 sm:grid-cols-[2rem_1fr]"
        >
          <span className="font-mono text-[12px] tracking-[0.06em] text-acc tabular-nums sm:pt-1 sm:text-[13px]">
            {mod.number}
          </span>

          <div className="min-w-0">
            <h3 className="font-serif text-[clamp(1.375rem,2vw,1.625rem)] font-normal leading-[1.2] tracking-[-0.015em] text-ink">
              {mod.title}
            </h3>

            <p className="case-study-body mt-2">{mod.explanation}</p>

            <p className="mt-2 font-mono text-[12px] tracking-[0.04em] text-mut">
              {mod.technologies.join(" / ")}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}