import Link from "next/link";
import type { ReactNode } from "react";
import { DEMO_MAILTO } from "@/lib/site";
import { Mark } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { DockDate } from "./DockDate";

const item =
  "group relative flex h-11 w-11 origin-bottom items-center justify-center transition-transform duration-200 ease-out hover:-translate-y-1 hover:scale-[1.28] focus-visible:-translate-y-1 focus-visible:scale-[1.28] active:scale-110";
const tip =
  "pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[0.375rem] border border-ink/10 bg-white px-2 py-0.5 text-[0.625rem] font-medium text-ink opacity-0 shadow-[0_6px_14px_-8px_rgba(11,11,12,0.5)] transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100";
const tile = "flex h-11 w-11 items-center justify-center rounded-[0.6875rem] shadow-[0_6px_14px_-8px_rgba(11,11,12,0.6),inset_0_1px_0_rgba(255,255,255,0.35)]";

function Svg({ children }: { children: ReactNode }) {
  return <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden>{children}</svg>;
}

/* Filled, coloured tiles in the manner of a desktop dock. Colour lives here
   and nowhere else on the site. */
const ITEMS: { href: string; label: string; className: string; icon: ReactNode }[] = [
  {
    href: "/#systems",
    label: "Systems",
    className: "bg-[linear-gradient(160deg,#a98bff,#6a48e6)] text-white",
    icon: <Svg><path d="M3 7.500A2.500 2.500 0 0 1 5.500 5h3.600a2 2 0 0 1 1.500.7L11.800 7H18.500A2.500 2.500 0 0 1 21 9.500v7A2.500 2.500 0 0 1 18.500 19h-13A2.500 2.500 0 0 1 3 16.500z" /></Svg>,
  },
  {
    href: "/#index",
    label: "Index",
    className: "bg-[linear-gradient(160deg,#3a3a40,#0b0b0c)] text-white",
    icon: (
      <Svg>
        <rect x="4" y="4" width="7" height="7" rx="1.800" opacity=".55" /><rect x="13" y="4" width="7" height="7" rx="1.800" />
        <rect x="4" y="13" width="7" height="7" rx="1.800" /><rect x="13" y="13" width="7" height="7" rx="1.800" fill="#a98bff" />
      </Svg>
    ),
  },
  {
    href: "/#principles",
    label: "Principles",
    className: "bg-[linear-gradient(160deg,#4fd08a,#1f9d57)] text-white",
    icon: <Svg><path d="M12 2.500l7 2.800v5.400c0 4.500-2.900 8.300-7 9.800-4.100-1.500-7-5.300-7-9.800V5.300zM10.900 14.700l5-5-1.400-1.400-3.600 3.600-1.700-1.700-1.400 1.400z" /></Svg>,
  },
  {
    href: "/#roadmap",
    label: "Roadmap",
    className: "bg-[linear-gradient(160deg,#63a4ff,#2a62e8)] text-white",
    icon: <Svg><path d="M5 3h2v18H5zM8.500 4.500h9.300l-2.300 3.500 2.300 3.500H8.500z" /></Svg>,
  },
  {
    href: "/clinical",
    label: "Clinical logic",
    className: "bg-[linear-gradient(180deg,#ffd34d_0,#ffd34d_26%,#fbfaf7_26%)] text-ink/35 ring-1 ring-ink/10",
    icon: <Svg><path d="M6 11h12v1.500H6zM6 14.500h12V16H6zM6 18h8v1.500H6z" /></Svg>,
  },
];

export function Dock() {
  return (
    <nav aria-label="Dock" className="pointer-events-none fixed inset-x-0 bottom-4 z-40 hidden justify-center md:flex">
      <ul className="pointer-events-auto flex items-end gap-2 rounded-[1.25rem] border border-white/60 bg-white/55 px-2.5 py-2 shadow-[0_18px_40px_-18px_rgba(40,30,80,0.5)] backdrop-blur-xl">
        <li>
          <Link href="/" className={item} aria-label="Home">
            <span className={cn(tile, "bg-white ring-1 ring-ink/10")}><Mark className="h-6" /></span>
            <span className={tip}>Home</span>
          </Link>
        </li>
        {ITEMS.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className={item} aria-label={it.label}>
              <span className={cn(tile, it.className)}>{it.icon}</span>
              <span className={tip}>{it.label}</span>
            </Link>
          </li>
        ))}
        <li aria-hidden className="mx-0.5 h-9 w-px self-center bg-ink/15" />
        <li>
          <span className={item} aria-hidden>
            <DockDate />
          </span>
        </li>
        <li>
          <a href={DEMO_MAILTO} className={item} aria-label="Request a demo by email">
            <span className={cn(tile, "bg-[linear-gradient(160deg,#6fb6ff,#2f7df6)] text-white")}>
              <Svg><path d="M4.500 6h15A1.500 1.500 0 0 1 21 7.500v.300l-9 5.400-9-5.400v-.300A1.500 1.500 0 0 1 4.500 6zM3 10.100l9 5.400 9-5.400v6.400a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 3 16.500z" /></Svg>
            </span>
            <span className={tip}>Request a demo</span>
          </a>
        </li>
      </ul>
    </nav>
  );
}
