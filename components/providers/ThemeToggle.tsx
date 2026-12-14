"use client";

import { useSyncExternalStore } from "react";

type Theme = "bone" | "graphite";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "bone"
    ? "bone"
    : "graphite";
}

function getServerSnapshot(): Theme | null {
  return null;
}

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggleTheme() {
    const next: Theme = theme === "bone" ? "graphite" : "bone";
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme =
      next === "bone" ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {
      // Ignore storage restrictions
    }
  }

  const label =
    theme === null ? "Theme" : theme === "bone" ? "Graphite" : "Bone";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch theme to ${label}`}
      className="inline-flex min-h-9 items-center gap-2 rounded-control border border-line px-2.5 py-1 font-mono text-[12px] tracking-[0.04em] text-mut transition-colors duration-200 hover:border-ink/40 hover:text-ink"
    >
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-acc" />
      <span>{label}</span>
    </button>
  );
}