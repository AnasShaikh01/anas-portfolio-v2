import ArrowLink from "@/components/ui/ArrowLink";
import CopyEmail from "@/components/ui/CopyEmail";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import { LINKS } from "@/components/constants/links";
import { SITE } from "@/components/constants/site";

export default function Contact() {
  return (
    <section id="contact" className="site-section">
      <div className="site-container flex flex-col items-center text-center">
        {/* Availability Pill */}
        <Reveal variant="fade">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2 font-mono text-[12px] tracking-[0.03em] text-mut sm:text-[13px]">
            <span
              aria-hidden="true"
              className="animate-pulse-dot h-2 w-2 shrink-0 rounded-full bg-acc"
            />
            <span>{SITE.availability}</span>
          </div>
        </Reveal>

        {/* Accent Rule */}
        <Reveal variant="fade" delay={0.06}>
          <div
            aria-hidden="true"
            className="mt-6 h-px w-12 bg-acc sm:mt-7"
          />
        </Reveal>

        {/* Editorial Contact Heading */}
        <Reveal variant="mask" delay={0.1}>
          <h2 className="heading-contact mt-6 pb-2 text-ink sm:mt-8">
            Let’s <span className="italic">connect.</span>
          </h2>
        </Reveal>

        {/* Primary Pill CTA */}
        <Reveal variant="fade" delay={0.16}>
          <div className="mt-8 sm:mt-10">
            <PillButton href={`mailto:${SITE.email}`}>
              <span>Start a conversation</span>
              <span
                aria-hidden="true"
                className="font-mono text-[0.9em] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              >
                ↗
              </span>
            </PillButton>
          </div>
        </Reveal>

        {/* Editorial Social & Copy Email Links */}
        <Reveal variant="fade" delay={0.22}>
          <nav
            aria-label="Contact and social links"
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 font-mono text-[13px] sm:mt-10 sm:gap-x-8"
          >
            <ArrowLink href={LINKS.github} external>
              GitHub
            </ArrowLink>
            <ArrowLink href={LINKS.linkedin} external>
              LinkedIn
            </ArrowLink>
            <ArrowLink href={LINKS.resume} external>
              Resume
            </ArrowLink>
            <CopyEmail />
          </nav>
        </Reveal>
      </div>
    </section>
  );
}