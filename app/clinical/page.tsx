import type { Metadata } from "next";
import { PathologyGrid } from "@/components/clinical/PathologyGrid";
import { MoMExplainer } from "@/components/clinical/MoMExplainer";
import { Window } from "@/components/desk/Window";
import { ArrowLink, BackLink, ButtonLink, CONTAINER, SectionHead } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Clinical logic — how BioSentry computes risk",
  description: "The pathologies, markers, MoM normalisation and covariates behind the Stellar BioSentry prenatal screening engine.",
};

const vectors = [
  ["IVF treatment", "Correction factors for in-vitro fertilisation pregnancies, dated from the transfer."],
  ["Smoking status", "Maternal smoking shifts PAPP-A and free β-hCG; the medians are adjusted."],
  ["Maternal weight", "Marker concentration is corrected for maternal weight before MoM is computed."],
  ["Ethnicity", "Population-specific median adjustments, including South Asian profiles."],
  ["Gestational age", "The axis every marker is normalised on; dated by LMP or ultrasound (CRL or BPD)."],
  ["Diabetes", "Type 1 and type 2 diabetes carry their own marker corrections."],
];

const body = "px-5 py-8 sm:px-10 sm:py-12";

export default function ClinicalPage() {
  return (
    <div className={`${CONTAINER} space-y-8 pb-10 pt-4 md:space-y-10`}>
      <BackLink href="/products/biosentry">Stellar BioSentry</BackLink>

      <Window title="Clinical-logic.txt" meta="BioSentry" className="window-in !mt-2" bodyClassName="px-6 py-10 sm:px-12 sm:py-14">
        <p className="label-caps text-violet-deep">Prenatal screening · method shown</p>
        <h1 className="mt-5 max-w-[16ch] text-[clamp(2.25rem,5vw,3.5rem)]">The science of probability.</h1>
        <p className="mt-6 max-w-[60ch] text-[1.0625rem] text-dim">
          The pathologies, markers and corrections behind the BioSentry engine, with the method shown. BioSentry is decision support for qualified professionals; the reporting clinician signs the result.
        </p>
      </Window>

      <Window title="Target pathologies" bodyClassName={body}>
        <SectionHead title="Target pathologies" lead="What the engine screens for, and which markers each pathology reads." />
        <div className="mt-10"><PathologyGrid /></div>
      </Window>

      <Window title="Multiples of the median" bodyClassName={body}>
        <SectionHead title="The mathematics of deviation" lead="Multiples of the median: how a raw marker value becomes a comparable number." />
        <div className="mt-10"><MoMExplainer /></div>
      </Window>

      <Window title="Input vectors" meta={`${vectors.length} items`} bodyClassName={body}>
        <SectionHead title="Input vectors" lead="Covariates that move the medians before any risk is computed." />
        <dl className="mt-10 grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
          {vectors.map(([h, t]) => (
            <div key={h} className="border-t border-line py-6">
              <dt className="text-[1.125rem] font-medium tracking-[-0.01em]">{h}</dt>
              <dd className="mt-2 text-dim">{t}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <ButtonLink href="/products/biosentry">View Stellar BioSentry</ButtonLink>
          <ArrowLink href="/disclaimer">Read the clinical disclaimer</ArrowLink>
        </div>
      </Window>
    </div>
  );
}
