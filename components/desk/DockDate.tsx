"use client";

import { useEffect, useState } from "react";

/* The calendar tile in the dock: today's weekday and date, set after mount. */
export function DockDate() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="flex h-11 w-11 flex-col overflow-hidden rounded-[0.6875rem] bg-white text-center shadow-[0_6px_14px_-8px_rgba(11,11,12,0.6)] ring-1 ring-ink/10">
      <span className="bg-violet-deep py-[2px] font-mono text-[0.5rem] font-semibold uppercase leading-none tracking-wider text-white">
        {now ? now.toLocaleDateString("en-IN", { weekday: "short" }) : " "}
      </span>
      <span className="tabular flex flex-1 items-center justify-center text-[1.125rem] font-medium leading-none tracking-[-0.03em]">{now ? now.getDate() : ""}</span>
    </span>
  );
}
