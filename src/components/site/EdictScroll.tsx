import type { ReactNode } from "react";

// The reference's horizontal hand scroll on a light page, with a dark title margin.
export function EdictScroll({
  image,
  alt,
  width,
  height,
  slip,
  seal,
  children,
}: {
  image: string;
  alt: string;
  width: number;
  height: number;
  slip: string;
  seal: [string, string];
  children: ReactNode;
}) {
  return (
    <div className="grid md:grid-cols-[5rem_minmax(0,1fr)] lg:grid-cols-[7rem_minmax(0,1fr)]">
      <div className="flex items-center justify-between gap-5 bg-ink px-6 py-5 text-primary md:flex-col md:justify-center md:px-4 md:py-10">
        <p className="font-display text-2xl md:vertical-slip md:text-3xl">{slip}</p>
        <span aria-hidden className="border border-seal px-2 py-1 font-display text-seal">
          {seal.join("")}
        </span>
      </div>
      <div className="paper-surface min-w-0 px-6 py-8 sm:px-10 lg:px-14 lg:py-12">
        <div className="max-w-3xl">{children}</div>
        <div className="relative mt-8 border-y border-primary/40 py-1.5">
          <img
            src={image}
            alt={alt}
            width={width}
            height={height}
            loading="lazy"
            className="aspect-[2.8/1] w-full object-cover sm:aspect-[3.5/1]"
          />
          <div
            aria-hidden
            className="absolute -top-2 -bottom-2 -left-1 w-2 border-y-8 border-primary bg-secondary"
          />
          <div
            aria-hidden
            className="absolute -top-2 -right-1 -bottom-2 w-2 border-y-8 border-primary bg-secondary"
          />
        </div>
      </div>
    </div>
  );
}
