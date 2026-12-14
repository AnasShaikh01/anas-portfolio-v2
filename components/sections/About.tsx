import Datasheet from "@/components/about/Datasheet";
import {
  ABOUT_PARAGRAPHS,
  ABOUT_STATEMENT,
  HOW_I_WORK,
} from "@/components/about/about-data";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { SITE } from "@/components/constants/site";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="site-section border-b border-line"
    >
      <div className="site-container">
        {/* Full-Width Section Header */}
        <Reveal variant="fade">
          <SectionHeader
            number="01"
            label="About"
            note={SITE.role}
          />
        </Reveal>

        {/* Two-Column Editorial Layout (items-start required for sticky) */}
        <div className="mt-10 grid grid-cols-1 items-start gap-12 sm:mt-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Left Column: Sticky Datasheet on Desktop Viewports >= 700px Tall */}
          <div className="lg:col-span-5 lg:[@media(min-height:700px)]:sticky lg:[@media(min-height:700px)]:top-24">
            <Reveal variant="fade">
              <Datasheet />
            </Reveal>
          </div>

          {/* Right Column: Statement, Paragraphs & How I Work */}
          <div className="lg:col-span-7">
            <Reveal variant="mask">
              <h2 className="heading-section !leading-[1.02] !tracking-[-0.02em] text-ink">
                {ABOUT_STATEMENT.lead}{" "}
                <span className="italic">{ABOUT_STATEMENT.emphasis}</span>
              </h2>
            </Reveal>

            <Reveal variant="fade" delay={0.1}>
              <div className="mt-6 max-w-[38rem] space-y-5 text-[17px] leading-[1.65] text-mut sm:mt-8">
                {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* How I Work */}
            <div className="mt-10 border-t border-line pt-8 sm:mt-12 sm:pt-10">
              <Reveal variant="fade">
                <h3 className="mono-label">How I work</h3>
              </Reveal>

              <ol className="mt-6 divide-y divide-line border-b border-line">
                {HOW_I_WORK.map((item, index) => (
                  <li key={item.number}>
                    <Reveal variant="fade" delay={index * 0.05}>
                      <div className="grid grid-cols-[2.5rem_1fr] items-baseline gap-x-3 gap-y-1.5 py-4 sm:grid-cols-[2.5rem_minmax(0,11fr)_minmax(0,14fr)] sm:gap-x-4 sm:py-5">
                        <span className="font-mono text-[13px] tracking-[0.04em] text-acc">
                          {item.number}
                        </span>
                        <h4 className="font-sans text-[17px] font-medium leading-[1.4] text-ink">
                          {item.title}
                        </h4>
                        <p className="col-start-2 text-[16px] leading-[1.6] text-mut sm:col-start-auto">
                          {item.description}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}