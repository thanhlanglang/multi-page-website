import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import heroRoofs from "@/assets/hero-roofs.jpg";
import scrollPalace from "@/assets/scroll-palace.jpg";
import tileStory from "@/assets/tile-story.jpg";
import { EdictScroll } from "@/components/site/EdictScroll";
import { BookFrame } from "@/components/site/BookFrame";
import { HandScroll } from "@/components/site/HandScroll";
import { HangingScroll } from "@/components/site/HangingScroll";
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
      <section className="relative isolate overflow-hidden bg-ink">
        <img
          src={heroRoofs}
          alt=""
          width={1792}
          height={1008}
          className="absolute inset-0 -z-10 size-full object-cover opacity-35"
        />
        <div className="mx-auto max-w-7xl px-5 pt-16 pb-20 text-center lg:px-10 lg:pt-20 lg:pb-24">
          <SectionLabel en="Tổng kết & phát triển ý tưởng" vi="Bản sơ bộ 1" />
          <h1 className="mt-8 font-display text-6xl leading-tight font-medium text-gold-soft sm:text-7xl lg:text-8xl">
            Phủ Hách Hòa
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-foreground/85">
            Định hướng xây dựng cốt truyện, cơ chế vận hành, hệ thống phá án và tương tác giữa người
            chơi.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-8">
            <Link
              to="/dinh-huong"
              className="inline-flex items-center gap-3 border-b border-primary pb-2 text-sm text-primary transition-colors hover:text-foreground"
            >
              Bắt đầu đọc <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link
              to="/"
              hash="muc-luc"
              className="border-b border-primary/40 pb-2 text-sm text-foreground transition-colors hover:text-primary"
            >
              Xem mục lục
            </Link>
          </div>
        </div>
      </section>

      <section className="reference-band">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-12 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:px-10 lg:py-16">
          <HangingScroll
            priority
            src={tileStory}
            alt="Tranh lụa cổ vẽ hoàng hậu một mình trong điện vắng"
            ornament="lobed"
            className="mx-auto w-full max-w-sm lg:max-w-md"
          />
          <div className="min-w-0">
            <div className="paper-surface pb-8 md:pb-12">
              <SectionLabel en="Phủ Hách Hòa" vi="Cung triều" />
              <h2 className="mt-5 font-display text-4xl leading-tight font-medium text-foreground sm:text-5xl">
                Cung triều <span className="text-primary italic">&amp;</span> phá án
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-[1.9] text-muted-foreground">
                Phủ Hách Hòa sẽ được xây dựng theo mô hình roleplay cung triều kết hợp trinh thám,
                phá án và đấu trí giữa các tuyến nhân vật.
              </p>
            </div>
            <div className="bg-background pt-8 md:pt-12">
              <p className="max-w-lg text-sm leading-[1.9] text-foreground/85">
                Mỗi người đều có câu chuyện riêng, nhưng những câu chuyện ấy có thể giao nhau tại
                một thời điểm nhất định và tạo nên những biến cố không ai lường trước.
              </p>
              <p
                aria-hidden
                className="mt-6 inline-block border-2 border-seal p-1 font-display text-seal"
              >
                <span className="block border border-seal px-3 py-2">Hách Hòa</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="paper-surface">
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-10 lg:py-16">
          <BookFrame>
            <ul className="grid sm:grid-cols-3">
              {PILLARS.map((pillar) => (
                <li
                  key={pillar.order}
                  className="border-b border-primary/30 p-7 last:border-b-0 sm:border-b-0 sm:border-l sm:p-9 sm:first:border-l-0"
                >
                  <p className="text-xs text-seal">{pillar.order}</p>
                  <h3 className="mt-3 font-display text-3xl font-medium text-foreground">
                    {pillar.name}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {pillar.text}
                  </p>
                </li>
              ))}
            </ul>
          </BookFrame>
        </div>
      </section>

      <section className="bg-panel py-10 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <EdictScroll
            image={scrollPalace}
            alt="Tranh cuộn cổ vẽ phi tần và quan lại quây quần trong ngự hoa viên"
            width={1904}
            height={816}
            slip="Phủ Hách Hòa"
            seal={["Hách", "Hòa"]}
          >
            <SectionLabel en="Chiếu thư" vi="Bản sơ bộ 1" />
            <h2 className="mt-4 font-display text-3xl font-medium text-foreground sm:text-4xl">
              Cung đình · Phá án · Đấu trí
            </h2>
          </EdictScroll>
        </div>
      </section>

      <section id="muc-luc" className="scroll-mt-24">
        <div className="paper-surface px-5 py-12 text-center lg:py-16">
          <p className="label-caps">Mục lục · Sáu chương</p>
          <h2 className="mt-4 font-display text-4xl font-medium text-foreground sm:text-5xl">
            Lần theo từng chương
          </h2>
        </div>
        <ul>
          {sitePages.map((page, index) => (
            <li key={page.to} className={index % 2 === 0 ? "paper-surface" : "bg-panel"}>
              <Link
                to={page.to}
                className="group mx-auto grid max-w-7xl items-center gap-8 px-5 py-10 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-12 lg:px-10 lg:py-14"
              >
                <span className="font-display text-3xl text-primary md:vertical-slip">
                  {page.order}
                </span>
                <HangingScroll
                  src={page.image}
                  alt={page.alt}
                  shape="square"
                  ornament={index % 3 === 0 ? "octagon" : index % 3 === 1 ? "antique" : "lobed"}
                  className="mx-auto w-full max-w-[17rem] sm:max-w-xs"
                />
                <div className="min-w-0 pb-4">
                  <p className="label-caps">Chương {page.order}</p>
                  <h3 className="mt-4 font-display text-4xl leading-tight font-medium text-foreground transition-colors group-hover:text-primary sm:text-5xl">
                    {page.label}
                  </h3>
                  <p className="mt-5 max-w-md text-sm leading-[1.9] text-muted-foreground">
                    {page.blurb}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-3 border-b border-primary/50 pb-2 text-sm text-primary">
                    Đọc chương{" "}
                    <ArrowRight
                      className="size-4 transition-transform group-hover:translate-x-1"
                      aria-hidden
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="paper-surface px-5 py-16 lg:py-20">
          <HandScroll className="mx-auto max-w-5xl">
            <p className="px-6 py-10 text-center font-display text-2xl leading-relaxed text-foreground italic sm:px-14 sm:text-3xl">
              Người điều tra phải tìm cách bóc tách sự thật, hung thủ phải tìm cách bảo vệ bí mật,
              nhân chứng phải lựa chọn giữa việc nói ra và tiếp tục im lặng, còn những người nắm giữ
              quyền lực phải quyết định sự thật nào được phép tồn tại.
            </p>
          </HandScroll>
        </div>
      </section>
    </>
  );
}
