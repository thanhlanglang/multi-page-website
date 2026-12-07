import type { ReactNode } from "react";

// The double ruled frame of an old woodblock book page.
export function BookFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`border-2 border-primary/50 p-1 ${className}`}>
      <div className="h-full border border-primary/40">{children}</div>
    </div>
  );
}
