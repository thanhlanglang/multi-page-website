export function SectionLabel({ en, vi }: { en: string; vi: string }) {
  return (
    <p className="label-caps flex flex-wrap items-center gap-x-4 gap-y-1">
      <span aria-hidden className="h-px w-10 bg-primary/70" />
      <span>{en}</span>
      <span className="tracking-[0.2em] text-muted-foreground">{vi}</span>
    </p>
  );
}
