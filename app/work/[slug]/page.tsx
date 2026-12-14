import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArchitectureFlow from "@/components/work/ArchitectureFlow";
import CaseStudyGallery from "@/components/work/CaseStudyGallery";
import CaseStudyHeader from "@/components/work/CaseStudyHeader";
import CaseStudySection from "@/components/work/CaseStudySection";
import EngineeringChallenge from "@/components/work/EngineeringChallenge";
import ImplementationBreakdown from "@/components/work/ImplementationBreakdown";
import NextProject from "@/components/work/NextProject";
import ProjectMetrics from "@/components/work/ProjectMetrics";
import {
  FEATURED_PROJECTS,
  getFeaturedProjectBySlug,
  getNextFeaturedProject,
} from "@/components/work/projects";

interface WorkCaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return FEATURED_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkCaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getFeaturedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const canonicalPath = `/work/${project.slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "article",
      url: canonicalPath,
      title: project.title,
      description: project.description,
      images: [
        {
          url: "/opengraph-image.png",
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function WorkCaseStudyPage({
  params,
}: WorkCaseStudyPageProps) {
  const { slug } = await params;
  const project = getFeaturedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextFeaturedProject(project.slug);
  const { caseStudy } = project;
  const hasGallery = (caseStudy.media?.gallery.length ?? 0) > 0;
  const evaluationVariant =
    caseStudy.evaluation.kind === "quantitative" ? "full-width" : "split";

  return (
    <article>
      {/* Compact Full-Width Header */}
      <CaseStudyHeader project={project} />

      {/* 01 — Overview & Problem (Split) */}
      <CaseStudySection
        number="01"
        title="Overview & problem"
        variant="split"
      >
        <p className="text-[16px] leading-[1.65] text-ink sm:text-[17px]">
          {caseStudy.overview}
        </p>

        <div className="case-study-body mt-4 space-y-3.5">
          {caseStudy.problem.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </CaseStudySection>

      {/* 02 — System Architecture (Full-Width) */}
      <CaseStudySection
        number="02"
        title="System architecture"
        variant="full-width"
      >
        <ArchitectureFlow
          architectureId={caseStudy.architectureId}
          meta={caseStudy.architectureMeta}
        />
      </CaseStudySection>

      {/* 03 — Implementation (Split) */}
      <CaseStudySection number="03" title="Implementation" variant="split">
        <ImplementationBreakdown modules={caseStudy.implementationModules} />
      </CaseStudySection>

      {/* 04 — Engineering Challenge (Split) */}
      <CaseStudySection
        number="04"
        title="Engineering challenge"
        variant="split"
      >
        <EngineeringChallenge data={caseStudy.engineeringChallenge} />
      </CaseStudySection>

      {/* 05 — Evaluation & Results (Full-Width for Quantitative, Split for Qualitative) */}
      <CaseStudySection
        number="05"
        title="Evaluation & results"
        variant={evaluationVariant}
      >
        <ProjectMetrics evaluation={caseStudy.evaluation} />
      </CaseStudySection>

      {/* 06 — Limitations (Split) */}
      <CaseStudySection number="06" title="Limitations" variant="split">
        <ul className="divide-y divide-line border-t border-b border-line">
          {caseStudy.limitations.map((limitation, index) => (
            <li
              key={index}
              className="case-study-row grid grid-cols-[2rem_1fr] items-baseline gap-4"
            >
              <span className="font-mono text-[12px] text-acc tabular-nums sm:text-[13px]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="case-study-body">{limitation}</span>
            </li>
          ))}
        </ul>
      </CaseStudySection>

      {/* 07 — Interface & Output (Optional Full-Width) */}
      {hasGallery && caseStudy.media ? (
        <CaseStudySection
          number="07"
          title="Interface & output"
          variant="full-width"
        >
          <CaseStudyGallery items={caseStudy.media.gallery} />
        </CaseStudySection>
      ) : null}

      {/* Compact Next Project Navigation */}
      <NextProject project={nextProject} />
    </article>
  );
}