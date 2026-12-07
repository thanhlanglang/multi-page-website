import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroRoofs from "@/assets/hero-roofs.jpg";
import scrollPalace from "@/assets/scroll-palace.jpg";
import tilePalace from "@/assets/tile-palace.jpg";
import tileCourt from "@/assets/tile-court.jpg";
import tileClue from "@/assets/tile-clue.jpg";
import tilePower from "@/assets/tile-power.jpg";
import { SectionLabel } from "@/components/site/SectionLabel";
import { sitePages } from "@/lib/pages";

const TITLE = "Phủ Hách Hòa — Roleplay cung triều, trinh thám và đấu trí";
const DESCRIPTION =
  "Định hướng xây dựng cốt truyện, cơ chế vận hành, hệ thống phá án và tương tác giữa người chơi của Phủ Hách Hòa.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// Ring geometry in a 100x100 box: three pillars on a circle of radius R around the centre.
const R = 34;
const point = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(50 + R * Math.cos(a)).toFixed(2)} ${(50 + R * Math.sin(a)).toFixed(2)}`;
};
const ARCS: Array<[number, number]> = [
  [239, 301],
  [359, 421],
  [119, 181],
];

function Pillar({
  src,
  alt,
  label,
  className,
  labelClassName,
}: {
  src: string;
  alt: string;
  label: string;
  className: string;
  labelClassName: string;
}) {
  return (
    <div className={`absolute w-[26%] -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <div className="aspect-square overflow-hidden rounded-full border border-primary/70 outline-1 outline-offset-4 outline-primary/30">
        <img
          src={src}
          alt={alt}
          width={320}
          height={320}
          className="size-full object-cover"
        />
      </div>
      <p
        className={`absolute font-display text-xl font-medium whitespace-nowrap text-primary sm:text-2xl lg:text-5xl ${labelClassName}`}
      >
        {label}
      </p>
    </div>
  );
}

