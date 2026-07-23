import Image from "next/image";

type Cert = { file: string; name: string };

/* Certifications & accreditations only, memberships/recognition live in their own section. */
const CERTIFICATIONS: Cert[] = [
  { file: "as9120b-iso9001", name: "AS9120B · ISO 9001:2015" },
  { file: "faa-ac0056b", name: "FAA AC 00-56B" },
  { file: "itar", name: "ITAR Registered" },
  { file: "as6081", name: "AS6081 Counterfeit Avoidance" },
  { file: "nist-800-171", name: "NIST 800-171" },
  { file: "esd-s2020", name: "ANSI/ESD S20.20" },
  { file: "asa-member", name: "ASA Member" },
  { file: "nbaa-member", name: "Member of NBAA" },
  { file: "dla-cage-6re77", name: "DLA Cage Code 6RE77" },
  { file: "duns-registered", name: "D-U-N-S Registered" },
  { file: "visual-compliance", name: "Visual Compliance" },
  { file: "inc-500", name: "Inc. 500 Fastest-Growing" },
  { file: "top-distributors-2026", name: "Top Distributor 2026" },
  { file: "top-distributors-2025", name: "Top Distributor 2025" },
  { file: "top-distributors-2020", name: "Top Distributor 2020" },
  { file: "top-distributors-2018", name: "Top Distributor 2018" },
];

function CertCard({ cert }: { cert: Cert }) {
  return (
    <div
      tabIndex={0}
      className="group mx-2.5 flex h-[196px] w-[168px] shrink-0 flex-col items-center rounded-2xl border border-line bg-white p-5 outline-none transition-all duration-300 hover:-translate-y-2 hover:border-blue/40 hover:shadow-[0_24px_50px_-22px_rgba(37,99,235,0.55)] focus-visible:-translate-y-2 focus-visible:border-blue/40"
    >
      <div className="flex h-[84px] w-full items-center justify-center">
        <Image
          src={`/certs/${cert.file}.png`}
          alt={cert.name}
          width={140}
          height={140}
          loading="eager"
          className="max-h-[78px] w-auto object-contain transition-transform duration-300 will-change-transform group-hover:scale-[1.15] group-focus-visible:scale-[1.15]"
        />
      </div>
      <p className="mt-4 text-center text-[12.5px] font-medium leading-tight text-muted transition-all duration-300 group-hover:font-bold group-hover:text-ink group-focus-visible:font-bold group-focus-visible:text-ink">
        {cert.name}
      </p>
    </div>
  );
}

function MarqueeRow({ items, className }: { items: Cert[]; className: string }) {
  return (
    <div className="marquee-mask relative overflow-hidden py-2">
      <div className={`marquee-track flex ${className}`}>
        {[...items, ...items].map((c, i) => (
          <CertCard key={`${c.file}-${i}`} cert={c} />
        ))}
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative overflow-hidden border-t border-line bg-white py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 top-10 h-[420px] w-[420px] rounded-full bg-blue-050/60 blur-3xl" />

      <div className="relative mx-auto max-w-[1160px] px-6">
        {/* header */}
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Certifications &amp; Accreditations</span>
          <h2 className="font-display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-tight text-ink">
            Audited, Accredited, and <span className="kw">Independent.</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted">
            Registered to the exact standards flight-line and defense buyers require. Every certificate
            on this page is current and verifiable.
          </p>
        </div>

        {/* certifications carousel: self-scrolling, pauses on hover, each mark bolds on its own hover */}
        <div className="relative mt-12">
          <MarqueeRow items={CERTIFICATIONS} className="animate-marquee-slow" />
        </div>
      </div>
    </section>
  );
}
