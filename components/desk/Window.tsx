import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* A window on the desk: title bar with three quiet dots, a centred
   title, optional meta on the right and an optional status line. */
export function Window({
  title,
  meta,
  status,
  children,
  className,
  bodyClassName,
  id,
  dark,
}: {
  title: string;
  meta?: ReactNode;
  status?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  id?: string;
  dark?: boolean;
}) {
  return (
    <section
      id={id}
      aria-label={title}
      className={cn(
        "overflow-hidden rounded-[0.875rem] border shadow-(--shadow-window)",
        dark ? "border-ink/80 bg-[#0c0d10] text-white" : "border-ink/10 bg-white",
        className,
      )}
    >
      <div className={cn("grid h-10 grid-cols-[1fr_auto_1fr] items-center gap-3 border-b px-3.5", dark ? "border-white/10 bg-[#15161a]" : "border-line bg-surface")}>
        <span className="flex gap-1.5" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn("h-2.5 w-2.5 rounded-full", dark ? "bg-white/20" : "bg-ink/15")} />
          ))}
        </span>
        <span className={cn("truncate text-[0.8125rem] font-medium", dark ? "text-white/80" : "text-ink/80")}>{title}</span>
        <span className={cn("label-caps hidden max-w-full justify-self-end truncate sm:block", dark ? "text-white/50" : "text-dim")}>{meta}</span>
      </div>
      <div className={bodyClassName}>{children}</div>
      {status && (
        <div className={cn("label-caps border-t px-4 py-2.5", dark ? "border-white/10 text-white/55" : "border-line bg-surface text-dim")}>{status}</div>
      )}
    </section>
  );
}
