import type { ReactNode } from "react";
import Reveal from "@/components/ui/Reveal";

export type CaseStudySectionVariant = "split" | "full-width";

interface CaseStudySectionProps {
  number: string;
  title: string;
  variant?: CaseStudySectionVariant;
  children: ReactNode;
  className?: string;
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div>
      <span className="font-mono text-[12px] tracking-[0.06em] uppercase text-acc tabular-nums">
        ({number})
      </span>
      <Reveal variant="mask">
        <h2 className="case-study-heading mt-2">{title}</h2>
      </Reveal>
    </div>
  );
}

export default function CaseStudySection({
  number,
  title,
  variant = "split",
  children,
  className = "",
}: CaseStudySectionProps) {
  if (variant === "full-width") {
    return (
      <section className={`case-study-section ${className}`}>
        <div className="case-study-container">
          <div className="case-study-grid">
            <div className="lg:col-span-3">
              <SectionHeading number={number} title={title} />
            </div>
          </div>

          <div className="mt-6">{children}</div>
        </div>
      </section>
    );
  }

  return (
    <section className={`case-study-section ${className}`}>
      <div className="case-study-container">
        <div className="case-study-grid">
          <div className="lg:col-span-3">
            <SectionHeading number={number} title={title} />
          </div>

          <div className="min-w-0 lg:col-span-9">{children}</div>
        </div>
      </div>
    </section>
  );
}