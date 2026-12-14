"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/components/constants/site";

type LoaderPhase =
  | "idle"
  | "entering"
  | "progressing"
  | "holding"
  | "exiting"
  | "complete";

interface LoaderProps {
  year: number;
}

const STORAGE_KEY = "portfolio-intro-played";
const MAX_FONT_WAIT_MS = 350;
const ENTRANCE_LEAD_MS = 150;
const PROGRESS_DURATION_MS = 1400;
const COMPLETION_HOLD_MS = 250;
const PANEL_EXIT_MS = 900;
const ABSOLUTE_FAILSAFE_MS = 4000;

export default function Loader({ year }: LoaderProps) {
  const [phase, setPhase] = useState<LoaderPhase>("idle");
  const [progress, setProgress] = useState<number>(0);

  const overlayRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef<boolean>(false);
  const completedRef = useRef<boolean>(false);
  const readyDispatchedRef = useRef<boolean>(false);
  const lastIntRef = useRef<number>(0);

  useEffect(() => {
    const root = document.documentElement;
    const shell = document.getElementById("site-shell");

    let cancelled = false;
    let rafId = 0;
    let fontWaitTimer = 0;
    let enterTimer = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let fallbackFailsafeTimer = 0;

    const clearPlaybackTimers = () => {
      window.clearTimeout(fontWaitTimer);
      window.clearTimeout(enterTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
      window.cancelAnimationFrame(rafId);
    };

    const dispatchReadyOnce = () => {
      if (readyDispatchedRef.current) return;
      readyDispatchedRef.current = true;
      window.dispatchEvent(new Event("app:ready"));
    };

    const syncCompletedReactState = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      readyDispatchedRef.current = true;
      clearPlaybackTimers();
      window.clearTimeout(fallbackFailsafeTimer);
      setPhase("complete");
    };

    const resolveSkipped = () => {
      if (completedRef.current) return;
      completedRef.current = true;
      clearPlaybackTimers();

      if (window.__portfolioLoaderFailsafe) {
        window.clearTimeout(window.__portfolioLoaderFailsafe);
        window.__portfolioLoaderFailsafe = undefined;
      }

      root.removeAttribute("data-loader");
      root.setAttribute("data-ready", "true");
      root.setAttribute("data-loader-complete", "true");
      shell?.removeAttribute("inert");

      dispatchReadyOnce();
      window.dispatchEvent(new Event("app:loader-complete"));
      setPhase("complete");
    };

    const resolveCompleted = (persistSession: boolean) => {
      if (completedRef.current) return;
      completedRef.current = true;
      clearPlaybackTimers();
      window.clearTimeout(fallbackFailsafeTimer);

      if (window.__portfolioLoaderFailsafe) {
        window.clearTimeout(window.__portfolioLoaderFailsafe);
        window.__portfolioLoaderFailsafe = undefined;
      }

      if (persistSession) {
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          // Ignore storage restrictions
        }
      }

      root.removeAttribute("data-loader");
      root.setAttribute("data-ready", "true");
      root.setAttribute("data-loader-complete", "true");
      shell?.removeAttribute("inert");

      dispatchReadyOnce();
      window.dispatchEvent(new Event("app:loader-complete"));
      setPhase("complete");
    };

    // If LoaderScript skipped or already resolved the intro, exit cleanly
    if (
      root.getAttribute("data-loader") !== "active" ||
      root.getAttribute("data-loader-complete") === "true"
    ) {
      resolveSkipped();
      return;
    }

    // Lock underlying site content from focus and interaction
    shell?.setAttribute("inert", "");
    window.scrollTo(0, 0);

    // Synchronize React state if external emergency completion triggers
    const handleExternalComplete = () => {
      if (!cancelled) {
        syncCompletedReactState();
      }
    };

    const attributeObserver = new MutationObserver(() => {
      if (
        root.getAttribute("data-loader-complete") === "true" ||
        root.getAttribute("data-loader") !== "active"
      ) {
        handleExternalComplete();
      }
    });
    attributeObserver.observe(root, {
      attributes: true,
      attributeFilter: ["data-loader", "data-loader-complete"],
    });
    window.addEventListener("app:loader-complete", handleExternalComplete);

    const originalEmergencyComplete = window.__portfolioLoaderEmergencyComplete;
    window.__portfolioLoaderEmergencyComplete = () => {
      originalEmergencyComplete?.();
      handleExternalComplete();
    };

    // Keep LoaderScript's original 4s fail-safe intact; add fallback only if absent
    if (!window.__portfolioLoaderFailsafe) {
      fallbackFailsafeTimer = window.setTimeout(() => {
        if (!cancelled) {
          resolveCompleted(true);
        }
      }, ABSOLUTE_FAILSAFE_MS);
    }

    // Release immediately if user enables reduced motion mid-playback
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches && !cancelled) {
        resolveCompleted(true);
      }
    };
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    const beginSequence = () => {
      if (
        cancelled ||
        completedRef.current ||
        startedRef.current ||
        root.getAttribute("data-loader") !== "active"
      ) {
        return;
      }
      startedRef.current = true;

      lastIntRef.current = 0;
      setProgress(0);
      setPhase("entering");

      enterTimer = window.setTimeout(() => {
        if (cancelled || completedRef.current) return;
        setPhase("progressing");

        const startTime = performance.now();

        const tick = (now: number) => {
          if (cancelled || completedRef.current) return;

          const elapsed = now - startTime;
          const rawRatio = Math.min(elapsed / PROGRESS_DURATION_MS, 1);
          const easedRatio = 1 - Math.pow(1 - rawRatio, 2.2);

          if (overlayRef.current) {
            overlayRef.current.style.setProperty(
              "--loader-progress",
              easedRatio.toFixed(4)
            );
          }

          const nextInt = rawRatio >= 1 ? 100 : Math.floor(easedRatio * 100);
          if (nextInt !== lastIntRef.current) {
            lastIntRef.current = nextInt;
            setProgress(nextInt);
          }

          if (rawRatio < 1) {
            rafId = window.requestAnimationFrame(tick);
            return;
          }

          setPhase("holding");

          holdTimer = window.setTimeout(() => {
            if (
              cancelled ||
              completedRef.current ||
              root.getAttribute("data-loader-complete") === "true"
            ) {
              return;
            }

            setPhase("exiting");
            root.setAttribute("data-loader", "active");
            root.setAttribute("data-ready", "true");
            root.setAttribute("data-loader-complete", "false");
            dispatchReadyOnce();

            exitTimer = window.setTimeout(() => {
              if (!cancelled) {
                resolveCompleted(true);
              }
            }, PANEL_EXIT_MS);
          }, COMPLETION_HOLD_MS);
        };

        rafId = window.requestAnimationFrame(tick);
      }, ENTRANCE_LEAD_MS);
    };

    startedRef.current = false;

    fontWaitTimer = window.setTimeout(beginSequence, MAX_FONT_WAIT_MS);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          window.clearTimeout(fontWaitTimer);
          beginSequence();
        })
        .catch(() => {
          window.clearTimeout(fontWaitTimer);
          beginSequence();
        });
    }

    return () => {
      cancelled = true;
      clearPlaybackTimers();
      window.clearTimeout(fallbackFailsafeTimer);
      attributeObserver.disconnect();
      window.removeEventListener("app:loader-complete", handleExternalComplete);
      window.__portfolioLoaderEmergencyComplete = originalEmergencyComplete;
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
    };
  }, []);

  if (phase === "complete") {
    return null;
  }

  const isEntered =
    phase === "entering" ||
    phase === "progressing" ||
    phase === "holding" ||
    phase === "exiting";
  const isExiting = phase === "exiting";
  const isReadyStatus = phase === "holding" || phase === "exiting";

  const words = SITE.name.split(" ");
  let globalLetterIndex = 0;

  return (
    <div
      ref={overlayRef}
      data-phase={phase}
      className={`portfolio-loader ${isEntered ? "is-entered" : ""} ${
        isExiting ? "is-exiting" : ""
      }`}
    >
      {/* Screen-Reader-Only Status Announcement */}
      <span role="status" aria-live="polite" className="sr-only">
        {isReadyStatus
          ? `${SITE.name}. ${SITE.loader.finalStatus}`
          : `${SITE.name}. ${SITE.loader.initialStatus}`}
      </span>

      {/* Top Panel (contains center-out accent seam) */}
      <div
        aria-hidden="true"
        className="portfolio-loader-panel portfolio-loader-panel-top"
      >
        <div className="site-container portfolio-loader-top-safe flex w-full items-center justify-between font-mono text-[12px] tracking-[0.06em] uppercase text-mut sm:text-[13px]">
          <span className="portfolio-loader-fade">
            {SITE.loader.topLeftLabel}
          </span>
          <span className="portfolio-loader-fade tabular-nums">{year}</span>
        </div>

        {/* Masked Name Letters Grouped by Word (Surname Italicized) */}
        <div className="site-container mt-auto pb-5 sm:pb-6">
          <div className="portfolio-loader-name text-center">
            {words.map((word, wordIndex) => {
              const isSurname = wordIndex > 0;
              return (
                <span
                  key={`${word}-${wordIndex}`}
                  className={`portfolio-loader-word ${
                    isSurname ? "portfolio-loader-word-italic" : ""
                  }`}
                >
                  {Array.from(word).map((char) => {
                    const delayMs = globalLetterIndex * 45;
                    globalLetterIndex += 1;
                    return (
                      <span
                        key={globalLetterIndex}
                        className="portfolio-loader-letter-mask"
                      >
                        <span
                          className="portfolio-loader-letter"
                          style={{ transitionDelay: `${delayMs}ms` }}
                        >
                          {char}
                        </span>
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </div>
        </div>

        {/* Center-Out Accent Progress Seam */}
        <div className="portfolio-loader-seam">
          <div className="portfolio-loader-seam-fill" />
        </div>
      </div>

      {/* Bottom Panel */}
      <div
        aria-hidden="true"
        className="portfolio-loader-panel portfolio-loader-panel-bottom"
      >
        <div className="site-container pt-5 sm:pt-6">
          <p className="portfolio-loader-fade text-center font-mono text-[12px] tracking-[0.06em] uppercase text-mut sm:text-[13px]">
            {SITE.role}
          </p>
        </div>

        <div className="site-container portfolio-loader-bottom-safe mt-auto">
          <div className="relative flex items-end justify-between gap-4 pt-4">
            <span className="portfolio-loader-corner portfolio-loader-corner-left" />
            <span className="portfolio-loader-corner portfolio-loader-corner-right" />

            <span className="portfolio-loader-fade font-mono text-[12px] tracking-[0.06em] uppercase text-mut sm:text-[13px]">
              {isReadyStatus
                ? SITE.loader.finalStatus
                : SITE.loader.initialStatus}
            </span>

            <div className="portfolio-loader-fade flex items-baseline gap-1">
              <span className="portfolio-loader-counter font-serif text-ink">
                {String(progress).padStart(2, "0")}
              </span>
              <span className="font-mono text-[12px] text-mut sm:text-[13px]">
                %
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

declare global {
  interface Window {
    __portfolioLoaderFailsafe?: number;
    __portfolioLoaderEmergencyComplete?: () => void;
  }
}