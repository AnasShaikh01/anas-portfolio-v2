import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import type { FeaturedProject } from "@/components/work/projects";

interface CaseStudyHeaderProps {
  project: FeaturedProject;
}

function renderTitleWithItalic(title: string, italicWord?: string) {
  if (!italicWord || !title.includes(italicWord)) {
    return title;
  }
  const parts = title.split(italicWord);
  return (
    <>
      {parts[0]}
      <span className="italic">{italicWord}</span>
      {parts.slice(1).join(italicWord)}
    </>
  );
}

export default function CaseStudyHeader({ project }: CaseStudyHeaderProps) {
  return (
    <header className="border-b border-line py-8 sm:py-10 lg:py-12">
      <div className="case-study-container">
        {/* Back Link */}
        <div className="font-mono text-[12px] sm:text-[13px]">
          <ArrowLink href="/#work">Back to work</ArrowLink>
        </div>

        {/* Project Number, Category & Development Status */}
        <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[12px] tracking-[0.06em] uppercase text-mut sm:mt-6">
          <span className="text-acc tabular-nums">({project.number})</span>
          <span aria-hidden="true">·</span>
          <span>{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="text-ink">{project.status}</span>
        </div>

        {/* Sole Page H1 (44–76px serif) */}
        <Reveal variant="mask" trigger="mount">
          <h1 className="mt-3 font-serif text-[clamp(2.75rem,5vw,4.75rem)] font-normal leading-[1.02] tracking-[-0.02em] text-ink">
            {renderTitleWithItalic(project.title, project.italicTitleWord)}
          </h1>
        </Reveal>

        {/* Concise Project Description */}
        <p className="mt-3.5 max-w-[45rem] text-[16px] leading-[1.6] text-mut sm:text-[17px]">
          {project.description}
        </p>

        {/* Four-Column Metadata Strip */}
        <dl className="mt-6 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-line pt-5 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
              Role
            </dt>
            <dd className="mt-1 font-mono text-[12px] leading-[1.5] text-ink sm:text-[13px]">
              {project.role}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
              Year
            </dt>
            <dd className="mt-1 font-mono text-[12px] leading-[1.5] text-ink tabular-nums sm:text-[13px]">
              {project.year}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
              Technologies
            </dt>
            <dd className="mt-1 font-mono text-[12px] leading-[1.55] text-ink sm:text-[13px]">
              {project.stack.join(" / ")}
            </dd>
          </div>

          <div>
            <dt className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
              Links
            </dt>
            <dd className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[12px] sm:text-[13px]">
              <ArrowLink href={project.links.github} external>
                GitHub
              </ArrowLink>
              {project.links.live ? (
                <ArrowLink href={project.links.live} external>
                  Live
                </ArrowLink>
              ) : null}
              {project.links.paper ? (
                <ArrowLink href={project.links.paper} external>
                  Paper
                </ArrowLink>
              ) : null}
            </dd>
          </div>
        </dl>
      </div>
    </header>
  );
}