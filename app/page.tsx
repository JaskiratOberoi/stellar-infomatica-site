import Image from "next/image";
import Link from "next/link";
import { GROUPS, PRODUCTS, byGroup, bySlug, type ProductGroup } from "@/lib/products";
import { SHOTS, coverFor } from "@/lib/shots";
import { DEMO_MAILTO, SUPPORT_EMAIL, shortName } from "@/lib/site";
import { Window } from "@/components/desk/Window";
import { DeskFile } from "@/components/desk/DeskFile";
import { AppTile } from "@/components/desk/ProductIcon";
import { ArrowLink, ArrowUpRight, ButtonAnchor, ButtonLink, CONTAINER, SectionHead, Status } from "@/components/ui/primitives";

const LEFT = PRODUCTS.slice(0, 6);
const RIGHT = PRODUCTS.slice(6);
const FEATURED = PRODUCTS.filter((p) => SHOTS[p.slug]);
const PLANNED = PRODUCTS.flatMap((p) => p.marks.filter((m) => m.mark === "deferred").map((m) => ({ product: p, label: m.label })));
const AVAILABLE_COUNT = PRODUCTS.reduce((n, p) => n + p.marks.filter((m) => m.mark === "committed").length, 0);

const STATS = [
  ["12", "systems in the suite"],
  ["4", "parts of the laboratory"],
  ["~90", "units on the stock ledger"],
  ["10", "roles in the LIS model"],
];

