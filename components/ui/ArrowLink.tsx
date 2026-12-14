import Link from "next/link";
import type { ReactNode } from "react";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}

export default function ArrowLink({
  href,
  children,
  external,
  className = "",
}: ArrowLinkProps) {
  const isExternal =
    external ??
    (href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.endsWith(".pdf"));

  const baseClasses =
    "group inline-flex items-baseline gap-1.5 border-b border-ink/40 pb-0.5 text-ink transition-colors duration-200 hover:border-acc hover:text-acc focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc";

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} ${className}`}
      >
        <span>{children}</span>
        <span
          aria-hidden="true"
          className="inline-block font-mono text-[0.85em] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          ↗
        </span>
      </a>
    );
  }

  return (
    <Link href={href} className={`${baseClasses} ${className}`}>
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="inline-block font-mono text-[0.85em] transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      >
        ↗
      </span>
    </Link>
  );
}