"use client";

import Link from "next/link";
import { useState } from "react";
import { Wordmark, ButtonAnchor, ArrowUpRight } from "@/components/ui/primitives";
import { Clock } from "@/components/desk/Clock";
import { DEMO_MAILTO } from "@/lib/site";

const LINKS = [
  { href: "/#systems", label: "Systems" },
  { href: "/#index", label: "Index" },
  { href: "/#principles", label: "Principles" },
  { href: "/#roadmap", label: "Roadmap" },
  { href: "/clinical", label: "Clinical" },
  { href: "/#contact", label: "Contact" },
];

/* The menu bar across the top of the desk. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-desk/85 backdrop-blur-md">
      <div className="flex h-12 items-center gap-5 px-4 sm:px-5">
        <Link href="/" aria-label="Stellar Infomatica, home" className="flex min-h-11 items-center" onClick={() => setOpen(false)}>
          <Wordmark compact />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="rounded-[0.375rem] px-2.5 py-1.5 text-[0.8125rem] font-medium text-ink/75 transition-colors duration-150 hover:bg-ink/[0.07] hover:text-ink">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-4">
          <span className="hidden items-center gap-2 text-[0.8125rem] text-dim xl:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-deep" aria-hidden />
            Built inside a working lab network, India
          </span>
          <span className="hidden md:inline-flex"><Clock /></span>
          <ButtonAnchor href={DEMO_MAILTO} size="sm" className="hidden sm:inline-flex">
            Request a demo <ArrowUpRight />
          </ButtonAnchor>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[0.5rem] transition-transform duration-150 ease-out active:scale-95 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden>
              {open ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 6.5h14M3 13.5h14" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-sheet" aria-label="Menu" className="border-t border-ink/10 bg-desk px-4 pb-4 pt-2 lg:hidden">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-ink/10">
                <Link href={l.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between text-[1.0625rem] font-medium">
                  {l.label} <ArrowUpRight className="text-dim" />
                </Link>
              </li>
            ))}
          </ul>
          <ButtonAnchor href={DEMO_MAILTO} className="mt-4 w-full">
            Request a demo <ArrowUpRight />
          </ButtonAnchor>
        </nav>
      )}
    </header>
  );
}
