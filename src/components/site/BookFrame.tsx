import type { ReactNode } from "react";

export function BookFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`book-paper border-2 border-primary/50 p-1 ${className}`}>
      <div className="h-full border border-primary/40">{children}</div>
    </div>
  );
}