function Index() {
  return (
    <>
      {/* 01 — Strategy board */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroRoofs}
          alt=""
          width={1792}
          height={1008}
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover opacity-70"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-b from-background/40 via-background/20 to-background" />

        <div className="mx-auto max-w-7xl px-5 pt-10 pb-20 lg:px-10 lg:pt-14 lg:pb-28">
          <SectionLabel en="Tổng kết & phát triển ý tưởng" vi="Bản sơ bộ" />

          <h1 className="mt-10 text-center font-display text-5xl leading-none font-semibold tracking-wide text-gold-soft sm:text-6xl lg:mt-6 lg:text-7xl">
            Phủ Hách Hòa
          </h1>

          <div className="relative mx-auto mt-10 aspect-square w-full max-w-[34rem]">
            <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
              <defs>
                <marker
                  id="ring-arrow"
                  viewBox="0 0 10 10"
                  refX="7"
                  refY="5"
                  markerWidth="5"
                  markerHeight="5"
                  orient="auto-start-reverse"
                >
                  <path d="M1 1 L8 5 L1 9" fill="none" className="stroke-primary" strokeWidth="1.4" />
                </marker>
              </defs>
              <circle
                cx="50"
                cy="50"
                r={R + 5}
                fill="none"
                className="stroke-primary/35"
                strokeWidth="0.25"
                strokeDasharray="0.8 1"
              />
              {ARCS.map(([from, to]) => (
                <path
                  key={from}
                  d={`M ${point(from)} A ${R} ${R} 0 0 1 ${point(to)}`}
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="0.5"
                  markerStart="url(#ring-arrow)"
                  markerEnd="url(#ring-arrow)"
                />
              ))}
            </svg>

            <Pillar
              src={tileCourt}
              alt="Tranh lụa cổ vẽ các phi tần trong hậu cung"
              label="Cung đình"
              className="top-[33%] left-[20.6%]"
              labelClassName="bottom-full left-1/2 mb-3 -translate-x-1/2 lg:top-1/2 lg:right-full lg:bottom-auto lg:left-auto lg:mr-8 lg:mb-0 lg:translate-x-0 lg:-translate-y-1/2"
            />
            <Pillar
              src={tileClue}
              alt="Tranh lụa cổ vẽ cung nhân cầm đèn lồng trong đêm"
              label="Phá án"
              className="top-[33%] left-[79.4%]"
              labelClassName="bottom-full left-1/2 mb-3 -translate-x-1/2 lg:top-1/2 lg:bottom-auto lg:left-full lg:mb-0 lg:ml-8 lg:translate-x-0 lg:-translate-y-1/2"
            />
            <Pillar
              src={tilePower}
              alt="Tranh lụa cổ vẽ hoàng đế và bá quan"
              label="Đấu trí"
              className="top-[84%] left-1/2"
              labelClassName="top-full left-1/2 mt-3 -translate-x-1/2 lg:mt-5"
            />

            <div className="absolute top-1/2 left-1/2 w-[25%] -translate-x-1/2 -translate-y-1/2">
              <div className="relative aspect-square overflow-hidden rounded-full border border-primary/70 outline-1 outline-offset-4 outline-primary/30">
                <img
                  src={tilePalace}
                  alt="Tranh lụa cổ vẽ cung điện trong sương"
                  width={320}
                  height={320}
                  className="size-full object-cover"
                />
                <span className="absolute inset-x-0 bottom-0 bg-ink/70 pt-1 pb-2.5 text-center text-[0.5rem] tracking-[0.12em] text-gold-soft uppercase sm:text-[0.65rem]">
                  Roleplay
                </span>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-24 max-w-2xl text-center lg:mt-32">
            <p className="text-base leading-relaxed text-foreground/85 sm:text-lg">
              Định hướng xây dựng cốt truyện, cơ chế vận hành, hệ thống phá án và tương tác giữa
              người chơi.
            </p>
            <Link
              to="/dinh-huong"
              className="mt-8 inline-flex items-center gap-3 border border-primary px-7 py-3 text-xs tracking-[0.28em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Bắt đầu đọc
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 — Scroll */}
      <section className="border-y border-border bg-panel">
        <div className="mx-auto max-w-7xl px-5 pt-10 lg:px-10 lg:pt-14">
          <SectionLabel en="Nguồn cảm hứng" vi="Cung triều · Phá án" />
        </div>
        <div className="mt-10 grid items-center gap-10 pb-16 lg:mt-14 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] lg:gap-0 lg:pb-24">
          <div className="clip-scroll aspect-[16/10] overflow-hidden lg:aspect-[16/9]">
            <img
              src={scrollPalace}
              alt="Tranh cuộn cổ vẽ phi tần và quan lại quây quần trong ngự hoa viên"
              width={1904}
              height={816}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
          <div className="flex items-start justify-center gap-8 px-5 lg:gap-12 lg:px-12">
            <p className="max-w-[15rem] pt-2 text-sm leading-[2] text-muted-foreground">
              Mỗi người đều có câu chuyện riêng, nhưng những câu chuyện ấy có thể giao nhau tại một
              thời điểm nhất định và tạo nên những biến cố không ai lường trước.
            </p>
            <h2 className="flex flex-col items-center font-display text-6xl leading-[1.05] font-semibold text-gold-soft lg:text-7xl">
              <span>Cung</span>
              <span>Triều</span>
              <span aria-hidden className="py-2 text-3xl text-primary">
                ·
              </span>
              <span>Phá</span>
              <span>Án</span>
            </h2>
          </div>
        </div>
      </section>

      {/* 03 — Chapters */}
      <section className="bg-ink">
        <div className="mx-auto max-w-7xl px-5 pt-10 pb-12 lg:px-10 lg:pt-14 lg:pb-16">
          <SectionLabel en="Sáu chương" vi="Mục lục" />
        </div>
        <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {sitePages.map((page) => (
            <li key={page.to}>
              <Link to={page.to} className="group relative block overflow-hidden">
                <div className="aspect-[4/5]">
                  <img
                    src={page.image}
                    alt={page.alt}
                    width={1152}
                    height={1440}
                    loading="lazy"
                    className="size-full object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/80 to-transparent px-3 pt-12 pb-5 text-center">
                  <span className="block text-[0.65rem] tracking-[0.3em] text-primary">
                    {page.order}
                  </span>
                  <span className="mt-1 block font-display text-2xl text-foreground transition-colors group-hover:text-gold-soft">
                    {page.label}
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mx-auto max-w-3xl px-5 py-20 text-center lg:py-28">
          <p className="font-display text-2xl leading-relaxed text-foreground/90 italic sm:text-3xl">
            Người điều tra phải tìm cách bóc tách sự thật, hung thủ phải tìm cách bảo vệ bí mật, nhân
            chứng phải lựa chọn giữa việc nói ra và tiếp tục im lặng, còn những người nắm giữ quyền
            lực phải quyết định sự thật nào được phép tồn tại.
          </p>
        </div>
      </section>
    </>
  );
}
