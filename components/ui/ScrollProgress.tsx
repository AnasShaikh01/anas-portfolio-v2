"use client";

import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      const bar = barRef.current;
      if (!bar) return;

      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;

      if (scrollable <= 0) {
        bar.style.transform = "scaleX(0)";
        return;
      }

      const progress = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("app:loader-complete", onScrollOrResize);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("app:loader-complete", onScrollOrResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="site-scroll-progress pointer-events-none fixed left-0 top-0 z-[60] h-[2px] w-full transition-opacity duration-300"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-acc"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}