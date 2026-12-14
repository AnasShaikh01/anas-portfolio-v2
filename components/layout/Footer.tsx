import Link from "next/link";
import { SITE } from "@/components/constants/site";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-bg">
      {/* Oversized Outlined Editorial Name (~2/3 cropped height) */}
      <div
        aria-hidden="true"
        className="site-container pt-10 sm:pt-14"
      >
        <div className="flex h-[clamp(2.5rem,11vw,9.75rem)] items-start justify-center overflow-hidden">
          <p className="select-none whitespace-nowrap text-center font-serif text-[clamp(3.75rem,16.5vw,14.375rem)] leading-[0.88] tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_var(--mut)]">
            {SITE.name}
          </p>
        </div>
      </div>

      {/* Bottom Information Row */}
      <div className="border-t border-line">
        <div className="site-container flex flex-col items-start justify-between gap-3 py-6 font-mono text-[12px] tracking-[0.04em] text-mut sm:flex-row sm:items-center">
          <div>
            © {year} {SITE.name}
          </div>

          <div>Next.js · TypeScript · Tailwind CSS</div>

          <Link
            href="/#hero"
            className="text-ink transition-colors duration-200 hover:text-acc"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}