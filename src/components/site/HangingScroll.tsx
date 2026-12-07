import type { ReactNode } from "react";

// A mounted hanging scroll: hanging rod, dark silk mount with a ruled window around the
// painting, and a heavier roller with gold caps underneath. An optional round vignette is
// pinned over the lower corner; without detailSrc it magnifies a detail of the same painting.
export function HangingScroll({
  src,
  alt,
  shape = "tall",
  priority = false,
  detailSrc,
  detailAlt = "",
  vignette = false,
  caption,
  className = "",
}: {
  src: string;
  alt: string;
  shape?: "tall" | "square";
  priority?: boolean;
  detailSrc?: string;
  detailAlt?: string;
  vignette?: boolean;
  caption?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className="mx-3 h-1.5 bg-linear-to-b from-gold-soft to-primary/60" />
      <div className="mx-3 border-x border-primary/25 bg-card px-4 pt-6 pb-7 shadow-xl shadow-ink sm:px-5">
        <div className="border border-primary/50 p-1">
          <div className={`overflow-hidden ${shape === "square" ? "aspect-square" : "aspect-[4/5]"}`}>
            <img
              src={src}
              alt={alt}
              width={900}
              height={1125}
              {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
              className="size-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
          </div>
        </div>
        {caption ? <div className="pt-5">{caption}</div> : null}
      </div>
      <div aria-hidden className="relative h-3.5">
        <div className="absolute inset-x-3 inset-y-0 bg-linear-to-b from-muted-foreground/60 via-secondary to-ink" />
        <div className="absolute inset-y-0 left-0 w-3 bg-primary" />
        <div className="absolute inset-y-0 right-0 w-3 bg-primary" />
      </div>
      {vignette ? (
        <div className="absolute bottom-8 -left-4 w-[36%] rounded-full bg-background p-1.5 outline-1 outline-primary/60 sm:-left-8">
          <div className="aspect-square overflow-hidden rounded-full">
            <img
              src={detailSrc ?? src}
              alt={detailAlt}
              width={400}
              height={400}
              className={`size-full object-cover ${detailSrc ? "" : "origin-[50%_35%] scale-[2.4]"}`}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
