import { Status } from "@/components/ui/primitives";

interface Pathology {
  id: string;
  name: string;
  markers: string[];
  description: string;
  state: "committed" | "deferred";
}

const pathologies: Pathology[] = [
  { id: "t21", name: "Trisomy 21 (Down syndrome)", markers: ["Free β-hCG", "PAPP-A", "AFP", "uE3", "Inhibin-A"], description: "Chromosomal anomaly caused by an extra copy of chromosome 21. Screened in both trimesters.", state: "committed" },
  { id: "t18-13", name: "Trisomy 18 / 13", markers: ["Low uE3", "Low hCG", "PAPP-A"], description: "Edwards syndrome (T18) and Patau syndrome (T13) through integrated marker analysis.", state: "committed" },
  { id: "osb", name: "Neural tube defects (OSB)", markers: ["AFP"], description: "Open spina bifida and anencephaly from second-trimester AFP.", state: "committed" },
  { id: "preeclampsia", name: "Pre-eclampsia", markers: ["PlGF", "PAPP-A"], description: "Early-onset hypertensive disorder risk assessment.", state: "deferred" },
];

export function PathologyGrid() {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {pathologies.map((p) => (
        <li key={p.id} className="border-t border-line py-7">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[1.375rem] leading-snug tracking-[-0.01em]">{p.name}</h3>
            <Status planned={p.state === "deferred"} />
          </div>
          <p className="mt-2 max-w-[52ch] text-dim">{p.description}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.markers.map((m) => (
              <li key={m} className="rounded-[0.375rem] border border-line bg-surface px-2.5 py-1 text-[0.9rem] font-medium">{m}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
