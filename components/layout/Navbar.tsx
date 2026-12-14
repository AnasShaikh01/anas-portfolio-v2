"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/providers/ThemeToggle";
import { SITE } from "@/components/constants/site";
import { LINKS } from "@/components/constants/links";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Skills", href: "/#skills" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
] as const;

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function getBackgroundLandmarks(header: HTMLElement | null): HTMLElement[] {
  const main = document.getElementById("main-content");
  const footer = document.querySelector<HTMLElement>("#site-shell footer");
  const skipLink = document.querySelector<HTMLElement>(
    '#site-shell > a[href="#main-content"]'
  );

  return [header, main, footer, skipLink].filter(
    (el): el is HTMLElement => el !== null
  );
}

function focusDestination(href: string) {
  const hashIndex = href.indexOf("#");
  const hash = hashIndex !== -1 ? href.slice(hashIndex + 1) : "";
  const target = hash
    ? document.getElementById(decodeURIComponent(hash))
    : document.getElementById("main-content");

  if (!target) return;

  if (!target.hasAttribute("tabindex")) {
    target.setAttribute("tabindex", "-1");
  }
  target.focus({ preventScroll: true });
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const backgroundLandmarks = getBackgroundLandmarks(headerRef.current);

    const setBackgroundInert = (isInert: boolean) => {
      backgroundLandmarks.forEach((el) => {
        if (isInert) {
          el.setAttribute("inert", "");
        } else {
          el.removeAttribute("inert");
        }
      });
    };

    if (!open) {
      root.removeAttribute("data-nav-open");
      setBackgroundInert(false);
      return;
    }

    root.setAttribute("data-nav-open", "true");
    setBackgroundInert(true);
    closeRef.current?.focus();

    const closeAndRestoreFocus = () => {
      setOpen(false);
      requestAnimationFrame(() => triggerRef.current?.focus());
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeAndRestoreFocus();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !dialogRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !dialogRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const desktopMedia = window.matchMedia("(min-width: 768px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleViewportChange);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleViewportChange);
      root.removeAttribute("data-nav-open");
      setBackgroundInert(false);
    };
  }, [open]);

  const closeMenu = (restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };

  const handleInternalNavClick = (href: string) => {
    // Release inert immediately so destination focus transfer succeeds
    getBackgroundLandmarks(headerRef.current).forEach((el) =>
      el.removeAttribute("inert")
    );
    document.documentElement.removeAttribute("data-nav-open");
    setOpen(false);

    requestAnimationFrame(() => {
      focusDestination(href);
    });
  };

  return (
    <>
      <header
        ref={headerRef}
        className="site-navbar fixed left-0 top-0 z-50 w-full border-b border-line bg-bg"
      >
        <div className="site-container flex h-16 items-center justify-between gap-6">
          {/* Left: Serif Wordmark */}
          <Link
            href="/"
            className="font-serif text-[1.375rem] tracking-[-0.01em] text-ink transition-colors duration-200 hover:text-acc"
          >
            {SITE.name}
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[0.9375rem] text-mut transition-colors duration-200 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right: Availability + Theme Toggle + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div
              title={SITE.availability}
              className="hidden items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-mut lg:flex"
            >
              <span
                aria-hidden="true"
                className="animate-pulse-dot h-2 w-2 rounded-full bg-acc"
              />
              <span>Open to work</span>
            </div>

            <div className="hidden md:block">
              <ThemeToggle />
            </div>

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label="Open navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-line text-ink transition-colors duration-200 hover:border-ink/40 md:hidden"
            >
              <Menu size={18} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Navigation Overlay */}
      <div
        ref={dialogRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!open}
        data-lenis-prevent
        className={`fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto overscroll-contain bg-bg transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        {/* Top Bar inside Overlay */}
        <div className="site-container flex h-16 shrink-0 items-center justify-between border-b border-line">
          <Link
            href="/"
            onClick={() => handleInternalNavClick("/")}
            className="font-serif text-[1.375rem] tracking-[-0.01em] text-ink"
          >
            {SITE.name}
          </Link>

          <button
            ref={closeRef}
            type="button"
            onClick={() => closeMenu(true)}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-control border border-line text-ink transition-colors duration-200 hover:border-ink/40"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {/* Center Editorial Links */}
        <nav
          aria-label="Mobile links"
          className="site-container my-auto flex flex-col gap-5 py-8"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => handleInternalNavClick(item.href)}
              className="font-serif text-[clamp(2.25rem,9vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-ink transition-colors duration-200 hover:text-acc"
            >
              {item.label}
            </Link>
          ))}

          <a
            href={LINKS.resume}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => closeMenu(true)}
            className="mt-2 inline-flex items-baseline gap-2 font-serif text-[clamp(2rem,8vw,3rem)] leading-[1.08] tracking-[-0.02em] text-mut transition-colors duration-200 hover:text-acc"
          >
            <span>Resume</span>
            <span aria-hidden="true" className="font-mono text-xl">
              ↗
            </span>
          </a>
        </nav>

        {/* Bottom Status + Theme Controls */}
        <div className="site-container flex shrink-0 items-center justify-between gap-4 border-t border-line py-5">
          <div className="flex items-center gap-2 font-mono text-[12px] tracking-[0.04em] text-mut">
            <span
              aria-hidden="true"
              className="animate-pulse-dot h-2 w-2 rounded-full bg-acc"
            />
            <span>Open to work</span>
          </div>

          <ThemeToggle />
        </div>
      </div>
    </>
  );
}