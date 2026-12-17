import Image from "next/image";
import Link from "next/link";
import { coverFor } from "@/lib/shots";
import { shortName } from "@/lib/site";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

const lift = "transition-transform duration-200 ease-out group-hover:-translate-y-1 group-hover:-rotate-2 group-hover:scale-[1.06]";
/* The folded top-right corner every file on the desk shares. */
const dogEar = "[clip-path:polygon(0_0,calc(100%-11px)_0,100%_11px,100%_100%,0_100%)]";

/* A system on the desk. One with a captured screen shows that screen as the
   file's preview; one without is a plain text file. */
export function DeskFile({ product, className }: { product: Product; className?: string }) {
  const cover = coverFor(product.slug);
  const name = shortName(product.name);
  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn("group flex w-[6rem] flex-col items-center gap-2 rounded-[0.625rem] px-1 py-2 text-center transition-transform duration-150 ease-out active:scale-[0.97]", className)}
    >
      <span className="flex h-[3.5rem] items-end drop-shadow-[0_6px_8px_rgba(40,30,80,0.22)]">
        {cover ? (
          <span className={cn("block w-[4.75rem] overflow-hidden rounded-[0.25rem] bg-white p-[2px]", dogEar, lift)}>
            <Image src={cover.src} alt="" width={152} height={100} sizes="76px" className="aspect-[3/2] w-full rounded-[0.125rem] object-cover object-left-top" />
          </span>
        ) : (
          <span className={cn("relative block h-[3.5rem] w-[2.75rem] rounded-[0.25rem] bg-white px-[7px] pt-[9px]", dogEar, lift)} aria-hidden>
            {[100, 82, 100, 64, 90].map((w, i) => (
              <span key={i} className="mb-[4px] block h-[2px] rounded-full bg-ink/15" style={{ width: `${w}%` }} />
            ))}
            <span className="absolute bottom-[4px] right-[4px] rounded-[3px] bg-ink/70 px-[3px] py-px font-mono text-[0.4375rem] font-semibold leading-none tracking-wide text-white">TXT</span>
          </span>
        )}
      </span>
      <span className="rounded-[0.3125rem] px-1.5 py-0.5 text-[0.8125rem] font-medium leading-tight group-hover:bg-violet-deep group-hover:text-white">
        {name}
        <span className="text-dim group-hover:text-white/80">{cover ? ".app" : ".txt"}</span>
      </span>
    </Link>
  );
}