export default function HomePage() {
  return (
    <>
      {/* ── The desk ─────────────────────────────────────────── */}
      <section className="mx-auto grid w-full max-w-[96rem] gap-6 px-4 pb-6 pt-8 sm:px-6 md:pt-12 xl:grid-cols-[13rem_minmax(0,1fr)_13rem]">
        <ul className="hidden content-start justify-items-center gap-x-2 gap-y-3 xl:grid xl:grid-cols-2" aria-label="Laboratory and clinical systems">
          {LEFT.map((p) => <li key={p.slug}><DeskFile product={p} /></li>)}
        </ul>

        <Window
          title="README.txt"
          meta="Stellar Infomatica"
          status="12 systems on the desk. Open one to read what it does."
          className="window-in mx-auto w-full max-w-[52rem]"
          bodyClassName="px-6 py-10 sm:px-12 sm:py-14"
        >
          <p className="label-caps text-violet-deep">Laboratory software · built inside a working lab network</p>
          <h1 className="mt-5 max-w-[19ch] text-[clamp(2.125rem,4.6vw,3.25rem)]">Twelve systems that run a diagnostic laboratory, from the analyzer to the signed report.</h1>
          <p className="mt-6 max-w-[58ch] text-[1.0625rem] text-dim">
            Stellar Infomatica builds the software a laboratory network works on every day: analyzer interfacing, the laboratory information system, prenatal and allergy screening engines, stores, and people. The screens on this site are the real systems, with patient and client details blurred.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonAnchor href={DEMO_MAILTO}>Request a demo <ArrowUpRight /></ButtonAnchor>
            <ButtonLink href="#systems" tone="secondary">Browse the systems</ButtonLink>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-8 sm:grid-cols-4">
            {STATS.map(([n, label]) => (
              <div key={label} className="flex flex-col">
                <dt className="mt-2 text-[0.875rem] leading-snug text-dim">{label}</dt>
                <dd className="tabular order-first text-[2rem] leading-none tracking-[-0.04em]">{n}</dd>
              </div>
            ))}
          </dl>
        </Window>

        <ul className="hidden content-start justify-items-center gap-x-2 gap-y-3 xl:grid xl:grid-cols-2" aria-label="Stores, people and finance systems">
          {RIGHT.map((p) => <li key={p.slug}><DeskFile product={p} /></li>)}
        </ul>

        {/* Below xl the desk icons sit under the window. */}
        <ul className="grid grid-cols-3 justify-items-center gap-y-2 sm:grid-cols-4 md:grid-cols-6 xl:hidden" aria-label="All systems">
          {PRODUCTS.map((p) => <li key={p.slug}><DeskFile product={p} /></li>)}
        </ul>
      </section>

      {/* ── Selected systems, with their real screens ─────────── */}
      <div className={`${CONTAINER} space-y-8 pb-10 pt-8 md:space-y-12 md:pt-14`}>
        <Window id="systems" title="Selected systems" meta={`${FEATURED.length} of 12`} bodyClassName="px-5 py-8 sm:px-10 sm:py-12">
          <SectionHead
            eyebrow="Screens from the running systems"
            title="What the laboratory actually sees."
            lead="Seven of the twelve, captured from the running systems. Names, sample IDs and figures are blurred; the Affinity screen shows demonstration data."
          />
          <ul className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
            {FEATURED.map((p) => {
              const shot = coverFor(p.slug)!;
              return (
                <li key={p.slug}>
                  <Link href={`/products/${p.slug}`} className="group block">
                    <span className="block overflow-hidden rounded-[0.625rem] border border-ink/15 bg-[#0c0d10]">
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        width={shot.width}
                        height={shot.height}
                        sizes="(min-width: 768px) 36rem, 100vw"
                        className="aspect-[16/9] w-full object-cover object-left-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                      />
                    </span>
                    <span className="label-caps mt-5 flex flex-wrap gap-x-3 gap-y-1 text-dim">
                      <span className="text-violet-deep">{GROUPS[p.group].title}</span>
                      <span>{p.platform}</span>
                    </span>
                    <span className="mt-2 flex items-baseline justify-between gap-4">
                      <span className="text-[1.375rem] font-medium tracking-[-0.02em]">{p.name}</span>
                      <ArrowUpRight className="text-dim transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                    </span>
                    <span className="mt-1 block text-dim">{p.short}. {p.features[0]}.</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Window>

        {/* ── The index: every system, as a list ──────────────── */}
        <Window id="index" title="Systems" meta="12 items" status="Select a row to open the system." bodyClassName="px-2 pb-2 pt-8 sm:px-4 sm:pt-12">
          <SectionHead className="px-3 sm:px-6" title="Twelve systems across four parts of the laboratory." />
          <div className="mt-8">
            <div className="label-caps hidden grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1fr)_1.5rem] gap-6 border-b border-line px-3 pb-3 text-dim md:grid sm:px-6">
              <span>Name</span><span>What it covers</span><span>Runs on</span><span />
            </div>
            {(Object.keys(GROUPS) as ProductGroup[]).map((g) => (
              <div key={g}>
                <h3 className="label-caps bg-surface px-3 py-2.5 text-ink sm:px-6">{GROUPS[g].title}</h3>
                <ul>
                  {byGroup(g).map((p) => (
                    <li key={p.slug} className="border-b border-line last:border-b-0">
                      <Link
                        href={`/products/${p.slug}`}
                        className="group grid grid-cols-[minmax(0,1fr)_1.5rem] items-center gap-x-6 gap-y-1 rounded-[0.5rem] px-3 py-3.5 transition-colors duration-150 hover:bg-mist sm:px-6 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1.6fr)_minmax(0,1fr)_1.5rem]"
                      >
                        <span className="flex items-center gap-3">
                          <AppTile name={p.slug} size="sm" />
                          <span className="font-medium">{p.name}</span>
                        </span>
                        <span className="col-start-1 text-[0.9375rem] text-dim md:col-start-2">{p.short}</span>
                        <span className="col-start-1 text-[0.875rem] text-dim md:col-start-3">{p.platform}</span>
                        <ArrowUpRight className="col-start-2 row-start-1 text-dim transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink md:col-start-4" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Window>

        {/* ── Principles: a board of widgets ──────────────────── */}
        <section id="principles" aria-labelledby="principles-h" className="pt-6">
          <p className="label-caps text-violet-deep">Principles</p>
          <h2 id="principles-h" className="mt-4 max-w-[20ch] text-[clamp(1.75rem,3.2vw,2.5rem)]">How the suite is built, at a glance.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-6">
            <article className="rounded-[1.125rem] border border-ink/10 bg-white p-7 md:col-span-4">
              <p className="label-caps text-dim">One sample, one trail</p>
              <h3 className="mt-4 max-w-[26ch] text-[1.5rem]">The analyzer, the worksheet and the report are the same record.</h3>
              <p className="mt-3 max-w-[58ch] text-dim">
                Synapse decodes the analyzer and writes the result into the LIS. Infinity carries the order, the worksheet and the report on one API. Polaris authenticates the in-range results it is allowed to, and logs each decision.
              </p>
              <ol className="label-caps mt-7 flex flex-wrap items-center gap-2 text-ink">
                {["synapse", "infinity", "polaris"].map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    {i > 0 && <span className="text-dim" aria-hidden>→</span>}
                    <Link href={`/products/${s}`} className="inline-flex min-h-9 items-center gap-2 rounded-full border border-line py-1 pl-1 pr-3 hover:border-ink/50">
                      <AppTile name={s} size="sm" className="h-7 w-7 rounded-full shadow-none" />
                      {shortName(bySlug(s)!.name)}
                    </Link>
                  </li>
                ))}
              </ol>
            </article>

            <article className="flex flex-col justify-between rounded-[1.125rem] bg-[linear-gradient(150deg,#8f6bff_0%,#5b3fd0_70%)] p-7 text-white md:col-span-2">
              <p className="label-caps text-white">On-premise</p>
              <div className="mt-10">
                <h3 className="text-[1.5rem]">Screening data stays in the laboratory.</h3>
                <p className="mt-3 text-white/85">BioSentry runs on-premise, so prenatal screening data is processed inside the laboratory that owns it.</p>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-[1.125rem] bg-ink p-7 text-white md:col-span-2">
              <p className="label-caps text-dim-on-ink">Offline-safe</p>
              <div className="mt-10">
                <h3 className="text-[1.5rem]">No result is lost to a bad network.</h3>
                <p className="mt-3 text-dim-on-ink">When the LIS or the network is down, Synapse queues results on the lab PC and writes them when the link returns.</p>
              </div>
            </article>

            <article className="rounded-[1.125rem] border border-ink/10 bg-white p-7 md:col-span-2">
              <p className="label-caps text-dim">Audit trail</p>
              <h3 className="mt-6 text-[1.5rem]">Every action leaves a record.</h3>
              <p className="mt-3 text-dim">Each decision Polaris makes, each stock mutation in Matter and each reveal of a masked identifier in Apex is written to a log.</p>
            </article>

            <article className="flex flex-col rounded-[1.125rem] border border-ink/10 bg-white p-7 md:col-span-2">
              <p className="label-caps text-dim">Method shown</p>
              <h3 className="mt-6 text-[1.5rem]">A risk the clinician can check.</h3>
              <p className="mt-3 text-dim">BioSentry shows background, biochemistry and combined risk side by side, with MoM and corrected MoM.</p>
              <ArrowLink href="/clinical" className="mt-auto pt-5">Read the clinical logic</ArrowLink>
            </article>
          </div>
        </section>

        {/* ── Roadmap ─────────────────────────────────────────── */}
        <Window
          id="roadmap"
          title="Roadmap"
          meta={`${PLANNED.length} planned`}
          status={`${AVAILABLE_COUNT} capabilities are marked available on the system pages. The ${PLANNED.length} above are not built yet.`}
          bodyClassName="px-2 pb-2 pt-8 sm:px-4 sm:pt-12"
        >
          <SectionHead
            className="px-3 sm:px-6"
            title="What is planned, and not yet built."
            lead="Every system page marks each capability as available or planned. These are the planned ones, so nobody buys a promise by mistake."
          />
          <div className="mt-8">
            <div className="label-caps hidden grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_7rem] gap-6 border-b border-line px-3 pb-3 text-dim sm:grid sm:px-6">
              <span>System</span><span>Capability</span><span>State</span>
            </div>
            <ul>
              {PLANNED.map(({ product, label }) => (
                <li key={product.slug + label} className="grid items-center gap-x-6 gap-y-2 border-b border-line px-3 py-3.5 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)_7rem] sm:px-6">
                  <Link href={`/products/${product.slug}`} className="flex items-center gap-3 font-medium hover:underline">
                    <AppTile name={product.slug} size="sm" />
                    {product.name}
                  </Link>
                  <span className="text-dim">{label}</span>
                  <span><Status planned /></span>
                </li>
              ))}
            </ul>
          </div>
        </Window>

        {/* ── Contact: a new message ──────────────────────────── */}
        <Window id="contact" title="New Message" className="mx-auto max-w-[56rem]" bodyClassName="">
          <dl className="text-[0.9375rem]">
            <div className="flex gap-3 border-b border-line px-5 py-3 sm:px-8">
              <dt className="w-16 shrink-0 text-dim">To:</dt>
              <dd className="min-w-0 break-words font-medium">{SUPPORT_EMAIL}</dd>
            </div>
            <div className="flex gap-3 border-b border-line px-5 py-3 sm:px-8">
              <dt className="w-16 shrink-0 text-dim">Subject:</dt>
              <dd>Demonstration request</dd>
            </div>
          </dl>
          <div className="px-5 py-10 sm:px-8 sm:py-14">
            <h2 className="max-w-[18ch] text-[clamp(2rem,4.4vw,3.25rem)]">Tell us which part of the laboratory you want to see.</h2>
            <p className="mt-5 max-w-[56ch] text-[1.0625rem] text-dim">
              Write to us with the size of your laboratory and the systems you are interested in. We reply by email and arrange a walkthrough.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonAnchor href={DEMO_MAILTO} tone="accent" size="lg">Write to us <ArrowUpRight /></ButtonAnchor>
              <ButtonLink href="#index" tone="secondary" size="lg">See all twelve systems</ButtonLink>
            </div>
          </div>
        </Window>
      </div>
    </>
  );
}
