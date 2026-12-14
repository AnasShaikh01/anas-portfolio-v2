import Hero from "@/components/sections/Hero";
import AboutSection from "@/components/sections/About";
import FeaturedWork from "@/components/sections/FeaturedWork";
import Skills from "@/components/sections/Skills";
import Journey from "@/components/sections/Journey";
import Contact from "@/components/sections/Contact";
import { SITE } from "@/components/constants/site";
import { LINKS } from "@/components/constants/links";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.role,
    description: SITE.description,
    url: SITE.url.replace(/\/$/, ""),
    sameAs: [LINKS.github, LINKS.linkedin],
    knowsAbout: [
      "Artificial Intelligence",
      "Multi-Agent Systems",
      "Retrieval-Augmented Generation",
      "Natural Language Processing",
      "Full Stack Web Development",
      "Python",
      "Next.js",
      "TypeScript",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <AboutSection />
      <FeaturedWork />
      <Skills />
      <Journey />
      <Contact />
    </>
  );
}