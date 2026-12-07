import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroRoofs from "@/assets/hero-roofs.jpg";
import scrollPalace from "@/assets/scroll-palace.jpg";
import tileStory from "@/assets/tile-story.jpg";
import tileClue from "@/assets/tile-clue.jpg";
import { EdictScroll } from "@/components/site/EdictScroll";
import { PaintingFrame } from "@/components/site/PaintingFrame";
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

// The three strands the project weaves together, in the document's own terms.
const PILLARS = [
  {
    order: "01",
    name: "Cung đình",
    text: "Tự do nhập vai, xây dựng quan hệ hậu cung, tranh sủng, tranh quyền và phát triển câu chuyện cá nhân.",
  },
  {
    order: "02",
    name: "Phá án",
    text: "Một hệ thống vụ án xuyên suốt, liên kết với nhau qua những bí mật trong quá khứ và ân oán gia tộc.",
  },
  {
    order: "03",
    name: "Đấu trí",
    text: "Tuyến điều tra đối đầu tuyến che giấu sự thật; mỗi nhân vật đều có thể là một mắt xích quan trọng.",
  },
] as const;

function Index() {
  return (
    <>
      {/* Opening: title on the left, a framed painting with a round vignette on the right */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroRoofs}
          alt=""
          width={1792}
          height={1008}
          className="absolute inset-0 -z-10 size-full object-cover opacity-60"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-background via-background/70 to-background/30" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-background to-transparent" />

        <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-24">
          <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-10">
            <div>
              <SectionLabel en="Tổng kết & phát triển ý tưởng" vi="Bản sơ bộ 1" />
              <h1 className="mt-8 font-display text-7xl leading-[0.92] font-medium text-foreground sm:text-8xl lg:text-9xl">
                Phủ
                <span className="block pl-[0.6em] text-gold-soft italic">Hách Hòa</span>
              </h1>
              <p className="mt-10 max-w-md text-base leading-relaxed text-foreground/85 sm:text-lg">
                Định hướng xây dựng cốt truyện, cơ chế vận hành, hệ thống phá án và tương tác giữa
                người chơi.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                <Link
                  to="/dinh-huong"
                  className="inline-flex items-center gap-3 bg-primary px-7 py-3.5 text-xs tracking-[0.28em] text-primary-foreground uppercase transition-colors hover:bg-gold-soft"
                >
                  Bắt đầu đọc
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
                <Link
                  to="/"
                  hash="muc-luc"
                  className="border-b border-primary/60 pb-1 text-xs tracking-[0.28em] text-primary uppercase transition-colors hover:text-gold-soft"
                >
                  Xem mục lục
                </Link>
              </div>
            </div>

            <PaintingFrame
              src={tileStory}
              alt="Tranh lụa cổ vẽ hoàng hậu một mình trong điện vắng"
              detailSrc={tileClue}
              detailAlt="Tranh lụa cổ vẽ cung nhân cầm đèn lồng trong đêm"
              className="mx-auto w-full max-w-xs lg:max-w-sm"
            />
          </div>

        </div>
      </section>

      {/* The project's three strands, written out as an edict on ruled silk */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-5 pt-4 pb-20 lg:px-10 lg:pb-28">
          <EdictScroll slip="Phủ Hách Hòa · Bản sơ bộ 1" seal={["Hách", "Hòa"]}>
            <p className="text-xs tracking-[0.32em] uppercase">Chiếu thư</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight font-semibold sm:text-5xl">
              Cung triều, trinh thám, phá án và đấu trí
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-[1.9]">
              Phủ Hách Hòa sẽ được xây dựng theo mô hình roleplay cung triều kết hợp trinh thám, phá
              án và đấu trí giữa các tuyến nhân vật.
            </p>
            <ul className="mt-10 grid border-y border-silk-foreground/50 sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.order}
                  className="border-b border-silk-foreground/30 py-6 last:border-b-0 sm:border-b-0 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0 sm:last:pr-0"
                >
                  <p className="text-xs tracking-[0.3em]">{pillar.order}</p>
                  <p className="mt-2 font-display text-3xl font-semibold">{pillar.name}</p>
                  <p className="mt-3 text-sm leading-relaxed text-silk-foreground/80">
                    {pillar.text}
                  </p>
                </li>
              ))}
            </ul>
          </EdictScroll>
        </div>
      </section>

      {/* A mounted hand scroll across the full width, with the note pinned over its corner */}
      <section className="border-y border-border bg-panel pb-16 lg:pb-32">
        <div className="mx-auto max-w-7xl px-5 pt-12 lg:px-10 lg:pt-16">
          <SectionLabel en="Nguồn cảm hứng" vi="Tranh cuộn" />
        </div>
        <div className="relative mt-10 lg:mt-14">
          <div className="border-y border-primary/50 py-2">
            <div className="aspect-[16/9] sm:aspect-[21/9] lg:aspect-[3/1]">
              <img
                src={scrollPalace}
                alt="Tranh cuộn cổ vẽ phi tần và quan lại quây quần trong ngự hoa viên"
                width={1904}
                height={816}
                loading="lazy"
                className="size-full object-cover"
              />
            </div>
          </div>
          <div className="relative mx-5 -mt-10 border border-border bg-ink/95 p-7 sm:p-9 lg:absolute lg:right-10 lg:-bottom-20 lg:mx-0 lg:mt-0 lg:max-w-lg">
            <h2 className="font-display text-4xl leading-tight font-medium text-gold-soft sm:text-5xl">
              Cung triều <span className="text-primary italic">&amp;</span> phá án
            </h2>
            <p className="mt-5 text-sm leading-[1.9] text-muted-foreground">
              Mỗi người đều có câu chuyện riêng, nhưng những câu chuyện ấy có thể giao nhau tại một
              thời điểm nhất định và tạo nên những biến cố không ai lường trước.
            </p>
          </div>
        </div>
      </section>

      {/* Chapter index */}
      <section id="muc-luc" className="scroll-mt-24 bg-ink">
        <div className="mx-auto max-w-7xl px-5 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel en="Mục lục" vi="Sáu chương" />
              <h2 className="mt-6 font-display text-5xl font-medium text-foreground sm:text-6xl">
                Lần theo <span className="text-gold-soft italic">từng chương</span>
              </h2>
            </div>
          </div>

          <ul className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
            {sitePages.map((page) => (
              <li key={page.to} className="bg-ink">
                <Link
                  to={page.to}
                  className="group grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-6 p-6 transition-colors hover:bg-card sm:gap-8 sm:p-8"
                >
                  <div className="aspect-square w-24 overflow-hidden rounded-full outline-1 outline-offset-4 outline-primary/40 sm:w-28">
                    <img
                      src={page.image}
                      alt={page.alt}
                      width={900}
                      height={1125}
                      loading="lazy"
                      className="size-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs tracking-[0.3em] text-primary uppercase">Chương {page.order}</p>
                    <p className="mt-2 font-display text-3xl leading-tight font-medium text-foreground transition-colors group-hover:text-gold-soft sm:text-4xl">
                      {page.label}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {page.blurb}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-2 text-xs tracking-[0.24em] text-primary uppercase">
                      Đọc chương
                      <ArrowRight
                        className="size-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden
                      />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-border">
          <p className="mx-auto max-w-3xl px-5 py-20 text-center font-display text-2xl leading-relaxed text-foreground/90 italic sm:text-3xl lg:py-28">
            Người điều tra phải tìm cách bóc tách sự thật, hung thủ phải tìm cách bảo vệ bí mật, nhân
            chứng phải lựa chọn giữa việc nói ra và tiếp tục im lặng, còn những người nắm giữ quyền
            lực phải quyết định sự thật nào được phép tồn tại.
          </p>
        </div>
      </section>
    </>
  );
}
