import Reveal from "@/components/ui/Reveal";
import { MORE_PROJECTS } from "@/components/work/projects";
import { LINKS } from "@/components/constants/links";

export default function MoreProjects() {
  const moreCount = String(MORE_PROJECTS.length).padStart(2, "0");

  return (
    <div className="mt-12 border-t border-line pt-8 sm:mt-14 sm:pt-10">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <span className="mono-label">More builds</span>
        <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut tabular-nums">
          {moreCount} projects
        </span>
      </div>

      <ul className="mt-5 divide-y divide-line border-t border-b border-line">
        {MORE_PROJECTS.map((project, index) => (
          <li key={project.id}>
            <Reveal variant="fade" delay={index * 0.03}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor-type="more"
                data-cursor-id={project.id}
                className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1.5 py-3.5 transition-colors duration-200 hover:text-acc lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)_minmax(0,2fr)_minmax(0,0.85fr)_auto]"
              >
                {/* Name */}
                <span className="font-serif text-[21px] leading-[1.2] tracking-[-0.01em] text-ink transition-colors duration-200 group-hover:text-acc sm:text-[23px]">
                  {project.name}
                </span>

                {/* Category */}
                <span className="col-start-1 font-mono text-[12px] tracking-[0.04em] uppercase text-mut lg:col-start-auto">
                  {project.category}
                </span>

                {/* One-Line Description (Mobile + Desktop) */}
                <span className="col-span-2 text-[14px] leading-[1.5] text-mut sm:text-[15px] lg:col-span-1">
                  {project.oneLiner}
                </span>

                {/* Primary Stack (Desktop) */}
                <span className="hidden font-mono text-[12px] text-mut lg:block">
                  {project.stack.slice(0, 3).join(" / ")}
                </span>

                {/* External Arrow */}
                <span
                  aria-hidden="true"
                  className="col-start-2 row-start-1 justify-self-end font-mono text-[13px] text-mut transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-acc motion-reduce:transition-none lg:col-start-auto lg:row-start-auto"
                >
                  ↗
                </span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>

      {/* GitHub Archive Link */}
      <div className="mt-5 font-mono text-[13px]">
        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-baseline gap-1.5 text-mut transition-colors duration-200 hover:text-acc"
        >
          <span>Explore all repositories on GitHub</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
          >
            ↗
          </span>
        </a>
      </div>
    </div>
  );
}