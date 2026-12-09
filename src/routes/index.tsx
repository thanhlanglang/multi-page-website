import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import scrollPalace from "@/assets/scroll-palace.jpg";
import tileStory from "@/assets/tile-story.jpg";
import { EdictScroll } from "@/components/site/EdictScroll";
import { BookFrame } from "@/components/site/BookFrame";
import { HandScroll } from "@/components/site/HandScroll";
import { ReferencePanel } from "@/components/site/ReferencePanel";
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
      <section>
        <ReferencePanel
          layout="center"
          image={tileStory}
          alt="Tranh lụa cổ vẽ hoàng hậu một mình trong điện vắng"
          title="Phủ Hách Hòa"
          label="Tổng kết & phát triển ý tưởng · Bản sơ bộ 1"
          priority
          heading="h1"
        >
          <p>
            Định hướng xây dựng cốt truyện, cơ chế vận hành, hệ thống phá án và tương tác giữa người
            chơi.
          </p>
          <div className="reference-actions">
            <Link to="/dinh-huong">
              Bắt đầu đọc <ArrowRight className="size-4" aria-hidden />
            </Link>
            <Link to="/" hash="muc-luc">
              Xem mục lục
            </Link>
          </div>
        </ReferencePanel>
      </section>
      <section>
        <ReferencePanel
          layout="horizontal"
          image={scrollPalace}
          alt="Tranh cổ vẽ phi tần và quan lại trong ngự hoa viên"
          title="Cung triều & phá án"
          label="Phủ Hách Hòa · Cung triều"
        >
          <p>
            Phủ Hách Hòa sẽ được xây dựng theo mô hình roleplay cung triều kết hợp trinh thám, phá
            án và đấu trí giữa các tuyến nhân vật.
          </p>
          <p className="mt-4">
            Mỗi người đều có câu chuyện riêng, nhưng những câu chuyện ấy có thể giao nhau tại một
            thời điểm nhất định và tạo nên những biến cố không ai lường trước.
          </p>
        </ReferencePanel>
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
        <ul className="reference-chapters">
          {sitePages.map((page, index) => (
            <li key={page.to}>
              <ReferencePanel
                layout={index % 3 === 0 ? "vertical" : index % 3 === 1 ? "horizontal" : "center"}
                image={page.image}
                alt={page.alt}
                title={page.label}
                label={`Chương ${page.order}`}
              >
                <p>{page.blurb}</p>
                <div className="reference-actions">
                  <Link to={page.to}>
                    Đọc chương <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </ReferencePanel>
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
