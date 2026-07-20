"use client";

import Image from "next/image";

const ICON_PROPS = {
  width: 19,
  height: 19,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

type Vertical = {
  label: string;
  copy: string;
  tag: string;
  icon: React.ReactNode;
};

const VERTICALS: Vertical[] = [
  {
    label: "Civil Aviation",
    copy: "Fixed-wing, rotorcraft and business jets, sourced for the operators who fly them daily.",
    tag: "FAA 121 / 129 / 135",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M22 2 11 13" />
        <path d="M22 2 15 22 11 13 2 9 22 2Z" />
      </svg>
    ),
  },
  {
    label: "Military & Defense",
    copy: "Airframe and vehicle parts moving under full FAR/DFARS flow-down compliance.",
    tag: "U.S. DoD & Primes",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5 L13 10.3 L16 10.6 L13.7 12.5 L14.4 15.4 L12 13.8 L9.6 15.4 L10.3 12.5 L8 10.6 L11 10.3 Z" />
      </svg>
    ),
  },
  {
    label: "Marine",
    copy: "Shipboard components sourced to spec for vessels that don't get a second try at sea.",
    tag: "Submarine-Rated",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7 V21" />
        <path d="M5 12 H19" />
        <path d="M5 12c0 4.2 3 7.4 7 9c4-1.6 7-4.8 7-9" />
      </svg>
    ),
  },
  {
    label: "Ground & Industrial",
    copy: "Automation and manufacturing parts keeping Fortune 100 production lines running.",
    tag: "Fortune 100",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </svg>
    ),
  },
  {
    label: "Microelectronics & IT",
    copy: "Board-level components and IT hardware for OEMs and certified repair stations.",
    tag: "OEM & MRO",
    icon: (
      <svg {...ICON_PROPS}>
        <rect x="7" y="7" width="10" height="10" rx="1.5" />
        <path d="M9 3v3M12 3v3M15 3v3M9 18v3M12 18v3M15 18v3M3 9h3M3 12h3M3 15h3M18 9h3M18 12h3M18 15h3" />
      </svg>
    ),
  },
  {
    label: "Space & Satellite",
    copy: "Space-grade components sourced through the same traceable chain as everything else.",
    tag: "Space-Grade",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="2" />
        <path d="M12 9.8a5 5 0 0 0-5 5" />
        <path d="M12 7a8 8 0 0 0-8 8" />
        <path d="M15.5 15.5 20.5 20.5" />
      </svg>
    ),
  },
];

const CREDENTIALS = [
  "Fortune 100 Companies",
  "U.S. Department of Defense",
  "FAA 121, 129 & 135 Operators",
  "OEMs & Repair Stations",
];

