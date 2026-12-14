"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/components/constants/site";

type CopyState = "idle" | "copied" | "fallback";

export default function CopyEmail() {
  const [status, setStatus] = useState<CopyState>("idle");
  const timeoutRef = useRef<number | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (inFlightRef.current) return;
    inFlightRef.current = true;

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    try {
      await navigator.clipboard.writeText(SITE.email);
      setStatus("copied");
      timeoutRef.current = window.setTimeout(() => {
        setStatus("idle");
        timeoutRef.current = null;
      }, 2000);
    } catch {
      setStatus("fallback");
    } finally {
      inFlightRef.current = false;
    }
  }

  return (
    <span className="inline-flex flex-wrap items-baseline justify-center gap-x-3 gap-y-1.5">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex min-w-[6.5rem] items-baseline justify-center border-b border-ink/40 pb-0.5 font-mono text-[13px] text-ink transition-colors duration-200 hover:border-acc hover:text-acc focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc"
      >
        {status === "copied" ? "Copied ✓" : "Copy email"}
      </button>

      {status === "fallback" ? (
        <span className="select-all break-all font-mono text-[13px] text-mut">
          {SITE.email}
        </span>
      ) : null}

      <span className="sr-only" aria-live="polite">
        {status === "copied"
          ? `Email address ${SITE.email} copied to clipboard.`
          : status === "fallback"
            ? `Clipboard unavailable. Email address: ${SITE.email}`
            : ""}
      </span>
    </span>
  );
}