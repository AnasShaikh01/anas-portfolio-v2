import Link from "next/link";
import type { ReactNode } from "react";

interface PillButtonProps {
  children: ReactNode;
  href: string;
  external?: boolean;
  className?: string;
}

export default function PillButton({
  children,
  href,
  external,
  className = "",
}: PillButtonProps) {
  const isExternal =
    external ??
    (href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:"));

  const sharedClasses = [
    "group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full",
    "border border-ink bg-transparent px-8 py-4 text-[16px] font-medium text-ink",
    "transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "hover:text-bg focus-visible:text-bg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-acc",
    "motion-reduce:transition-none",
    className,
  ].join(" ");

  const innerContent = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 translate-y-full bg-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </>
  );

  if (isExternal) {
    const isHttp = href.startsWith("http://") || href.startsWith("https://");
    return (
      <a
        href={href}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        className={sharedClasses}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <Link href={href} className={sharedClasses}>
      {innerContent}
    </Link>
  );
}