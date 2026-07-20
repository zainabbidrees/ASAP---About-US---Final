type LinkColumn = {
  heading: string;
  links: string[];
};

const COLUMNS: LinkColumn[] = [
  {
    heading: "Company",
    links: ["About ASAP", "Capabilities", "Quality Assurance", "Traceability Standards", "Blog & Insights", "Sitemap"],
  },
  {
    heading: "Catalog",
    links: ["Browse Catalogue", "Manufacturers", "NSN Parts", "CAGE Codes", "NIIN Index", "Federal Supply Classes"],
  },
  {
    heading: "RFQ & Service",
    links: ["Submit RFQ", "RFQ Cart", "Upload BOM", "AOG Support", "Account Managers", "Lead Time Tracker"],
  },
  {
    heading: "Legal",
    links: ["Customer Terms", "Supplier Terms", "FAR & DFARS Flow Downs", "Privacy Policy", "Cookie Policy", "Legal Notice"],
  },
];

const STATS: [string, string][] = [
  ["2B", "part numbers"],
  ["5,100+", "manufacturers"],
  ["100M", "parts sold"],
  ["60K", "customers"],
];

const PAYMENTS = ["VISA", "DISC", "AMEX"];

export default function SiteFooter() {
  return (
    <footer className="mt-auto bg-navy-950 text-white">
      <div className="mx-auto max-w-[1240px] px-6 py-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-[1.7fr_1fr_1fr_1fr_1fr] lg:gap-x-10">
          {/* ---------- brand block ---------- */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-1 lg:max-w-[280px]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M12 3 L20.5 20 L12 15.5 L3.5 20 Z" fill="#ffffff" />
                  <path d="M12 3 L20.5 20 L12 15.5 Z" fill="#dbe6ff" />
                </svg>
              </span>
              <span className="leading-none">
                <span className="block font-display text-[16px] font-bold tracking-tight text-white">ASAP</span>
                <span className="mt-0.5 block font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-muted-dk">
                  Aerospace &amp; Defense
                </span>
              </span>
            </div>

            <p className="mt-5 max-w-xs text-[13.5px] leading-relaxed text-muted-dk">
              An independent aerospace and defense parts distributor. Proudly supporting the USA and
              her allies with a 15-minute quote SLA, 24/7.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-y-2 gap-x-6 font-mono text-[12px] text-muted-dk">
              {STATS.map(([value, label]) => (
                <p key={label}>
                  <span className="font-semibold text-white">{value}</span> {label}
                </p>
              ))}
            </div>
          </div>

          {/* ---------- link columns ---------- */}
          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-dk">
                {col.heading}
              </p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-[13.5px] text-white/70 transition-colors hover:text-blue-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ---------- divider + contact / payment row ---------- */}
        <div className="mt-12 border-t border-line-dk pt-6">
          <div className="flex flex-wrap items-start justify-between gap-x-10 gap-y-6">
            <div className="flex flex-wrap gap-x-10 gap-y-6">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-dk">HQ</p>
                <p className="mt-1.5 text-[13.5px] text-white/80">1341 South Sunkist Street, Anaheim CA 92806</p>
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-dk">RFQ Phone</p>
                <a href="tel:+17147054780" className="mt-1.5 block text-[13.5px] text-white/80 transition-colors hover:text-blue-300">
                  +1 (714) 705-4780
                </a>
              </div>
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-dk">Procurement</p>
                <a href="mailto:sales@asap-aerospace.com" className="mt-1.5 block text-[13.5px] text-white/80 transition-colors hover:text-blue-300">
                  sales@asap-aerospace.com
                </a>
              </div>
            </div>

            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-dk">Payment</p>
              <div className="mt-2 flex gap-1.5">
                {PAYMENTS.map((p) => (
                  <span
                    key={p}
                    className="rounded border border-white/15 px-2 py-1 font-mono text-[10px] font-medium uppercase tracking-wide text-white/60"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ---------- bottom bar ---------- */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line-dk pt-6 text-[12.5px] text-white/45">
          <p>© {new Date().getFullYear()} ASAP Aerospace &amp; Defense · CAGE 0HVD9 · An independent distributor</p>
          <a href="#" className="inline-flex items-center gap-1.5 text-white/60 transition-colors hover:text-blue-300">
            Submit feedback
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
