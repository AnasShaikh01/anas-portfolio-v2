import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import type { FeaturedProject } from "@/components/work/projects";

interface ProjectSpreadProps {
  project: FeaturedProject;
}

export default function ProjectSpread({ project }: ProjectSpreadProps) {
  const primaryStack = project.stack.slice(0, 3).join(" / ");

  return (
    <article className="border-t border-line py-10 sm:py-14">
      <Reveal variant="fade">
        <div className="grid grid-cols-1 gap-y-5 lg:grid-cols-[8%_42%_50%] lg:items-baseline lg:gap-x-0">
          {/* Column 1 (8%): Index Number */}
          <div className="font-mono text-[13px] tracking-[0.06em] text-acc tabular-nums">
            {project.number}
          </div>

          {/* Column 2 (42%): Project Identity */}
          <div className="lg:pr-10">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-[12px] tracking-[0.06em] uppercase text-mut tabular-nums">
              <span>{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h3 className="heading-project-featured mt-2.5 text-ink">
              <Link
                href={`/work/${project.slug}`}
                data-cursor-type="featured"
                data-cursor-id={project.slug}
                className="transition-colors duration-200 hover:text-acc"
              >
                {project.title}
              </Link>
            </h3>

            <p className="mt-3 font-mono text-[13px] leading-[1.5] text-mut">
              {primaryStack}
            </p>
          </div>

          {/* Column 3 (50%): Engineering Overview */}
          <div className="lg:pl-6">
            <p className="max-w-[34rem] text-[17px] leading-[1.65] text-ink">
              {project.description}
            </p>

            <p className="mt-3 font-mono text-[12px] tracking-[0.04em] text-mut">
              {project.capabilities}
            </p>

            <div className="mt-5 font-mono text-[13px]">
              <Link
                href={`/work/${project.slug}`}
                data-cursor-type="featured"
                data-cursor-id={project.slug}
                className="group inline-flex items-baseline gap-1.5 border-b border-ink/40 pb-0.5 text-ink transition-colors duration-200 hover:border-acc hover:text-acc"
              >
                <span>Read case study</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </article>
  );
}