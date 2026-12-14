import ExperienceTimeline from "@/components/journey/ExperienceTimeline";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";

export default function Journey() {
  return (
    <section
      id="experience"
      className="site-section border-b border-line"
    >
      <div className="site-container">
        <Reveal variant="fade">
          <SectionHeader
            number="04"
            label="Experience"
            note="2022 — Present"
          />
        </Reveal>

        <ExperienceTimeline />
      </div>
    </section>
  );
}