import type { ProjectEvaluation } from "@/components/work/projects";

interface ProjectMetricsProps {
  evaluation: ProjectEvaluation;
}

export default function ProjectMetrics({ evaluation }: ProjectMetricsProps) {
  return (
    <div>
      {/* Header Label & Summary */}
      <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-acc">
        {evaluation.headerLabel}
      </p>

      <p className="case-study-body mt-2.5 max-w-[46rem]">
        {evaluation.summary}
      </p>

      {/* Quantitative Evaluation Table (SupportIQ) */}
      {evaluation.kind === "quantitative" && evaluation.metrics ? (
        <div className="mt-6">
          <div className="overflow-x-auto border-t border-b border-line">
            <table className="w-full min-w-[34rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-line font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
                  <th scope="col" className="py-3 pr-4 font-normal">
                    Metric
                  </th>
                  <th scope="col" className="px-4 py-3 font-normal">
                    Result
                  </th>
                  <th scope="col" className="px-4 py-3 font-normal">
                    Target
                  </th>
                  <th scope="col" className="py-3 pl-4 text-right font-normal">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {evaluation.metrics.map((metric) => (
                  <tr key={metric.label}>
                    <th
                      scope="row"
                      className="case-study-row pr-4 font-sans text-[15px] font-medium text-ink sm:text-[16px]"
                    >
                      {metric.label}
                    </th>
                    <td className="case-study-row px-4 font-mono text-[14px] text-ink tabular-nums sm:text-[15px]">
                      {metric.displayValue}
                    </td>
                    <td className="case-study-row px-4 font-mono text-[12px] text-mut tabular-nums sm:text-[13px]">
                      {metric.targetLabel ?? "—"}
                    </td>
                    <td className="case-study-row pl-4 text-right font-mono text-[12px] uppercase tracking-[0.05em]">
                      <span
                        className={metric.metTarget ? "text-acc" : "text-mut"}
                      >
                        {metric.metTarget ? "Met" : "Not met"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {evaluation.datasetNote ? (
            <p className="mt-3.5 font-mono text-[12px] tracking-[0.03em] text-ink">
              {evaluation.datasetNote}
            </p>
          ) : null}

          {evaluation.disclosures && evaluation.disclosures.length > 0 ? (
            <ul className="mt-3 space-y-1.5 border-l border-line pl-3.5 font-mono text-[12px] leading-[1.6] text-mut">
              {evaluation.disclosures.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      {/* Qualitative Verified Capabilities List */}
      {evaluation.kind === "qualitative" && evaluation.verifiedCapabilities ? (
        <dl className="mt-5 divide-y divide-line border-t border-b border-line">
          {evaluation.verifiedCapabilities.map((item, idx) => (
            <div
              key={item.area}
              className="case-study-row grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-[15rem_1fr] sm:items-baseline"
            >
              <dt className="flex items-baseline gap-2.5 font-sans text-[15px] font-medium text-ink sm:text-[16px]">
                <span className="font-mono text-[12px] font-normal text-acc tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{item.area}</span>
              </dt>
              <dd className="case-study-body">{item.detail}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}