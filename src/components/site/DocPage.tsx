import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { DocSection } from "@/content/types";
import { sitePages, type SitePath } from "@/lib/pages";
import { BookFrame } from "./BookFrame";
import { HangingScroll } from "./HangingScroll";
import { SectionLabel } from "./SectionLabel";

// Paragraphs that open with a worked example are set apart as asides.
const isExample = (text: string) => /^(Ví dụ|Chẳng hạn)/.test(text);

export function DocPage({ to, sections }: { to: SitePath; sections: DocSection[] }) {
  const index = sitePages.findIndex((p) => p.to === to);
  const page = sitePages[index];
  if (!page) return null;
  const prev = sitePages[index - 1];
  const next = sitePages[index + 1];

  return (
    <article>
      <header className="relative isolate overflow-hidden border-b border-border bg-panel">
        <img
          src={page.image}
          alt=""
          className="absolute inset-0 -z-10 size-full object-cover opacity-10"
        />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pt-12">
          <div className="lg:pb-16">
            <SectionLabel en={`Chương ${page.order}`} vi={page.label} />
            <h1 className="mt-8 font-display text-4xl leading-[1.1] font-medium text-balance text-gold-soft sm:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {page.blurb}
            </p>
          </div>
          <HangingScroll
            src={page.image}
            alt={page.alt}
            priority
            ornament={index % 3 === 0 ? "lobed" : index % 3 === 1 ? "antique" : "octagon"}
            className="mx-auto mb-12 w-full max-w-xs lg:mb-12 lg:max-w-xs"
          />
        </div>
      </header>

      {/* Each section is one ruled book page: the numeral in the margin column, the text beside it */}
      <div className="paper-surface mx-auto space-y-10 px-5 py-12 lg:space-y-14 lg:px-10 lg:py-20">
        {sections.map((section) => (
          <section key={section.roman} className="mx-auto max-w-5xl">
            <BookFrame>
              <div className="grid md:grid-cols-[8rem_minmax(0,1fr)]">
                <p
                  aria-hidden
                  className="border-b border-primary/40 px-6 py-5 font-display text-5xl leading-none font-medium text-primary/60 md:border-r md:border-b-0 md:py-12 md:text-center md:text-6xl"
                >
                  {section.roman}
                </p>
                <div className="max-w-3xl px-6 py-8 sm:px-10 sm:py-12">
                  <h2 className="font-display text-3xl leading-tight font-medium text-balance text-primary sm:text-4xl">
                    {section.title}
                  </h2>
                  {section.note ? <p className="label-caps mt-4">{section.note}</p> : null}
                  <div className="mt-8 space-y-6">
                    {section.paragraphs.map((text, i) =>
                      isExample(text) ? (
                        <p
                          key={i}
                          className="border-l border-primary/60 bg-card py-4 pr-4 pl-5 text-[0.95rem] leading-[1.85] text-foreground/85 italic"
                        >
                          {text}
                        </p>
                      ) : (
                        <p key={i} className="text-base leading-[1.9] text-foreground/90">
                          {text}
                        </p>
                      ),
                    )}
                  </div>
                </div>
              </div>
            </BookFrame>
          </section>
        ))}
      </div>

      <nav
        aria-label="Chương trước và chương sau"
        className="paper-surface grid gap-4 px-5 py-12 sm:grid-cols-2 lg:px-[max(2.5rem,calc((100%-64rem)/2))] lg:py-16"
      >
        {prev ? (
          <Link
            to={prev.to}
            className="group flex items-center gap-4 border-y-2 border-double border-primary/50 bg-card/40 p-6 transition-colors hover:bg-card"
          >
            <ArrowLeft className="size-5 shrink-0 text-primary" aria-hidden />
            <span className="min-w-0">
              <span className="label-caps block">Chương trước</span>
              <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                {prev.label}
              </span>
            </span>
          </Link>
        ) : (
          <Link
            to="/"
            className="group flex items-center gap-4 border-y-2 border-double border-primary/50 bg-card/40 p-6 transition-colors hover:bg-card"
          >
            <ArrowLeft className="size-5 shrink-0 text-primary" aria-hidden />
            <span className="min-w-0">
              <span className="label-caps block">Quay lại</span>
              <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                Trang chủ
              </span>
            </span>
          </Link>
        )}
        {next ? (
          <Link
            to={next.to}
            className="group flex items-center justify-end gap-4 border-y-2 border-double border-primary/50 bg-card/40 p-6 text-right transition-colors hover:bg-card"
          >
            <span className="min-w-0">
              <span className="label-caps block">Chương sau</span>
              <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                {next.label}
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
          </Link>
        ) : (
          <Link
            to="/"
            className="group flex items-center justify-end gap-4 border-y-2 border-double border-primary/50 bg-card/40 p-6 text-right transition-colors hover:bg-card"
          >
            <span className="min-w-0">
              <span className="label-caps block">Hết</span>
              <span className="mt-2 block font-display text-2xl text-foreground group-hover:text-primary">
                Về trang chủ
              </span>
            </span>
            <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden />
          </Link>
        )}
      </nav>
    </article>
  );
}
