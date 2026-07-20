"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const ICON_PROPS = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-blue" aria-hidden>
    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type Card = {
  title: string;
  copy: string;
  icon: React.ReactNode;
  photo: string;
  alt: string;
};

const CARDS: Card[] = [
  {
    title: "24/7 Customer Service",
    copy: "A live RFQ desk around the clock. 15-minute response SLA, AOG or not.",
    photo: "/parts/wwd-customer-service.jpg",
    alt: "ASAP technician torquing a fastener on a stripped-down engine",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5 V12 L15.2 14.2" />
      </svg>
    ),
  },
  {
    title: "Quality & Traceability",
    copy: "AS9120, ISO 9001 and FAA-accredited, with lot certification on every line.",
    photo: "/parts/wwd-quality.jpg",
    alt: "Precision-machined flange fittings under inspection",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3 L19 5.5 V11 C19 15.8 16 19 12 20.5 C8 19 5 15.8 5 11 V5.5 Z" />
        <path d="M8.5 11.7 L10.8 14 L15.5 9" />
      </svg>
    ),
  },
  {
    title: "AOG & Critical Logistics",
    copy: "Aircraft-on-ground requests jump the queue: same-day expedite and hand-carry.",
    photo: "/parts/wwd-aog.jpg",
    alt: "Aircraft main landing gear on the tarmac",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5 Z" />
        <path d="M4 7.5 L12 12 L20 7.5" />
        <path d="M12 12 V21" />
      </svg>
    ),
  },
  {
    title: "BOM & Kitting",
    copy: "Upload a full BOM, get it quoted line-by-line and kitted into one shipment.",
    photo: "/parts/wwd-kitting.jpg",
    alt: "Precision gear and rotor components staged for a kitted order",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="3.5" y="4" width="7" height="7" rx="1.2" />
        <rect x="13.5" y="4" width="7" height="7" rx="1.2" />
        <rect x="3.5" y="13" width="7" height="7" rx="1.2" />
        <rect x="13.5" y="13" width="7" height="7" rx="1.2" />
      </svg>
    ),
  },
  {
    title: "Defense & NSN Supply",
    copy: "NSN, CAGE and NIIN procurement with full FAR/DFARS flow-down compliance.",
    photo: "/parts/wwd-defense.jpg",
    alt: "Row of U.S. military aircraft on the flight line",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5 L13 10.3 L16 10.6 L13.7 12.5 L14.4 15.4 L12 13.8 L9.6 15.4 L10.3 12.5 L8 10.6 L11 10.3 Z" />
      </svg>
    ),
  },
];

function SmallCard({ c, d }: { c: Card; d: number }) {
  return (
    <div
      className="wwd-card group relative overflow-hidden rounded-3xl border border-line bg-white p-6 transition-colors duration-500"
      style={{ "--d": `${d}ms` } as React.CSSProperties}
    >
      {/* full-bleed photo, hidden until hover, then expands to cover the whole card */}
      <Image
        src={c.photo}
        alt={c.alt}
        fill
        sizes="(max-width: 768px) 100vw, 400px"
        className="scale-110 object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-100 group-hover:opacity-100"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950/35 via-navy-950/75 to-navy-950/95 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="flex items-start justify-between">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-white transition-all duration-500 group-hover:scale-110 group-hover:bg-blue">
            {c.icon}
          </span>
          <span className="relative h-12 w-12 overflow-hidden rounded-xl border border-line opacity-100 transition-opacity duration-300 group-hover:opacity-0">
            <Image src={c.photo} alt={c.alt} fill sizes="48px" className="object-cover" />
          </span>
        </div>
        <h3 className="font-display mt-4 text-lg font-medium leading-tight text-ink transition-colors duration-500 group-hover:text-white">
          {c.title}
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-white/80">
          {c.copy}
        </p>
      </div>
    </div>
  );
}

export default function WhatWeDo() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="what-we-do" className="relative overflow-hidden bg-bg-soft py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -right-40 top-10 h-[460px] w-[460px] rounded-full bg-blue-050 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[380px] w-[380px] rounded-full bg-blue-050/70 blur-3xl" />

      <div className="relative mx-auto max-w-[1240px] px-6">
        {/* ---------- header: heading (left) + short intro (right) ---------- */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-[1fr_0.85fr]">
          <div>
            <span className="eyebrow">What We Do</span>
            <h2 className="font-display mt-5 text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.1] tracking-tight text-ink">
              Six Disciplines, One Standard
              <br />
              <span className="kw">Of Ownership.</span>
            </h2>
          </div>
          <p className="max-w-lg text-[15.5px] leading-relaxed text-muted">
            The catalogue is only the surface. What sets ASAP apart is how every request is handled
            after it lands, with the same accountability on one connector or a full program.
          </p>
        </div>

        <div ref={ref} className={inView ? "wwd-in" : ""}>
          {/* ---------- row 1: feature photo card + two proof cards ---------- */}
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr_1fr] lg:items-stretch">
            {/* big feature card */}
            <div className="wwd-card group relative min-h-[380px] overflow-hidden rounded-3xl" style={{ "--d": "0ms" } as React.CSSProperties}>
              <Image
                src="/parts/wwd-purchasing.jpg"
                alt="Aircraft engine open for service in an ASAP-supplied hangar"
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-navy-950/35 via-navy-950/75 to-navy-950/95" />

              <div className="relative flex h-full flex-col justify-between p-7">
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue text-white shadow-[0_16px_40px_-16px_rgba(37,99,235,0.9)]">
                    <svg {...ICON_PROPS} width={22} height={22}>
                      <path d="M3 12h3.5l2.2-7 4.6 14 2.2-7H21" />
                    </svg>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur">
                    <CheckIcon />
                    <span className="text-[12px] font-semibold text-ink">Priced &amp; Lead-Timed</span>
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-medium leading-tight text-white">
                    Solutions-Driven Purchasing
                  </h3>
                  <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-white/80">
                    Every RFQ gets a named account manager and a real, priced, lead-timed quote.
                  </p>
                  <ul className="mt-4 flex flex-col gap-2">
                    {[
                      "Named account manager per RFQ",
                      "Priced & lead-timed responses",
                      "Hard-to-find, obsolete & long-lead sourcing",
                    ].map((line) => (
                      <li key={line} className="flex items-center gap-2 text-[13.5px] text-white/85">
                        <CheckIcon />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {CARDS.slice(0, 2).map((c, i) => (
              <SmallCard key={c.title} c={c} d={90 + i * 90} />
            ))}
          </div>

          {/* ---------- row 2: three equal cards ---------- */}
          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CARDS.slice(2).map((c, i) => (
              <SmallCard key={c.title} c={c} d={270 + i * 90} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
