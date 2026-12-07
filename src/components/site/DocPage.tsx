import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { DocSection } from "@/content/types";
import { sitePages, type SitePath } from "@/lib/pages";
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
      <header className="border-b border-border bg-panel">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 pt-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16 lg:px-10 lg:pt-20">
          <div className="pb-4 lg:pb-20">
            <SectionLabel en={`Chương ${page.order}`} vi={page.label} />
            <h1 className="mt-8 font-display text-4xl leading-[1.1] font-medium text-balance text-gold-soft sm:text-5xl lg:text-6xl">
              {page.title}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
              {page.blurb}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-xs self-end lg:mr-6 lg:max-w-sm">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 -bottom-px translate-x-3 -translate-y-3 rounded-t-full border border-b-0 border-primary/50"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full">
              <img
                src={page.image}
                alt={page.alt}
                width={900}
                height={1125}
                fetchPriority="high"
                className="size-full object-cover"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 lg:px-10">
        {sections.map((section) => (
          <section
            key={section.roman}
            className="grid gap-6 border-b border-border py-14 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-10 lg:py-20"
          >
            <p
              aria-hidden
              className="font-display text-6xl leading-none font-medium text-primary/50 md:text-7xl"
            >
              {section.roman}
            </p>
            <div className="max-w-3xl">
              <h2 className="font-display text-3xl leading-tight font-medium text-balance text-primary sm:text-4xl">
                {section.title}
              </h2>
              {section.note ? <p className="label-caps mt-4">{section.note}</p> : null}
              <div className="mt-8 space-y-6">
                {section.paragraphs.map((text, i) =>
                  isExample(text) ? (
                    <p
                      key={i}
                      className="border-l border-primary/60 bg-card/60 py-4 pr-4 pl-5 text-[0.95rem] leading-[1.85] text-foreground/85 italic"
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
          </section>
        ))}
      </div>

      <nav
        aria-label="Chương trước và chương sau"
        className="mx-auto grid max-w-7xl gap-px px-5 py-14 sm:grid-cols-2 lg:px-10"
      >
        {prev ? (
          <Link
            to={prev.to}
            className="group flex items-center gap-4 border border-border p-6 transition-colors hover:bg-card"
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
            className="group flex items-center gap-4 border border-border p-6 transition-colors hover:bg-card"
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
            className="group flex items-center justify-end gap-4 border border-border p-6 text-right transition-colors hover:bg-card"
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
            className="group flex items-center justify-end gap-4 border border-border p-6 text-right transition-colors hover:bg-card"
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
