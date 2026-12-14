import AgentArchitecture from "@/components/work/diagrams/AgentArchitecture";
import SupportIQArchitecture from "@/components/work/diagrams/SupportIQArchitecture";
import NoorArchitecture from "@/components/work/diagrams/NoorArchitecture";
import type {
  ArchitectureDiagramId,
  ProjectCaseStudy,
} from "@/components/work/projects";

interface ArchitectureFlowProps {
  architectureId: ArchitectureDiagramId;
  meta: ProjectCaseStudy["architectureMeta"];
}

function DiagramRenderer({ id }: { id: ArchitectureDiagramId }) {
  switch (id) {
    case "agent":
      return <AgentArchitecture />;
    case "supportiq":
      return <SupportIQArchitecture />;
    case "noor":
      return <NoorArchitecture />;
  }
}

export default function ArchitectureFlow({
  architectureId,
  meta,
}: ArchitectureFlowProps) {
  return (
    <figure className="w-full">
      {/* Figure Header & Legend */}
      <div className="flex flex-col justify-between gap-3 border-b border-line pb-3.5 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-acc">
            {meta.figureNumber}
          </span>
          <h3 className="mt-1 font-sans text-[16px] font-medium text-ink sm:text-[17px]">
            {meta.title}
          </h3>
        </div>

        {/* Legend */}
        <ul
          aria-label="Diagram connector legend"
          className="flex flex-wrap items-center gap-x-5 gap-y-1.5 font-mono text-[12px] text-mut"
        >
          {meta.legend.map((item) => (
            <li key={item.label} className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className={[
                  "inline-block w-5",
                  item.style === "solid"
                    ? "border-t border-ink"
                    : item.style === "dashed"
                      ? "border-t border-dashed border-mut"
                      : "border-t border-dashed border-acc",
                ].join(" ")}
              />
              <span>{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Mobile Scroll Hint */}
      <p className="mt-3 font-mono text-[12px] text-mut md:hidden">
        Scroll horizontally to inspect full diagram →
      </p>

      {/* Responsive SVG Container (960px viewBox preserves label legibility) */}
      <div className="mt-3 w-full overflow-x-auto border border-line bg-bg p-4 sm:mt-4 sm:p-6">
        <div className="min-w-[820px]">
          <DiagramRenderer id={architectureId} />
        </div>
      </div>

      {/* Technical Caption */}
      <figcaption className="mt-3 font-mono text-[12px] leading-[1.6] text-mut">
        {meta.caption}
      </figcaption>
    </figure>
  );
}