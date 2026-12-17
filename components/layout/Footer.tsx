import Link from "next/link";
import { GROUPS, byGroup, type ProductGroup } from "@/lib/products";
import { Wordmark, CONTAINER } from "@/components/ui/primitives";
import { SUPPORT_EMAIL, shortName } from "@/lib/site";

const link = "inline-flex min-h-9 items-center text-[0.9375rem] text-ink/80 hover:text-ink hover:underline";

export function Footer() {
  return (
    <footer className={`${CONTAINER} pb-10 pt-6 md:pb-28`}>
      <div className="border-t border-ink/15 pt-10">
        <div className="grid gap-10 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Wordmark />
            <p className="mt-5 max-w-[30ch] text-[0.9375rem] text-dim">Laboratory software, developed inside a working laboratory network in India.</p>
            <a href={`mailto:${SUPPORT_EMAIL}`} className={`${link} mt-3 font-medium`}>{SUPPORT_EMAIL}</a>
          </div>
          {(Object.keys(GROUPS) as ProductGroup[]).map((g) => (
            <div key={g}>
              <h2 className="label-caps text-dim">{GROUPS[g].title}</h2>
              <ul className="mt-3">
                {byGroup(g).map((p) => (
                  <li key={p.slug}><Link href={`/products/${p.slug}`} className={link}>{shortName(p.name)}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-ink/10 pt-6">
          <p className="max-w-[70ch] text-[0.875rem] text-dim">
            © 2026 Stellar Infomatica. The screening engines are decision support for qualified professionals; the reporting clinician signs the result.
          </p>
          <ul className="flex flex-wrap gap-x-6">
            <li><Link href="/clinical" className={link}>Clinical logic</Link></li>
            <li><Link href="/privacy" className={link}>Privacy</Link></li>
            <li><Link href="/terms" className={link}>Terms</Link></li>
            <li><Link href="/disclaimer" className={link}>Disclaimer</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
