/* Real screens captured from the running systems. Names, sample IDs,
   client codes and money figures are blurred before a file lands in
   public/shots; nothing here is a mock-up. The Affinity screen is from
   its demonstration deployment, whose laboratory and patients are invented. */
export interface Shot {
  src: string;
  width: number;
  height: number;
  title: string; // window title
  note?: string; // shown in the window bar instead of the default
  alt: string;
}

export const SHOTS: Record<string, Shot[]> = {
  synapse: [
    { src: "/shots/synapse-dashboard.jpg", width: 1370, height: 845, title: "Dashboard", alt: "Stellar Synapse dashboard: seven instruments, six online, result throughput for the last twelve hours and the live decode, map and write pipeline." },
  ],
  infinity: [
    { src: "/shots/infinity-dashboard.jpg", width: 1568, height: 726, title: "Dashboard", alt: "Stellar Infinity dashboard: sales, billing, collections and registrations for the day, a seven-day billing chart and top tests by volume. Figures are blurred." },
    { src: "/shots/infinity-worksheet.jpg", width: 1568, height: 726, title: "Worksheet", alt: "Stellar Infinity worksheet: the list of samples awaiting results, with patient and client details blurred." },
    { src: "/shots/infinity-accessioning.jpg", width: 1568, height: 726, title: "Accessioning", alt: "Stellar Infinity accessioning desk: samples received and registered, with patient and client details blurred." },
  ],
  affinity: [
    { src: "/shots/affinity-reporting.jpg", width: 1568, height: 916, title: "Reporting", note: "Demo data", alt: "Affinity reporting screen: search filters above a list of authorised reports for a demonstration laboratory, each with a view button or an on-hold marker." },
  ],
  polaris: [
    { src: "/shots/polaris-panel.jpg", width: 1264, height: 833, title: "Vitamin panel", alt: "Stellar Polaris console in read-only mode: the ordered test list, worksheet filters, the background scheduler and the results log." },
  ],
  biosentry: [
    { src: "/shots/biosentry-risk-analysis.jpg", width: 1596, height: 926, title: "Risk analysis", alt: "Stellar BioSentry risk analysis: marker MoM values plotted against the median with the computed risk for each condition." },
  ],
  sense: [
    { src: "/shots/sense-overview.jpg", width: 1568, height: 726, title: "Overview", alt: "Stellar Sense overview: recent allergy screening records and their report status, with patient details blurred." },
  ],
  matter: [
    { src: "/shots/matter-inventory.jpg", width: 1568, height: 726, title: "Inventory tracker", alt: "Stellar Matter inventory tracker: material balances per store derived from the ledger." },
  ],
};

export const shotsFor = (slug: string): Shot[] => SHOTS[slug] ?? [];
export const coverFor = (slug: string): Shot | undefined => SHOTS[slug]?.[0];
