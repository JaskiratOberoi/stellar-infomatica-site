import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GROUPS, PRODUCTS, bySlug } from "@/lib/products";
import { shotsFor } from "@/lib/shots";
import { DEMO_MAILTO, shortName } from "@/lib/site";
import { Window } from "@/components/desk/Window";
import { DeskFile } from "@/components/desk/DeskFile";
import { AppTile } from "@/components/desk/ProductIcon";
import { ArrowLeft, ArrowRight, ArrowUpRight, BackLink, ButtonAnchor, ButtonLink, CONTAINER, Check, Status } from "@/components/ui/primitives";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return { title: `${p.name} — ${p.short}`, description: p.summary };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();

  const shots = shotsFor(p.slug);
  const i = PRODUCTS.findIndex((x) => x.slug === p.slug);
  const prev = PRODUCTS[(i - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(i + 1) % PRODUCTS.length];
  const related = p.related.map(bySlug).filter((x) => x !== undefined);
  const file = `${shortName(p.name).replace(/\s+/g, "-")}.app`;

  return (
    <div className={`${CONTAINER} space-y-8 pb-10 pt-4 md:space-y-10`}>
      <BackLink href="/#index">All systems</BackLink>

      <Window
        title={file}
        meta={GROUPS[p.group].title}
        status={p.provenance}
        className="window-in !mt-2"
        bodyClassName="grid gap-10 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]"
      >
        <div>
          <div className="flex items-center gap-4">
            <AppTile name={p.slug} size="lg" />
            <p className="label-caps text-violet-deep">{p.short}</p>
          </div>
          <h1 className="mt-6 text-[clamp(2.25rem,5vw,3.5rem)]">{p.name}</h1>
          <p className="mt-6 max-w-[60ch] text-[1.0625rem] text-dim">{p.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonAnchor href={DEMO_MAILTO}>Request a demo <ArrowUpRight /></ButtonAnchor>
            {p.slug === "biosentry" && <ButtonLink href="/clinical" tone="secondary">Read the clinical logic</ButtonLink>}
          </div>
        </div>
        <dl className="self-start rounded-[0.75rem] border border-line bg-surface text-[0.9375rem]">
          <div className="border-b border-line px-5 py-4">
            <dt className="label-caps text-dim">Runs on</dt>
            <dd className="mt-1.5 font-medium">{p.platform}</dd>
          </div>
          <div className="px-5 py-4">
            <dt className="label-caps text-dim">Status</dt>
            <dd className="mt-2">
              <ul className="space-y-2.5">
                {p.marks.map((m) => (
                  <li key={m.label} className="flex items-start justify-between gap-4">
                    <span>{m.label}</span>
                    <Status planned={m.mark === "deferred"} />
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </Window>

      {shots.map((s) => (
        <Window key={s.src} dark title={`${shortName(p.name)} · ${s.title}`} meta={s.note ?? "Live screen, details blurred"}>
          <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 1280px) 74rem, 100vw" className="block h-auto w-full" priority={s === shots[0]} />
        </Window>
      ))}

      <Window title="What it does" meta={`${p.features.length} items`} bodyClassName="px-2 py-2 sm:px-4">
        <ul className="grid md:grid-cols-2 md:gap-x-4">
          {p.features.map((f) => (
            <li key={f} className="flex gap-3 border-b border-line px-3 py-4 last:border-b-0 sm:px-4">
              <Check className="mt-1 shrink-0 text-violet-deep" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </Window>

      {related.length > 0 && (
        <section aria-labelledby="related-h" className="pt-2">
          <h2 id="related-h" className="label-caps text-dim">Works alongside</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {related.map((r) => <li key={r.slug}><DeskFile product={r} /></li>)}
          </ul>
        </section>
      )}

      <nav aria-label="More systems" className="grid gap-4 border-t border-ink/15 pt-6 sm:grid-cols-2">
        <Link href={`/products/${prev.slug}`} className="group flex min-h-16 items-center gap-3 rounded-[0.75rem] border border-ink/10 bg-white px-5 py-4 transition-colors duration-150 hover:border-ink/40">
          <ArrowLeft className="text-dim group-hover:text-ink" />
          <span><span className="label-caps block text-dim">Previous</span><span className="font-medium">{prev.name}</span></span>
        </Link>
        <Link href={`/products/${next.slug}`} className="group flex min-h-16 items-center justify-end gap-3 rounded-[0.75rem] border border-ink/10 bg-white px-5 py-4 text-right transition-colors duration-150 hover:border-ink/40">
          <span><span className="label-caps block text-dim">Next</span><span className="font-medium">{next.name}</span></span>
          <ArrowRight className="text-dim group-hover:text-ink" />
        </Link>
      </nav>
    </div>
  );
}
