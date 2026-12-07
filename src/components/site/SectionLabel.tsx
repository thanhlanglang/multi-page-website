export function SectionLabel({ en, vi }: { en: string; vi: string }) {
  return (
    <p className="label-caps flex flex-wrap items-center gap-x-3 gap-y-1">
      <span>{en}</span>
      <span aria-hidden className="h-3.5 w-px bg-primary/60" />
      <span className="tracking-[0.2em]">{vi}</span>
    </p>
  );
}
