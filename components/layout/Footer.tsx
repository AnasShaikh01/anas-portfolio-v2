"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LINKS } from "@/components/constants/links";

const navigation = [
  {
    label: "Home",
    href: "#hero",
  },
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Build",
    href: "#build",
  },
  {
    label: "Journey",
    href: "#journey",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

const socials = [
  {
    label: "GitHub",
    href: LINKS.github,
  },
  {
    label: "LinkedIn",
    href: LINKS.linkedin,
  },
  {
    label: "Resume",
    href: LINKS.resume,
  },
  {
    label: "Email",
    href: LINKS.email,
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative
        overflow-hidden
        border-t
        border-white/10
      "
    >
      <div
        className="
          mx-auto
          max-w-[1400px]
          px-6
          md:px-10
        "
      >
        {/* Top CTA

        <div
          className="
            py-16
            text-center
          "
        >
          <div
            className="
              mx-auto
              h-px
              w-full
              max-w-4xl
              bg-gradient-to-r
              from-transparent
              via-white/10
              to-transparent
            "
          />

          {/* <h2
            className="
              mt-10

              font-syne

              text-3xl
              md:text-5xl

              tracking-[-0.03em]

              text-[#F8F8F8]
            "
          >
            Ready to build something
            meaningful?
          </h2> */}

          {/* <p
            className="
              mx-auto
              mt-5
              max-w-2xl

              text-base
              leading-8

              text-[#A1A1AA]
            "
          >
            I design AI-powered systems,
            full-stack applications and
            digital products focused on
            solving real-world problems.
          </p> */}
        {/* </div> */}

        {/* Main Footer */}

        <div
          className="
            grid
            gap-12

            border-t
            border-white/10

            py-14

            md:grid-cols-3
          "
        >
          {/* Info */}

          <div>
            <h3
              className="
                font-syne
                text-xl

                text-[#F8F8F8]
              "
            >
              Anas Shaikh
            </h3>

            <p
              className="
                mt-4

                max-w-sm

                text-sm
                leading-7

                text-[#A1A1AA]
              "
            >
              Computer Science graduate specializing in AI & Machine Learning, building intelligent systems, AI-powered applications, and scalable digital products.
            </p>
          </div>

          {/* Navigation */}

          <div>
            <h4
              className="
                text-sm
                font-medium
                uppercase

                tracking-[0.25em]

                text-[#C9A86A]
              "
            >
              Navigation
            </h4>

            <div
              className="
                mt-5

                flex
                flex-col

                gap-4
              "
            >
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="
                    text-sm

                    text-[#A1A1AA]

                    transition-colors
                    duration-300

                    hover:text-[#F8F8F8]
                  "
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Connect */}

          <div>
            <h4
              className="
                text-sm
                font-medium
                uppercase

                tracking-[0.25em]

                text-[#C9A86A]
              "
            >
              Connect
            </h4>

            <div
              className="
                mt-5

                flex
                flex-col

                gap-4
              "
            >
              {socials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={
                    item.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-2
                    group

                    text-sm

                    text-[#A1A1AA]

                    transition-all
                    duration-300

                    hover:text-[#F8F8F8]
                  "
                >
                  {item.label}

                  <ArrowUpRight
                    size={14}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                      group-hover:-translate-y-1
                    "
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-between

            gap-4

            border-t
            border-white/10

            py-6

            text-sm

            text-[#6F6F76]

            md:flex-row
          "
        >
          <div>
            © {year} Anas Shaikh. All rights
            reserved.
          </div>

          <div
            className="
              text-center
            "
          >
            Built with Next.js • TypeScript •
            Tailwind CSS • Framer Motion
          </div>

          <Link
            href="#hero"
            className="
              transition-colors
              duration-300

              hover:text-[#C9A86A]
            "
          >
            Back To Top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}