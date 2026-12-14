import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { SKILL_PILLARS } from "@/components/skills/skills-data";
import { FEATURED_PROJECTS } from "@/components/work/projects";

const FEATURED_SLUGS = new Set<string>(
  FEATURED_PROJECTS.map((project) => project.slug)
);

export default function Skills() {
  const pillarCount = String(SKILL_PILLARS.length).padStart(2, "0");

  return (
    <section id="skills" className="site-section border-b border-line">
      <div className="site-container">
        <Reveal variant="fade">
          <SectionHeader
            number="03"
            label="Skills"
            note={`${pillarCount} core pillars`}
          />

          <h2 className="heading-section mt-6 max-w-[36rem] text-ink">
            Capabilities across <span className="italic">AI systems</span> and
            full-stack engineering.
          </h2>
        </Reveal>

        {/* Continuous Editorial Pillar List */}
        <div className="mt-10 divide-y divide-line border-t border-b border-line sm:mt-12 [@media(hover:hover)_and_(pointer:fine)]:has([data-pillar-row]:hover)_[data-pillar-row]:not(:hover):not(:focus-within):opacity-85">
          {SKILL_PILLARS.map((pillar, index) => (
            <article
              key={pillar.id}
              data-pillar-row
              className="group py-7 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:py-9"
            >
              <div className="grid grid-cols-1 gap-y-5 lg:grid-cols-[8%_42%_50%] lg:items-start lg:gap-x-0">
                {/* Column 1 (8%): Editorial Number */}
                <div className="font-mono text-[13px] tracking-[0.06em] text-mut tabular-nums transition-colors duration-300 group-hover:text-acc">
                  {pillar.number}
                </div>

                {/* Column 2 (42%): Serif Title & Concise Description */}
                <div className="min-w-0 lg:pr-6">
                  <Reveal variant="mask" delay={index * 0.04}>
                    <h3 className="font-serif text-[clamp(1.875rem,3.6vw,3.25rem)] font-normal leading-[1.06] tracking-[-0.02em] text-ink">
                      {pillar.title}
                    </h3>
                  </Reveal>

                  <Reveal variant="fade" delay={0.06 + index * 0.04}>
                    <p className="mt-3 max-w-[26rem] text-[17px] leading-[1.65] text-mut">
                      {pillar.description}
                    </p>
                  </Reveal>
                </div>

                {/* Column 3 (50%): Grouped Technologies & Verified Project References */}
                <Reveal variant="fade" delay={0.08 + index * 0.04}>
                  <div className="min-w-0 lg:pl-4">
                    <dl className="divide-y divide-line border-t border-b border-line">
                      {pillar.groups.map((group) => (
                        <div
                          key={group.label}
                          className="grid grid-cols-1 gap-x-5 gap-y-1 py-3 sm:grid-cols-[minmax(0,34%)_minmax(0,1fr)] sm:items-baseline"
                        >
                          <dt className="font-mono text-[12px] tracking-[0.05em] uppercase text-mut">
                            {group.label}
                          </dt>
                          <dd className="text-[16px] leading-[1.6] text-ink sm:text-[17px]">
                            {group.items.join(", ")}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Used In Line (auto-links only active featured case studies) */}
                    <p className="mt-3.5 font-mono text-[13px] leading-[1.6] text-mut">
                      <span>Used in — </span>
                      {pillar.usedIn.map((project, projectIdx) => {
                        const slug = project.slug;
                        const hasCaseStudy =
                          typeof slug === "string" && FEATURED_SLUGS.has(slug);

                        return (
                          <span key={project.name}>
                            {hasCaseStudy ? (
                              <Link
                                href={`/work/${slug}`}
                                className="border-b border-acc/50 pb-0.5 text-ink transition-colors duration-200 hover:border-acc hover:text-acc"
                              >
                                {project.name}
                              </Link>
                            ) : (
                              <span className="text-ink">{project.name}</span>
                            )}
                            {projectIdx < pillar.usedIn.length - 1 ? " · " : ""}
                          </span>
                        );
                      })}
                    </p>
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}