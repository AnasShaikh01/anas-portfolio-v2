import type { EngineeringChallengeData } from "@/components/work/projects";

interface EngineeringChallengeProps {
  data: EngineeringChallengeData;
}

export default function EngineeringChallenge({
  data,
}: EngineeringChallengeProps) {
  const steps = [
    { label: "Challenge", content: data.challenge },
    { label: "Investigation", content: data.investigation },
    { label: "Engineering decision", content: data.decision },
    { label: "Outcome", content: data.outcome },
  ] as const;

  return (
    <div>
      {/* Editorial Serif Statement (26–32px) */}
      <p className="font-serif text-[clamp(1.625rem,2.4vw,2rem)] font-normal leading-[1.2] tracking-[-0.015em] text-ink">
        {data.statement}
      </p>

      {/* Four Structured Parts */}
      <dl className="mt-5 divide-y divide-line border-t border-b border-line sm:mt-6">
        {steps.map((step, index) => (
          <div
            key={step.label}
            className="case-study-row grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-[9.75rem_1fr] sm:items-baseline"
          >
            <dt className="flex items-baseline gap-2 font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
              <span className="text-acc tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-ink">{step.label}</span>
            </dt>

            <dd className="case-study-body">{step.content}</dd>
          </div>
        ))}
      </dl>

      {/* Optional Execution / State Trace */}
      {data.trace ? (
        <div className="mt-5 border-l-2 border-acc pl-4">
          <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
            {data.trace.label}
          </p>
          <pre className="mt-2 overflow-x-auto font-mono text-[12px] leading-[1.6] text-ink sm:text-[13px]">
            <code>{data.trace.lines.join("\n")}</code>
          </pre>
        </div>
      ) : null}
    </div>
  );
}