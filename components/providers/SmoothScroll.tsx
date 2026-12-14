"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

const NAVBAR_OFFSET = -72;

function getElementByHash(hash: string): HTMLElement | null {
  if (!hash || hash.length < 2) return null;
  try {
    const id = decodeURIComponent(hash.slice(1));
    return document.getElementById(id);
  } catch {
    return null;
  }
}

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const popStatePathRef = useRef<string | null>(null);
  const handledInitialScrollRef = useRef(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const onPopState = () => {
      popStatePathRef.current = window.location.pathname;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Native skip-link focus management (available under reduced motion as well)
  useEffect(() => {
    const handleSkipLink = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      if (anchor.getAttribute("href") === "#main-content") {
        const main = document.getElementById("main-content");
        main?.focus({ preventScroll: true });
      }
    };
    document.addEventListener("click", handleSkipLink);
    return () => document.removeEventListener("click", handleSkipLink);
  }, []);

  // Dynamically initialize or destroy Lenis as prefers-reduced-motion changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let instance: Lenis | null = null;
    let rafId = 0;
    let observer: MutationObserver | null = null;

    const syncScrollLock = () => {
      if (!instance) return;
      const root = document.documentElement;
      const isNavLocked = root.getAttribute("data-nav-open") === "true";
      const isLoaderLocked = root.getAttribute("data-loader") === "active";

      if (isNavLocked || isLoaderLocked) {
        instance.stop();
      } else {
        instance.start();
      }
    };

    const destroyLenis = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      if (instance) {
        instance.destroy();
        instance = null;
      }
      lenisRef.current = null;
    };

    const initLenis = () => {
      if (instance || mediaQuery.matches) return;

      instance = new Lenis({
        lerp: 0.085,
        duration: 1.15,
        smoothWheel: true,
        anchors: {
          offset: NAVBAR_OFFSET,
        },
      });
      lenisRef.current = instance;

      if (document.documentElement.getAttribute("data-loader") === "active") {
        window.scrollTo(0, 0);
        instance.scrollTo(0, { immediate: true, force: true });
      }

      syncScrollLock();

      const raf = (time: number) => {
        if (!instance) return;
        instance.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      observer = new MutationObserver(syncScrollLock);
      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-nav-open", "data-loader"],
      });
    };

    const handleMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        destroyLenis();
      } else {
        initLenis();
      }
    };

    if (!mediaQuery.matches) {
      initLenis();
    }

    mediaQuery.addEventListener("change", handleMotionPreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionPreferenceChange);
      destroyLenis();
    };
  }, []);

  useEffect(() => {
    const instance = lenisRef.current;

    if (!handledInitialScrollRef.current) {
      handledInitialScrollRef.current = true;

      if (document.documentElement.getAttribute("data-loader") === "active") {
        window.scrollTo(0, 0);
        if (instance) {
          instance.scrollTo(0, { immediate: true, force: true });
        }
        return;
      }

      const initialTarget = getElementByHash(window.location.hash);
      if (initialTarget) {
        if (instance) {
          instance.scrollTo(initialTarget, {
            offset: NAVBAR_OFFSET,
            immediate: true,
            force: true,
          });
        } else {
          initialTarget.scrollIntoView({ behavior: "auto" });
        }
      }
      return;
    }

    // Consume popstate only if it corresponds to this pathname change
    const poppedPath = popStatePathRef.current;
    popStatePathRef.current = null;
    if (poppedPath === pathname) {
      return;
    }

    const target = getElementByHash(window.location.hash);
    if (target) {
      if (instance) {
        instance.scrollTo(target, {
          offset: NAVBAR_OFFSET,
          immediate: true,
          force: true,
        });
      } else {
        target.scrollIntoView({ behavior: "auto" });
      }
      return;
    }

    if (instance) {
      instance.scrollTo(0, { immediate: true, force: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return <>{children}</>;
}