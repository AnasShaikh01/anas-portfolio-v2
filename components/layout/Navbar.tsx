"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { LINKS } from "@/components/constants/links";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className="animate-navbarFade fixed left-0 top-0 z-50 w-full">
        <div className="mx-auto max-w-7xl px-6">
          <div
            className={`mt-5 flex h-16 items-center justify-between transition-all duration-500 ${
              scrolled
                ? "rounded-full border border-[#C9A86A]/20 bg-[#0A0A0B]/75 px-6 shadow-[0_0_0_1px_rgba(201,168,106,0.04)] backdrop-blur-xl"
                : ""
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              className="font-syne text-lg font-medium tracking-tight text-[#F8F8F8] transition-colors duration-300 hover:text-[#C9A86A]"
            >
              Anas Shaikh
            </Link>

            {/* Desktop */}
            <nav className="hidden items-center gap-10 md:flex">
              <a href="#about" className="nav-link">
                About
              </a>
              <a href="#work" className="nav-link">
                Work
              </a>
              <a href="#build" className="nav-link">
                Build
              </a>
              <a href="#journey" className="nav-link">
                Journey
              </a>
              <a href="#contact" className="nav-link">
                Contact
              </a>
              <a href={LINKS.resume} target="_blank" className="nav-link">
                Resume ↗
              </a>
            </nav>

            {/* Mobile */}
            <button
              onClick={() => setOpen(true)}
              className="text-[#F8F8F8] md:hidden"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[100] bg-[#0A0A0B] transition-all duration-500 ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <button
          onClick={() => setOpen(false)}
          className="absolute right-8 top-8 text-[#F8F8F8]"
        >
          <X size={28} />
        </button>

        <div className="flex h-full flex-col items-center justify-center gap-10">
          <a href="#about" className="mobile-link" onClick={() => setOpen(false)}>
            About
          </a>
          <a href="#work" className="mobile-link" onClick={() => setOpen(false)}>
            Work
          </a>
          <a href="#build" className="mobile-link" onClick={() => setOpen(false)}>
            Build
          </a>
          <a href="#journey" className="mobile-link" onClick={() => setOpen(false)}>
            Journey
          </a>
          <a href="#contact" className="mobile-link" onClick={() => setOpen(false)}>
            Contact
          </a>
          <a href="/resume.pdf" className="mobile-link" onClick={() => setOpen(false)}>
            Resume ↗
          </a>
        </div>
      </div>
    </>
  );
}