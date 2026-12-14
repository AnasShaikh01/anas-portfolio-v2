import Link from "next/link";
import AgentLog from "@/components/hero/AgentLog";
import ArrowLink from "@/components/ui/ArrowLink";
import Reveal from "@/components/ui/Reveal";
import { LINKS } from "@/components/constants/links";
import { SITE } from "@/components/constants/site";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between border-b border-line"
    >
      {/* Decorative 96px Grid Background Layer */}
      <div
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0 -z-10"
      />

      {/* Main Two-Column Content */}
      <div className="site-container my-auto py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left Column: Headline, Description, Editorial Links */}
          <div className="md:col-span-7">
            <Reveal variant="mask" trigger="ready" delay={0.1}>
              <h1 className="heading-hero !leading-[0.95] !tracking-[-0.02em] text-ink">
                Building software.
                <br />
                Engineering <span className="italic">intelligence.</span>
              </h1>
            </Reveal>

            <Reveal variant="fade" trigger="ready" delay={0.2}>
              <p className="mt-6 max-w-[34rem] text-[17px] leading-[1.65] text-mut sm:mt-8">
                I build AI systems, agentic workflows, and full-stack
                applications, with a focus on how they work beyond the
                interface.
              </p>
            </Reveal>

            <Reveal variant="fade" trigger="ready" delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-10">
                <ArrowLink href="/#work">View selected work</ArrowLink>
                <ArrowLink href={LINKS.resume} external>
                  Resume
                </ArrowLink>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Agent Execution Trace */}
          <div className="md:col-span-5">
            <Reveal variant="fade" trigger="ready" delay={0.25}>
              <AgentLog />
            </Reveal>
          </div>
        </div>
      </div>

      {/* Bottom Information Strip */}
      <div className="border-t border-line">
        <Reveal variant="fade" trigger="ready" delay={0.35} offsetY={6}>
          <div className="site-container flex items-center justify-between gap-4 py-4 font-mono text-[13px] tracking-[0.02em] text-mut">
            <Link
              href="/#about"
              className="transition-colors duration-200 hover:text-ink"
            >
              Scroll ↓
            </Link>

            <span className="text-right">{SITE.role}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}