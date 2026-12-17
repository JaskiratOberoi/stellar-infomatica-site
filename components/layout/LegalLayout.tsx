import type { ReactNode } from "react";
import { Window } from "@/components/desk/Window";
import { BackLink, CONTAINER } from "@/components/ui/primitives";

export function LegalLayout({ title, date, children }: { title: string; date: string; children: ReactNode }) {
  return (
    <div className={`${CONTAINER} pb-10 pt-4`}>
      <BackLink href="/">Home</BackLink>
      <Window
        title={`${title.replace(/\s+/g, "-")}.txt`}
        meta={`Updated ${date}`}
        className="window-in mx-auto mt-2 max-w-[56rem]"
        bodyClassName="px-6 py-10 sm:px-12 sm:py-14"
      >
        <h1 className="text-[clamp(2rem,4.4vw,3rem)]">{title}</h1>
        <p className="label-caps mt-4 text-dim">Last updated {date}</p>
        <article className="mt-10 max-w-[68ch] space-y-10 border-t border-line pt-10 leading-relaxed text-dim [&_h2]:mb-3 [&_h2]:text-[1.375rem] [&_h2]:font-medium [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h2]:text-ink [&_p]:mb-4 [&_strong]:text-ink">
          {children}
        </article>
      </Window>
    </div>
  );
}
