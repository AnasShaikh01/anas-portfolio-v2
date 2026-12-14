import Link from "next/link";
import ArrowLink from "@/components/ui/ArrowLink";
import type { FeaturedProject } from "@/components/work/projects";

interface NextProjectProps {
  project: FeaturedProject;
}

export default function NextProject({ project }: NextProjectProps) {
  return (
    <section aria-label="Next case study" className="py-10 sm:py-12">
      <div className="case-study-container">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-3.5">
          <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
            Next case study
          </span>
          <div className="font-mono text-[12px] sm:text-[13px]">
            <ArrowLink href="/#work">Back to work</ArrowLink>
          </div>
        </div>

        <Link
          href={`/work/${project.slug}`}
          className="group mt-6 grid grid-cols-[1fr_auto] items-center gap-6"
        >
          <div className="min-w-0">
            <p className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut">
              <span className="text-acc tabular-nums">({project.number})</span>{" "}
              · {project.category} · {project.year}
            </p>

            <h2 className="mt-2 font-serif text-[clamp(2.25rem,4vw,3rem)] font-normal leading-[1.08] tracking-[-0.02em] text-ink transition-colors duration-200 group-hover:text-acc">
              {project.title}
            </h2>

            <p className="case-study-body mt-2 max-w-[44rem]">
              {project.description}
            </p>
          </div>

          <span
            aria-hidden="true"
            className="font-mono text-[22px] text-mut transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-acc motion-reduce:transition-none sm:text-[26px]"
          >
            ↗
          </span>
        </Link>
      </div>
    </section>
  );
}