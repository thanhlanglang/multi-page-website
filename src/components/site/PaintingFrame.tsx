// A rectangular painting with an offset gold outline and a round vignette pinned over its corner.
// Without detailSrc the vignette shows a magnified detail of the same painting.
export function PaintingFrame({
  src,
  alt,
  detailSrc,
  detailAlt = "",
  className = "",
}: {
  src: string;
  alt: string;
  detailSrc?: string;
  detailAlt?: string;
  className?: string;
}) {
  return (
    <div className={`relative pb-10 pl-6 sm:pb-14 sm:pl-12 ${className}`}>
      <div className="relative">
        <div
          aria-hidden
          className="absolute inset-0 translate-x-3 -translate-y-3 border border-primary/50 sm:translate-x-4 sm:-translate-y-4"
        />
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={src}
            alt={alt}
            width={900}
            height={1125}
            fetchPriority="high"
            className="size-full object-cover"
          />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-[42%] rounded-full bg-background p-1.5 outline-1 outline-primary/60">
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
    </div>
  );
}
