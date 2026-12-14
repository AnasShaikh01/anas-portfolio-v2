"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import ArrowLink from "@/components/ui/ArrowLink";
import { JOURNEY_ITEMS } from "@/components/journey/journey-data";
import { SITE } from "@/components/constants/site";

const NEXT_ENTRY_ID = "next-opportunity";

interface IndexNavItem {
  id: string;
  number: string;
  year: string;
  label: string;
}

const INDEX_ITEMS: readonly IndexNavItem[] = [
  ...JOURNEY_ITEMS.map((item, idx) => ({
    id: item.id,
    number: String(idx + 1).padStart(2, "0"),
    year: item.year,
    label: item.company,
  })),
  {
    id: NEXT_ENTRY_ID,
    number: String(JOURNEY_ITEMS.length + 1).padStart(2, "0"),
    year: "Now",
    label: "Next",
  },
];

export default function ExperienceTimeline() {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(JOURNEY_ITEMS[0].id);
  const entryRefs = useRef(new Map<string, HTMLElement>());

  useEffect(() => {
    const entries = Array.from(entryRefs.current.entries());
    if (entries.length === 0) return;

    const intersectingIds = new Set<string>();

    const selectClosestToCenter = () => {
      if (intersectingIds.size === 0) return;

      const viewportCenter = window.innerHeight / 2;
      let closestId: string | null = null;
      let smallestDistance = Number.POSITIVE_INFINITY;

      for (const id of intersectingIds) {
        const el = entryRefs.current.get(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const entryCenter = rect.top + rect.height / 2;
        const distance = Math.abs(entryCenter - viewportCenter);

        if (distance < smallestDistance) {
          smallestDistance = distance;
          closestId = id;
        }
      }

      if (closestId) {
        setActiveId(closestId);
      }
    };

    const observer = new IntersectionObserver(
      (observerEntries) => {
        for (const entry of observerEntries) {
          const id = (entry.target as HTMLElement).dataset.entryId;
          if (!id) continue;

          if (entry.isIntersecting) {
            intersectingIds.add(id);
          } else {
            intersectingIds.delete(id);
          }
        }
        selectClosestToCenter();
      },
      {
        rootMargin: "-42% 0px -42% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );

    for (const [, el] of entries) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const setEntryRef = (id: string) => (el: HTMLElement | null) => {
    if (el) {
      entryRefs.current.set(id, el);
    } else {
      entryRefs.current.delete(id);
    }
  };

  const totalCount = String(INDEX_ITEMS.length).padStart(2, "0");

  return (
    <div className="mt-10 grid grid-cols-1 items-start gap-y-12 gap-x-[clamp(1.75rem,6vw,6rem)] min-[900px]:mt-14 min-[900px]:grid-cols-12">
      {/* Left 4/12: Sticky Heading & Interactive Index */}
      <div className="min-[900px]:col-span-4 min-[900px]:sticky min-[900px]:top-24">
        <h2 className="heading-section text-ink">
          Building through <span className="italic">experience.</span>
        </h2>

        <p className="mt-4 max-w-[22rem] text-[17px] leading-[1.65] text-mut">
          From hardware troubleshooting to building full-stack products and AI
          systems.
        </p>

        {/* Desktop Index (>= 900px) */}
        <nav
          aria-label="Experience timeline navigation"
          className="mt-10 hidden border-t border-line pt-4 min-[900px]:block"
        >
          <ol className="space-y-1">
            {INDEX_ITEMS.map((item) => {
              const isActive = activeId === item.id;

              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={[
                      "relative flex items-baseline gap-3 py-2 font-mono text-[13px] transition-[color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                      isActive
                        ? "translate-x-3 text-ink motion-reduce:translate-x-0"
                        : "text-mut hover:text-ink",
                    ].join(" ")}
                  >
                    {/* 2px Left Accent Bar */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-3 top-1/2 h-4 w-[2px] -translate-y-1/2 bg-acc transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="text-[12px] text-acc tabular-nums">
                      {item.number}
                    </span>
                    <span className="text-[12px] text-mut tabular-nums">
                      {item.year}
                    </span>
                    <span className="truncate">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ol>
        </nav>
      </div>

      {/* Right 8/12: Scroll-Driven Experience Entries */}
      <div className="min-[900px]:col-span-8">
        {JOURNEY_ITEMS.map((item, index) => {
          const isActive = activeId === item.id;
          const entryNumber = String(index + 1).padStart(2, "0");

          const stateClasses = prefersReducedMotion
            ? "opacity-100 translate-y-0"
            : isActive
              ? "min-[900px]:opacity-100 min-[900px]:translate-y-0"
              : "min-[900px]:opacity-25 min-[900px]:translate-y-9 focus-within:opacity-100 focus-within:translate-y-0";

          return (
            <article
              key={item.id}
              id={item.id}
              ref={setEntryRef(item.id)}
              data-entry-id={item.id}
              className={[
                "flex scroll-mt-24 flex-col justify-center border-t border-line py-11 min-[900px]:min-h-[75svh] min-[900px]:py-14",
                "transition-[opacity,transform] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                stateClasses,
              ].join(" ")}
            >
              {/* 1. Entry Counter & Duration */}
              <div className="flex flex-wrap items-baseline justify-between gap-3 font-mono text-[12px] tracking-[0.06em] uppercase text-mut tabular-nums">
                <span>
                  {entryNumber} / {totalCount}
                </span>
                <span>{item.range}</span>
              </div>

              {/* 2. Large Serif Year */}
              <p className="heading-exp-year mt-4 text-ink tabular-nums">
                {item.year}
              </p>

              {/* 3. Serif Job Designation */}
              <h3 className="heading-exp-role mt-3 text-ink">{item.role}</h3>

              {/* 4. Accent Company Name */}
              <p className="mt-2 font-mono text-[13px] tracking-[0.04em] uppercase text-acc">
                {item.company}
              </p>

              {/* 5. Two-Sentence Professional Summary */}
              <p className="mt-5 max-w-[38rem] text-[17px] leading-[1.65] text-mut">
                {item.summary}
              </p>

              {/* 6. Two-Column Layout: What I Did & Built With */}
              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-6 sm:grid-cols-12">
                <div className="sm:col-span-8">
                  <h4 className="mono-label">What I did</h4>
                  <ol className="mt-3 divide-y divide-line border-t border-b border-line">
                    {item.highlights.map((highlight, hIdx) => (
                      <li
                        key={highlight}
                        className="grid grid-cols-[2rem_1fr] items-baseline gap-2 py-2.5 text-[15px] leading-[1.55] text-ink/90"
                      >
                        <span className="font-mono text-[12px] text-acc tabular-nums">
                          {String(hIdx + 1).padStart(2, "0")}
                        </span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="sm:col-span-4">
                  <h4 className="mono-label">Built with</h4>
                  <ul className="mt-3 space-y-1.5 font-mono text-[13px] leading-[1.6] text-mut">
                    {item.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}

        {/* Final Entry: Next Availability */}
        <article
          id={NEXT_ENTRY_ID}
          ref={setEntryRef(NEXT_ENTRY_ID)}
          data-entry-id={NEXT_ENTRY_ID}
          className={[
            "flex scroll-mt-24 flex-col justify-center border-t border-line py-11 min-[900px]:min-h-[60svh] min-[900px]:py-14",
            "transition-[opacity,transform] duration-900 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            prefersReducedMotion
              ? "opacity-100 translate-y-0"
              : activeId === NEXT_ENTRY_ID
                ? "min-[900px]:opacity-100 min-[900px]:translate-y-0"
                : "min-[900px]:opacity-25 min-[900px]:translate-y-9 focus-within:opacity-100 focus-within:translate-y-0",
          ].join(" ")}
        >
          <div className="font-mono text-[12px] tracking-[0.06em] uppercase text-mut tabular-nums">
            {totalCount} / {totalCount}
          </div>

          <h3 className="heading-exp-year mt-4 italic text-ink">Next</h3>

          <p className="mt-4 max-w-[30rem] text-[17px] leading-[1.65] text-mut">
            {SITE.availability}. Looking to contribute to engineering teams
            building applied AI systems and full-stack products.
          </p>

          <div className="mt-6 font-mono text-[13px]">
            <ArrowLink href="/#contact">Let’s talk</ArrowLink>
          </div>
        </article>
      </div>
    </div>
  );
}