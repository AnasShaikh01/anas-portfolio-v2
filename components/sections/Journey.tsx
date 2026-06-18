"use client";

import { journeyData } from "@/components/journey/journey-data";
import JourneyCard from "@/components/journey/JourneyCard";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative py-40 md:py-56"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="
            absolute
            left-1/2
            top-0
            h-[700px]
            w-[700px]
            -translate-x-1/2
            rounded-full
            bg-[#C9A86A]/10
            blur-[180px]
          "
        />

      </div>


      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 lg:hidden">
  <div
    className="
      mb-6
      h-px
      w-12
      bg-[#C9A86A]/50
    "
  />

  <p
    className="
      text-[11px]
      uppercase
      tracking-[0.35em]
      text-[#C9A86A]
    "
  >
    Professional Journey
  </p>

  <h2
    className="
      mt-5
      font-syne
      text-4xl
      leading-[0.95]
      tracking-[-0.04em]
      text-white
    "
  >
    Building Through
    <br />
    Experience
  </h2>

  <p
    className="
      mt-5
      max-w-xl
      text-base
      leading-8
      text-[#A1A1AA]
    "
  >
    From hardware foundations to AI powered
    products and modern web experiences.
  </p>
</div>
        <div className="grid gap-16 lg:grid-cols-[420px_1fr]">
          {/* Left Sticky */}
          <aside className="hidden lg:block">
            <div className="sticky top-32">

                <div
                className="
                    mb-6
                    h-px
                    w-12
                    bg-[#C9A86A]/50
                "
                />
              <p
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.45em]
                  text-[#C9A86A]
                "
              >
                Professional Journey
              </p>

              <h2
                className="
                  mt-8
                  font-syne
                  text-5xl
                  md:text-6xl
                  leading-[0.9]
                  tracking-[-0.04em]
                  text-white
                "
              >
                Building
                <br />
                Through
                <br />
                Experience
              </h2>

              <p
                className="
                  mt-8
                  max-w-sm
                  text-lg
                  leading-8
                  text-white/55
                "
              >
                From hardware foundations
                to AI powered products and
                modern web experiences.
              </p>

              {/* <div className="mt-14">
                <div className="h-px w-24 bg-white/10" />

                <div className="mt-6">
                  <p className="text-4xl font-semibold text-white">
                    3
                  </p>

                  <p className="mt-2 text-white/40">
                    Chapters
                  </p>
                </div>

                <div className="mt-8">
                  <p className="text-white/40">
                    2022 — Present
                  </p>
                </div>
              </div> */}
            </div>
          </aside>

          {/* Cards */}
          <div className="space-y-10">
            {journeyData.map((item) => (
              <JourneyCard
                key={item.chapter}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}