function handleCardTilt(e: React.MouseEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  const rx = (0.5 - py) * 16;
  const ry = (px - 0.5) * 16;
  el.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale(1.035)`;
  el.style.setProperty("--mx", `${px * 100}%`);
  el.style.setProperty("--my", `${py * 100}%`);
}

function resetCardTilt(e: React.MouseEvent<HTMLDivElement>) {
  e.currentTarget.style.transform = "";
}

export default function WhoWeServe() {
  return (
    <section id="who-we-serve" className="relative overflow-hidden bg-navy-950 py-16 md:py-20 lg:py-24">
      {/* ---------- background: blurred facility photo, darkened ----------
           Overlay stays at a high, FLAT opacity (no light "gap" in the
           middle) so every text/chip on top keeps reliable contrast
           regardless of how bright the underlying photo is. */}
      <div className="absolute inset-0">
        <Image
          src="/photos/facility-stylized.jpg"
          alt=""
          fill
          sizes="100vw"
          className="scale-105 object-cover object-center opacity-50 blur-xl"
        />
        <div className="absolute inset-0 bg-navy-950/90" />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/3 rounded-full bg-blue/15 opacity-70 blur-3xl" />

      <div className="relative mx-auto max-w-[1160px] px-6">
        {/* ---------- header ---------- */}
        <div className="rise flex flex-col items-center text-center">
          <span className="eyebrow-dark">Who We Serve</span>
          <h2 className="font-display mt-5 max-w-xl text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.05] tracking-tight text-white">
            One Source.
            <br />
            <span className="kw">Every Altitude.</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted-dk">
            Whether it&apos;s rated for the ocean floor or low-earth orbit, the part already has a
            home in our network, six verticals, one accountable point of contact, and the same
            certified paperwork every time.
          </p>
        </div>

        {/* ---------- desktop: depth-to-orbit rail + unified card grid ---------- */}
        <div className="relative mt-14 hidden lg:block">
          {/* ambient radar sweep, ties subsea sonar + orbital radar together */}
          <div
            className="pointer-events-none absolute left-1/2 top-8 -z-10 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 opacity-70 mix-blend-screen"
            aria-hidden
          >
            <div
              className="who-radar h-full w-full"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(96,165,250,0.5) 338deg, rgba(37,99,235,0.7) 352deg, transparent 360deg)",
              }}
            />
          </div>

          <div className="mb-3 flex items-center justify-between">
            <span className="float-slow-delay inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-950/80 px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white backdrop-blur-md">
              ▾ Subsea &middot; &minus;300m
            </span>
            <span className="float-slow inline-flex items-center gap-1.5 rounded-full bg-blue px-3 py-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider text-white shadow-[0_10px_30px_-10px_rgba(37,99,235,0.9)]">
              Orbit &middot; 550km ▴
            </span>
          </div>

          <div className="relative h-7">
            <div className="pointer-events-none absolute inset-x-3 top-1/2 h-px -translate-y-1/2 overflow-hidden">
              <div className="grow-bar h-full w-full origin-left bg-gradient-to-r from-white/15 via-blue to-blue" />
              <span className="rail-pulse" />
            </div>
            <div className="relative grid h-full grid-cols-6">
              {VERTICALS.map((v, i) => (
                <div key={v.label} className="flex items-center justify-center">
                  <span
                    className="rail-dot relative flex h-2.5 w-2.5 items-center justify-center rounded-full border-2 border-blue bg-white"
                    style={{ "--rs": `${i * 5}%` } as React.CSSProperties}
                  >
                    <span
                      className="rail-dot-chase pointer-events-none absolute inset-0 rounded-full bg-blue"
                      style={{ animationDelay: `${((i + 0.5) / VERTICALS.length) * 3.2}s` }}
                    />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-6 gap-3">
            {VERTICALS.map((v, i) => (
              <div
                key={v.label}
                onMouseMove={handleCardTilt}
                onMouseLeave={resetCardTilt}
                className="stat-pop group flex flex-col items-center rounded-2xl border border-white/10 bg-navy-950/70 px-3 py-5 text-center shadow-lg shadow-black/30 backdrop-blur-md will-change-transform hover:border-blue/40 hover:bg-navy-900/80 hover:shadow-[0_24px_50px_-20px_rgba(37,99,235,0.55)]"
                style={
                  {
                    "--rs": `${i * 4}%`,
                    transition: "transform 150ms ease-out, border-color 300ms, background-color 300ms, box-shadow 300ms ease-out",
                  } as React.CSSProperties
                }
              >
                {/* cursor-tracking spotlight */}
                <span
                  className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(180px circle at var(--mx, 50%) var(--my, 50%), rgba(37,99,235,0.22), transparent 70%)",
                  }}
                />
                <span className="relative flex h-11 w-11 items-center justify-center">
                  <span className="pointer-events-none absolute inset-0 rounded-xl bg-blue/0 blur-lg transition-all duration-500 group-hover:bg-blue/50" />
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-blue text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-blue">
                    {v.icon}
                  </span>
                </span>
                <p className="font-display relative mt-3 text-[14px] font-medium leading-tight text-white">
                  {v.label}
                </p>
                <p className="relative mt-1.5 text-[12px] leading-snug text-muted-dk">{v.copy}</p>
                <span className="relative mt-3 inline-block rounded-full bg-blue-050 px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-wide text-blue transition-transform duration-300 group-hover:scale-105">
                  {v.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ---------- mobile / tablet: vertical ledger ---------- */}
        <div className="mt-12 flex flex-col divide-y divide-white/10 border-y border-white/10 lg:hidden">
          {VERTICALS.map((v, i) => (
            <div
              key={v.label}
              className="rise flex items-start gap-4 py-5"
              style={{ "--rs": `${i * 3}%` } as React.CSSProperties}
            >
              <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-blue text-white">
                {v.icon}
              </span>
              <div>
                <p className="font-display text-[15px] font-medium text-white">{v.label}</p>
                <p className="mt-1 text-[13.5px] leading-relaxed text-muted-dk">{v.copy}</p>
                <span className="mt-2 inline-block rounded-full bg-blue-050 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-blue">
                  {v.tag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* ---------- credential strip: exact customer tiers, real & specific ---------- */}
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-4 lg:mt-10">
          {CREDENTIALS.map((c) => (
            <div
              key={c}
              className="stat-pop flex items-center justify-center bg-navy-900/80 px-4 py-6 text-center backdrop-blur-sm transition-colors duration-300 hover:bg-navy-800"
            >
              <p className="font-display text-[13.5px] font-medium leading-snug text-white sm:text-[14.5px]">
                {c}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
