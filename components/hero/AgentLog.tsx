"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";
import {
  getLoaderServerSnapshot,
  getLoaderSnapshot,
  subscribeLoaderState,
} from "@/components/loader/loader-state";

interface ExecutionStep {
  id: string;
  stage: string;
  message: string;
  status: "normal" | "warning" | "success";
}

const EXECUTION_STEPS: readonly ExecutionStep[] = [
  {
    id: "goal",
    stage: "goal",
    message: "Build a data analysis dashboard",
    status: "normal",
  },
  {
    id: "recall",
    stage: "recall",
    message: "Retrieve relevant context from memory",
    status: "normal",
  },
  {
    id: "plan",
    stage: "plan",
    message: "Generate execution steps",
    status: "normal",
  },
  {
    id: "code",
    stage: "code !",
    message: "Execute generated code — validation failed",
    status: "warning",
  },
  {
    id: "reflect",
    stage: "reflect",
    message: "Identify the error and revise implementation",
    status: "normal",
  },
  {
    id: "verify",
    stage: "verify",
    message: "Re-execute and validate the output",
    status: "normal",
  },
  {
    id: "done",
    stage: "done",
    message: "Task completed",
    status: "success",
  },
] as const;

const STEP_INTERVAL_MS = 800;
const HOLD_DURATION_MS = 3000;

function subscribeTabVisibility(callback: () => void) {
  document.addEventListener("visibilitychange", callback);
  return () => document.removeEventListener("visibilitychange", callback);
}

function getTabVisibilitySnapshot() {
  return document.visibilityState === "visible";
}

function getTabVisibilityServerSnapshot() {
  return false;
}

export default function AgentLog() {
  const prefersReducedMotion = useReducedMotion();
  const isTabVisible = useSyncExternalStore(
    subscribeTabVisibility,
    getTabVisibilitySnapshot,
    getTabVisibilityServerSnapshot
  );
  const { isComplete: isLoaderComplete } = useSyncExternalStore(
    subscribeLoaderState,
    getLoaderSnapshot,
    getLoaderServerSnapshot
  );

  const [panelEl, setPanelEl] = useState<HTMLElement | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(1);
  const [isInView, setIsInView] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  useEffect(() => {
    if (!panelEl) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(panelEl);
    return () => observer.disconnect();
  }, [panelEl]);

  const effectiveVisibleCount = prefersReducedMotion
    ? EXECUTION_STEPS.length
    : visibleCount;

  const isRunning =
    isLoaderComplete &&
    !prefersReducedMotion &&
    isInView &&
    isTabVisible &&
    !isPaused;

  useEffect(() => {
    if (!isRunning) return;

    const isComplete = visibleCount >= EXECUTION_STEPS.length;
    const delay = isComplete ? HOLD_DURATION_MS : STEP_INTERVAL_MS;

    const timerId = window.setTimeout(() => {
      setVisibleCount((prev) =>
        prev >= EXECUTION_STEPS.length ? 1 : prev + 1
      );
    }, delay);

    return () => window.clearTimeout(timerId);
  }, [isRunning, visibleCount]);

  return (
    <aside
      ref={setPanelEl}
      aria-label="Sample execution trace of the General AI Agent planner, executor, and verifier workflow"
      className="w-full rounded-control border border-line bg-bg font-mono text-[13px] leading-[1.55]"
    >
      {/* Panel Header */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2 text-ink">
          <span
            aria-hidden="true"
            className={`h-1.5 w-1.5 rounded-full bg-acc ${
              isRunning ? "animate-pulse-dot" : "opacity-50"
            }`}
          />
          <span className="font-medium tracking-[0.01em]">agent.run</span>
        </div>

        <div className="flex items-center gap-3">
          {!prefersReducedMotion ? (
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={
                isPaused
                  ? "Resume sample execution playback"
                  : "Pause sample execution playback"
              }
              className="rounded-control border border-line px-2 py-0.5 text-[12px] text-mut transition-colors duration-200 hover:border-ink/40 hover:text-ink"
            >
              {isPaused ? "Resume" : "Pause"}
            </button>
          ) : null}

          <span className="text-[12px] uppercase tracking-[0.06em] text-mut">
            sample
          </span>
        </div>
      </div>

      {/* Execution Body (first step retained during initialization) */}
      <ol className="divide-y divide-line/60 px-4 py-1 sm:px-5">
        {EXECUTION_STEPS.map((step, index) => {
          const isVisible = index < effectiveVisibleCount;
          const isWarning = step.status === "warning";
          const isSuccess = step.status === "success";

          return (
            <li
              key={step.id}
              aria-hidden={!isVisible}
              className={`grid grid-cols-[5.25rem_1fr] items-baseline gap-3 py-2.5 sm:grid-cols-[5.75rem_1fr] sm:gap-4 ${
                prefersReducedMotion
                  ? ""
                  : "transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              } ${
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-1 opacity-0"
              }`}
            >
              <span
                className={
                  isWarning
                    ? "font-medium text-acc"
                    : isSuccess
                      ? "font-medium text-ink"
                      : "text-mut"
                }
              >
                {step.stage}
              </span>

              <span className={isWarning ? "text-ink" : "text-ink/90"}>
                {step.message}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Panel Footer */}
      <div className="flex items-center justify-between gap-4 border-t border-line px-4 py-2.5 text-[12px] text-mut sm:px-5">
        <span>General AI Agent · Sample run</span>
        <span>
          {effectiveVisibleCount}/{EXECUTION_STEPS.length}
        </span>
      </div>
    </aside>
  );
}