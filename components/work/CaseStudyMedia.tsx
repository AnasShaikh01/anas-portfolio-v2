import Image from "next/image";
import type { ProjectMediaAsset } from "@/components/work/projects";

interface CaseStudyMediaProps {
  asset: ProjectMediaAsset;
  preload?: boolean;
  sizes?: string;
}

export default function CaseStudyMedia({
  asset,
  preload = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1400px) 90vw, 1280px",
}: CaseStudyMediaProps) {
  return (
    <figure className="w-full">
      <div
        style={
          asset.type === "video"
            ? { aspectRatio: `${asset.width} / ${asset.height}` }
            : undefined
        }
        className="overflow-hidden rounded-control border border-line bg-bg"
      >
        {asset.type === "video" ? (
          <video
            src={asset.src}
            poster={asset.poster}
            width={asset.width}
            height={asset.height}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={asset.alt}
            className="block h-full w-full object-cover"
          />
        ) : (
          <Image
            src={asset.src}
            alt={asset.alt}
            width={asset.width}
            height={asset.height}
            preload={preload}
            loading={preload ? undefined : "lazy"}
            sizes={sizes}
            className="h-auto w-full"
          />
        )}
      </div>

      {asset.caption ? (
        <figcaption className="mt-3 font-mono text-[12px] tracking-[0.02em] text-mut">
          {asset.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}