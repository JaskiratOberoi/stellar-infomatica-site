import { cn } from "@/lib/utils";

/* One glyph per system, drawn on a 24 grid with a single stroke weight.
   BioSentry has a logo of its own and uses that instead: see BioSentryMark. */
const GLYPHS: Record<string, string> = {
  synapse: "M7.2 11l9.6-4.2M7.2 13l9.6 4.2M5 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM19 8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM19 20.500a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  infinity: "M7 8.5c-4.6 0-4.6 7 0 7 3.6 0 4.4-7 10-7 4.600 0 4.600 7 0 7-5.600 0-6.400-7-10-7z",
  affinity: "M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3a4 4 0 0 0 5.700 5.700l1-1",
  nexus: "M4 4h7v7H4zM13 4h7v7h-7zM8.500 13h7v7h-7z",
  polaris: "M12 3c.8 5 4 8.200 9 9-5 .8-8.200 4-9 9-.8-5-4-8.200-9-9 5-.8 8.200-4 9-9z",
  sense: "M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z",
  matter: "M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8",
  sms: "M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7.500 15h9",
  "asset-tracker": "M3 12V4h8l10 10-8 8zM7.500 8.500h.01",
  apex: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.500-6 8-6s8 2 8 6",
  maximus: "M4 20V10M10 20V4M16 20v-7M21 20H3",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
  list: "M4 6h16M4 12h16M4 18h16",
};

/* The product's own mark, copied exactly; never redraw it. The waves are cut-outs, the lowest in Stellar violet. */
const SHIELD = "M50 5C62 12 76 15 90 15C92 52 80 82 50 96C20 82 8 52 10 15C24 15 38 12 50 5Z";
const WAVES = [
  "M33.95 27.62A23.1 23.1 0 0 0 66.05 27.62A4.1 4.1 0 0 0 60.35 21.72A14.9 14.9 0 0 1 39.65 21.72A4.1 4.1 0 0 0 33.95 27.62Z",
  "M22.16 41.91A41.6 41.6 0 0 0 77.84 41.91A4.1 4.1 0 0 0 72.35 35.82A33.4 33.4 0 0 1 27.65 35.82A4.1 4.1 0 0 0 22.16 41.91Z",
  "M23.18 64.79A60.1 60.1 0 0 0 76.82 64.79A4.1 4.1 0 0 0 73.16 57.45A51.9 51.9 0 0 1 26.84 57.45A4.1 4.1 0 0 0 23.18 64.79Z",
];

function BioSentryMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("h-[1.3em] w-[1.3em]", className)} aria-hidden>
      <path d={SHIELD + WAVES.join("")} fill="currentColor" fillRule="evenodd" />
      <path d={SHIELD} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <path d={WAVES[2]} fill="#8f6bff" />
    </svg>
  );
}

export function Glyph({ name, className }: { name: string; className?: string }) {
  if (name === "biosentry") return <BioSentryMark className={className} />;
  return (
    <svg viewBox="0 0 24 24" className={cn("h-[1em] w-[1em]", className)} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={GLYPHS[name] ?? GLYPHS.list} />
    </svg>
  );
}

/* The rounded app tile used on the desk, in lists and in the dock. */
export function AppTile({ name, size = "md", tone = "ink", className }: { name: string; size?: "sm" | "md" | "lg"; tone?: "ink" | "violet" | "paper"; className?: string }) {
  const sizes = { sm: "h-8 w-8 rounded-[0.5rem] text-[1rem]", md: "h-11 w-11 rounded-[0.6875rem] text-[1.375rem]", lg: "h-14 w-14 rounded-[0.875rem] text-[1.75rem]" };
  const tones = { ink: "bg-ink text-white", violet: "bg-violet-deep text-white", paper: "border border-ink/10 bg-white text-ink" };
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center shadow-[0_6px_14px_-8px_rgba(11,11,12,0.6)]", sizes[size], tones[tone], className)}>
      <Glyph name={name} />
    </span>
  );
}
