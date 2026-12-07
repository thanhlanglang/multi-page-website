import type { ReactNode } from "react";

// One wooden roller of the unrolled edict: a dark rod with a gold cap at each end.
function Roller() {
  return (
    <div aria-hidden className="relative -my-3 w-3 shrink-0 sm:-my-4 sm:w-5">
      <div className="absolute inset-x-0 top-0 h-3 bg-primary sm:h-4" />
      <div className="absolute inset-x-0 top-3 bottom-3 bg-linear-to-r from-ink via-secondary to-ink sm:top-4 sm:bottom-4" />
      <div className="absolute inset-x-0 bottom-0 h-3 bg-primary sm:h-4" />
    </div>
  );
}

// An imperial edict laid open: aged silk between two rollers, ruled like a page of an old
// woodblock book (double frame, title slip down one side, a vermilion seal at the end).
export function EdictScroll({
  slip,
  seal,
  children,
}: {
  slip: string;
  seal: [string, string];
  children: ReactNode;
}) {
  return (
    <div className="flex items-stretch shadow-2xl shadow-ink">
      <Roller />
      <div className="min-w-0 flex-1 bg-silk p-2 text-silk-foreground sm:p-3">
        <div className="border-2 border-silk-foreground/70 p-1">
          <div className="grid border border-silk-foreground/50 md:grid-cols-[auto_minmax(0,1fr)]">
            <p className="hidden border-r border-silk-foreground/50 px-4 py-8 font-display text-lg tracking-[0.3em] whitespace-nowrap [writing-mode:vertical-rl] md:block">
              {slip}
            </p>
            <div className="relative min-w-0 px-5 py-8 sm:px-10 sm:py-12">
              {children}
              <div className="mt-10 flex justify-end">
                <p
                  aria-hidden
                  className="-rotate-3 border-2 border-seal p-1 text-center font-display text-xl leading-none font-semibold text-seal sm:text-2xl"
                >
                  <span className="block border border-seal px-3 py-2">
                    {seal[0]}
                    <span className="mt-1 block">{seal[1]}</span>
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Roller />
    </div>
  );
}
