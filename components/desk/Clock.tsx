"use client";

import { useEffect, useState } from "react";

/* Menu-bar clock. Renders after mount so the static HTML never shows a stale time. */
export function Clock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return <span className="inline-block w-[7.5rem]" aria-hidden />;
  const day = now.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  const time = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
  return (
    <time dateTime={now.toISOString()} className="tabular whitespace-nowrap text-[0.8125rem] text-dim">
      {day} <span className="text-ink">{time}</span>
    </time>
  );
}
