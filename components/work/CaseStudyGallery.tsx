import CaseStudyMedia from "@/components/work/CaseStudyMedia";
import type { ProjectMediaAsset } from "@/components/work/projects";

interface CaseStudyGalleryProps {
  items: readonly ProjectMediaAsset[];
}

export default function CaseStudyGallery({ items }: CaseStudyGalleryProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10">
      {items.map((item) => (
        <div
          key={item.src}
          className={item.featured ? "md:col-span-2" : undefined}
        >
          <CaseStudyMedia
            asset={item}
            sizes={
              item.featured
                ? "(max-width: 1024px) 100vw, 860px"
                : "(max-width: 768px) 100vw, 420px"
            }
          />
        </div>
      ))}
    </div>
  );
}