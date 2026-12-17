import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ─── The mark ─────────────────────────────────────────────────
   Four discs and the star formed in the space between them.
   Geometry matches public/brand/ exactly. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("h-8 w-auto", className)} aria-hidden="true" fill="currentColor">
      <circle cx="22" cy="22" r="20" />
      <circle cx="78" cy="22" r="20" />
      <circle cx="22" cy="78" r="20" />
      <circle cx="78" cy="78" r="20" />
      <path d="M50 22A28 28 0 0 0 78 50A28 28 0 0 0 50 78A28 28 0 0 0 22 50A28 28 0 0 0 50 22Z" fill="#8f6bff" />
    </svg>
  );
}

export function Wordmark({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-brand", className)}>
      <Mark className={compact ? "h-5" : "h-7"} />
      <span className={cn("font-semibold uppercase leading-none tracking-[0.14em]", compact ? "text-[0.8125rem]" : "text-[1rem]")}>
        Stellar <span className="font-medium text-dim">Infomatica</span>
      </span>
    </span>
  );
}

/* ─── Icons: one stroke weight ─────────────────────────────── */
const iconBase = "inline-block h-[1em] w-[1em] shrink-0 align-[-0.1em]";
function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={cn(iconBase, className)} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
export const ArrowRight = ({ className }: { className?: string }) => <Icon className={className} d="M2.5 8h10.5M8.5 3.5L13 8l-4.5 4.5" />;
export const ArrowLeft = ({ className }: { className?: string }) => <Icon className={className} d="M13.5 8H3M7.5 3.5L3 8l4.5 4.5" />;
export const ArrowUpRight = ({ className }: { className?: string }) => <Icon className={className} d="M4.5 11.5l7-7M5.5 4.5h6v6" />;
export const Check = ({ className }: { className?: string }) => <Icon className={className} d="M3 8.5l3.2 3.2L13 4.8" />;

/* ─── Buttons ──────────────────────────────────────────────── */
type ButtonProps = { tone?: "primary" | "secondary" | "accent" | "onDark"; size?: "sm" | "md" | "lg"; className?: string; children: ReactNode };

const buttonBase =
  "inline-flex items-center justify-center gap-1.5 rounded-[0.4375rem] font-medium leading-tight text-center transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97]";
const buttonTone = {
  primary: "bg-ink text-white hover:bg-violet-deep",
  secondary: "border border-ink/15 bg-white text-ink hover:border-ink/60",
  accent: "bg-violet-deep text-white hover:bg-ink",
  onDark: "bg-white text-ink hover:bg-violet",
};
const buttonSize = {
  sm: "min-h-8 px-3 py-1 text-[0.8125rem]",
  md: "min-h-11 px-4 py-2 text-[0.9375rem]",
  lg: "min-h-12 px-5 py-3 text-[1rem]",
};

export function ButtonLink({ tone = "primary", size = "md", className, children, ...rest }: ButtonProps & ComponentProps<typeof Link>) {
  return <Link className={cn(buttonBase, buttonTone[tone], buttonSize[size], className)} {...rest}>{children}</Link>;
}
export function ButtonAnchor({ tone = "primary", size = "md", className, children, ...rest }: ButtonProps & ComponentProps<"a">) {
  return <a className={cn(buttonBase, buttonTone[tone], buttonSize[size], className)} {...rest}>{children}</a>;
}

/* Text link with an arrow. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center gap-1.5 font-medium text-violet-deep hover:underline", className)}>
      {children} <ArrowRight />
    </Link>
  );
}

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="label-caps inline-flex min-h-11 items-center gap-2 text-dim hover:text-ink">
      <ArrowLeft /> {children}
    </Link>
  );
}

/* Status badge: Available or Planned. */
export function Status({ planned }: { planned?: boolean }) {
  return (
    <span className={cn("label-caps inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1", planned ? "border border-line text-dim" : "bg-mist text-violet-deep")}>
      <span className={cn("h-1.5 w-1.5 rounded-full", planned ? "bg-dim/50" : "bg-violet-deep")} aria-hidden />
      {planned ? "Planned" : "Available"}
    </span>
  );
}

/* Section heading with an optional lead, used inside windows. */
export function SectionHead({ title, lead, eyebrow, className }: { title: string; lead?: string; eyebrow?: string; className?: string }) {
  return (
    <div className={className}>
      {eyebrow && <p className="label-caps mb-4 text-violet-deep">{eyebrow}</p>}
      <h2 className="max-w-[24ch] text-[clamp(1.75rem,3.2vw,2.5rem)]">{title}</h2>
      {lead && <p className="mt-4 max-w-[62ch] text-[1.0625rem] text-dim">{lead}</p>}
    </div>
  );
}

export const CONTAINER = "mx-auto w-full max-w-[76rem] px-4 sm:px-6";
