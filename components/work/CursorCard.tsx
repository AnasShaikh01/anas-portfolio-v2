"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import {
  FEATURED_PROJECTS,
  MORE_PROJECTS,
} from "@/components/work/projects";

interface HoveredItem {
  title: string;
  badge: "Highlights" | "Repo";
  highlights: readonly string[];
  footer: string;
}

const CARD_WIDTH = 276;
const FALLBACK_HEIGHT = 176;
const CURSOR_OFFSET = 24;
const VIEWPORT_MARGIN = 16;
const HOVER_MEDIA_QUERY = "(hover: hover) and (pointer: fine)";

const emptySubscribe = () => () => {};

function subscribeHoverCapability(callback: () => void) {
  const mediaQuery = window.matchMedia(HOVER_MEDIA_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getHoverCapabilitySnapshot() {
  return window.matchMedia(HOVER_MEDIA_QUERY).matches;
}

function getHoverCapabilityServerSnapshot() {
  return false;
}

function resolveHoveredItem(
  type: string | undefined,
  id: string | undefined
): HoveredItem | null {
  if (!type || !id) return null;

  if (type === "featured") {
    const project = FEATURED_PROJECTS.find((p) => p.slug === id);
    if (!project) return null;
    return {
      title: project.title,
      badge: "Highlights",
      highlights: project.highlights,
      footer: "Case study ↗",
    };
  }

  if (type === "more") {
    const project = MORE_PROJECTS.find((p) => p.id === id);
    if (!project) return null;
    return {
      title: project.name,
      badge: "Repo",
      highlights: project.highlights,
      footer: "GitHub ↗",
    };
  }

  return null;
}

function computeClampedPosition(
  pointerX: number,
  pointerY: number,
  cardWidth: number,
  cardHeight: number
) {
  const preferredX = pointerX + CURSOR_OFFSET;
  const flippedX = pointerX - cardWidth - CURSOR_OFFSET;
  const rawX =
    preferredX + cardWidth + VIEWPORT_MARGIN > window.innerWidth
      ? flippedX
      : preferredX;

  const preferredY = pointerY + CURSOR_OFFSET;
  const flippedY = pointerY - cardHeight - CURSOR_OFFSET;
  const rawY =
    preferredY + cardHeight + VIEWPORT_MARGIN > window.innerHeight
      ? flippedY
      : preferredY;

  const maxX = Math.max(
    VIEWPORT_MARGIN,
    window.innerWidth - cardWidth - VIEWPORT_MARGIN
  );
  const maxY = Math.max(
    VIEWPORT_MARGIN,
    window.innerHeight - cardHeight - VIEWPORT_MARGIN
  );

  return {
    x: Math.min(Math.max(rawX, VIEWPORT_MARGIN), maxX),
    y: Math.min(Math.max(rawY, VIEWPORT_MARGIN), maxY),
  };
}

export default function CursorCard() {
  const prefersReducedMotion = useReducedMotion();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const canHover = useSyncExternalStore(
    subscribeHoverCapability,
    getHoverCapabilitySnapshot,
    getHoverCapabilityServerSnapshot
  );

  const [activeItem, setActiveItem] = useState<HoveredItem | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const targetPosRef = useRef({ x: -1000, y: -1000 });
  const currentPosRef = useRef({ x: -1000, y: -1000 });
  const hasInitializedPosRef = useRef(false);

  useEffect(() => {
    if (!canHover) return;

    const section = document.querySelector("[data-work-section]");
    if (!section) return;

    const handlePointerMove = (event: Event) => {
      const e = event as PointerEvent;
      const width = cardRef.current?.offsetWidth ?? CARD_WIDTH;
      const height = cardRef.current?.offsetHeight ?? FALLBACK_HEIGHT;
      const clamped = computeClampedPosition(
        e.clientX,
        e.clientY,
        width,
        height
      );

      targetPosRef.current = clamped;

      if (!hasInitializedPosRef.current || prefersReducedMotion) {
        currentPosRef.current = clamped;
        hasInitializedPosRef.current = true;
        if (cardRef.current) {
          cardRef.current.style.transform = `translate3d(${clamped.x}px, ${clamped.y}px, 0)`;
        }
      }
    };

    const handlePointerOver = (event: Event) => {
      const e = event as PointerEvent;
      const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "[data-cursor-id]"
      );
      if (!target) {
        setActiveItem(null);
        hasInitializedPosRef.current = false;
        return;
      }

      const item = resolveHoveredItem(
        target.dataset.cursorType,
        target.dataset.cursorId
      );
      setActiveItem(item);
      handlePointerMove(e);
    };

    const handleSectionLeave = () => {
      setActiveItem(null);
      hasInitializedPosRef.current = false;
    };

    const handleWindowBlur = () => {
      setActiveItem(null);
      hasInitializedPosRef.current = false;
    };

    section.addEventListener("pointerover", handlePointerOver);
    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handleSectionLeave);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      section.removeEventListener("pointerover", handlePointerOver);
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handleSectionLeave);
      window.removeEventListener("blur", handleWindowBlur);
    };
  }, [canHover, prefersReducedMotion]);

  useEffect(() => {
    if (!activeItem || !canHover || prefersReducedMotion) {
      return;
    }

    let rafId = 0;
    const ease = 0.22;

    const tick = () => {
      const current = currentPosRef.current;
      const target = targetPosRef.current;

      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(${current.x.toFixed(1)}px, ${current.y.toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [activeItem, canHover, prefersReducedMotion]);

  if (!mounted || !canHover) {
    return null;
  }

  return createPortal(
    <div
      ref={cardRef}
      aria-hidden="true"
      style={{
        width: CARD_WIDTH,
        transform: "translate3d(-1000px, -1000px, 0)",
      }}
      className={`pointer-events-none fixed left-0 top-0 z-40 hidden rounded-control border border-ink bg-bg font-mono text-[12px] text-ink transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:block ${
        activeItem ? "opacity-100" : "opacity-0"
      }`}
    >
      {activeItem ? (
        <>
          <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2 text-mut">
            <span className="truncate text-ink">{activeItem.title}</span>
            <span className="shrink-0 text-acc">{activeItem.badge}</span>
          </div>

          <ul className="space-y-1.5 px-3.5 py-3 text-[12px] leading-[1.45] text-mut">
            {activeItem.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <span className="shrink-0 text-acc">·</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-line px-3.5 py-2 text-[12px] text-mut">
            {activeItem.footer}
          </div>
        </>
      ) : null}
    </div>,
    document.body
  );
}