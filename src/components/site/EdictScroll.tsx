import type { ReactNode } from "react";

// The roller the scroll unrolls from: a thin rod the full height of the painting, capped by a drum.
function Roller() {
  return (
    <div aria-hidden className="relative z-10 -ml-4 w-8 shrink-0 sm:-ml-6 sm:w-12">
      <div className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-linear-to-r from-ink via-primary/70 to-ink sm:w-1.5" />
      <div className="absolute inset-x-0 top-0 h-7 rounded-b-[50%_30%] bg-linear-to-r from-ink via-muted-foreground/60 to-ink sm:h-10" />
      <div className="absolute inset-x-0 -top-1.5 h-3.5 rounded-[50%] border border-primary/60 bg-muted sm:-top-2 sm:h-5" />
    </div>
  );
}

// An edict laid open like a hand scroll: the painting runs in from the left under a rolling
// upper edge and stops at its roller; the written part follows on the right, set like a page
// of an old book with a vertical title slip and a vermilion seal.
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
    <div className="grid items-stretch lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
      <div className="flex items-stretch pr-3 sm:pr-6 lg:pr-0">
        <div className="relative min-w-0 flex-1">
          <div className="aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[30rem]">
            <img
              src={image}
              alt={alt}
              width={width}
              height={height}
              loading="lazy"
              className="size-full object-cover object-right"
            />
          </div>
          {/* The rolling upper edge: the panel colour covers everything above the curve. */}
          <svg
            aria-hidden
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="absolute inset-x-0 -top-px h-[24%] w-full fill-panel"
          >
            <path d="M0 0H1200V14C1120 4 1010 0 900 12C720 32 560 112 360 112C210 112 100 78 0 92Z" />
          </svg>
          <div className="absolute inset-x-0 bottom-0 h-1/4 bg-linear-to-t from-panel to-transparent" />
        </div>
        <Roller />
      </div>

      <div className="flex gap-6 px-5 pt-10 sm:gap-8 lg:px-10 lg:pt-14 lg:pb-10">
        <div className="min-w-0 flex-1">
          {children}
          <p
            aria-hidden
            className="mt-8 inline-block -rotate-3 border-2 border-seal p-1 text-center font-display text-lg leading-none font-semibold text-seal"
          >
            <span className="block border border-seal px-2.5 py-2">
              {seal[0]}
              <span className="mt-1 block">{seal[1]}</span>
            </span>
          </p>
        </div>
        <p className="shrink-0 border-l border-primary/40 pl-4 font-display text-lg tracking-[0.3em] whitespace-nowrap text-primary [writing-mode:vertical-rl] sm:pl-6 sm:text-xl">
          {slip}
        </p>
      </div>
    </div>
  );
}
