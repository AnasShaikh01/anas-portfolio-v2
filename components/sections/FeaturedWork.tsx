import SectionHeader from "@/components/ui/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import ProjectSpread from "@/components/work/ProjectSpread";
import MoreProjects from "@/components/work/MoreProjects";
import CursorCard from "@/components/work/CursorCard";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
} from "@/components/work/projects";

export default function FeaturedWork() {
  const featuredCount = String(FEATURED_PROJECTS.length).padStart(2, "0");
  const moreCount = String(MORE_PROJECTS.length).padStart(2, "0");

  return (
    <section
      id="work"
      data-work-section
      className="site-section border-b border-line"
    >
      <div className="site-container">
        <Reveal variant="fade">
          <SectionHeader
            number="02"
            label="Work"
            note={`${featuredCount} featured · ${moreCount} more`}
          />

          <h2 className="heading-section mt-6 max-w-[36rem] text-ink">
            Systems, applications and the{" "}
            <span className="italic">engineering</span> behind them.
          </h2>
        </Reveal>

        {/* Three-Column Structured Editorial Spreads */}
        <div className="mt-10 border-b border-line sm:mt-14">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectSpread key={project.slug} project={project} />
          ))}
        </div>

        {/* Hairline Editorial Directory for Additional Builds */}
        <MoreProjects />
      </div>

      {/* Shared Delegated Cursor Card */}
      <CursorCard />
    </section>
  );
}