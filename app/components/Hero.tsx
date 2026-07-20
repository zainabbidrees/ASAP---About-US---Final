import Image from "next/image";

const AVATARS = [
  { src: "/photos/staff-desk.webp", label: "ASAP sourcing team" },
  { src: "/photos/team-packing.webp", label: "ASAP fulfillment team" },
  { src: "/photos/box-sealing.webp", label: "ASAP shipping team" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="hero-orb pointer-events-none absolute -right-40 -top-52 h-[540px] w-[540px] rounded-full bg-blue-050 blur-3xl" style={{ "--d": 150 } as React.CSSProperties} />
      <div className="hero-orb pointer-events-none absolute -left-40 top-[420px] h-[460px] w-[460px] rounded-full bg-blue-050/70 blur-3xl" style={{ "--d": 150 } as React.CSSProperties} />

      <div className="relative mx-auto max-w-[1240px] px-6 pb-16 pt-12 lg:pt-16">
        {/* ---------- Top row: headline (left) + proof card (right) ---------- */}
        <div className="grid grid-cols-1 items-center gap-5 md:grid-cols-[1.6fr_1fr]">
          <div>
            <span className="eyebrow hero-text" style={{ "--d": 250, "--y": "14px" } as React.CSSProperties}>About ASAP Aerospace &amp; Defense</span>
            <h1 className="font-display hero-text mt-5 text-[clamp(2.3rem,4.3vw,3.55rem)] font-medium leading-[1.08] tracking-tight text-ink" style={{ "--d": 340, "--y": "20px" } as React.CSSProperties}>
              Trusted On The Flight Line
              <br />
              For Over 17 Years.
            </h1>
            <p className="hero-text mt-5 max-w-lg text-[16.5px] leading-relaxed text-muted" style={{ "--d": 440, "--y": "16px" } as React.CSSProperties}>
              Independent since 2009. Certified and traceable on every order.
            </p>
          </div>

          {/* Proof card */}
          <div
            className="hero-text relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-white to-slate p-5 shadow-[0_24px_60px_-34px_rgba(12,18,32,0.5)]"
            style={{ "--d": 520, "--y": "16px" } as React.CSSProperties}
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {AVATARS.map((a) => (
                  <span key={a.label} className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm">
                    <Image src={a.src} alt={a.label} fill sizes="48px" className="object-cover" style={{ objectPosition: "center 30%" }} />
                  </span>
                ))}
              </div>
              <div>
                <p className="font-display text-[2rem] font-semibold leading-none text-ink">
                  60,000<span className="text-blue">+</span>
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-muted">Organizations served</p>
              </div>
            </div>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              Trusted by everyone from major air carriers to the U.S. Department of Defense.
            </p>
            <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-ink">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                24/7 AOG desk
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wide text-blue">CAGE 6RE77</span>
            </div>
          </div>
        </div>

        {/* ---------- Collage row ---------- */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-[1.6fr_1fr]">
          {/* Left large image + overlays */}
          <div
            className="hero-visual group relative h-[340px] overflow-hidden rounded-3xl md:h-[460px]"
            style={{ "--d": 150 } as React.CSSProperties}
          >
            <Image
              src="/photos/staff-desk.webp"
              alt="ASAP sourcing specialists reviewing an order"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 740px"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.05]"
            />

            {/* Floating stat card (top-right) */}
            <div
              className="hero-in-pop absolute right-4 top-4 rounded-2xl bg-blue px-4 py-3 text-white shadow-[0_16px_40px_-16px_rgba(37,99,235,0.9)]"
              style={{ "--d": 610 } as React.CSSProperties}
            >
              <p className="font-display text-2xl font-semibold leading-none">5,100+</p>
              <p className="mt-1 font-mono text-[10.5px] uppercase tracking-wide text-white/85">Manufacturers</p>
            </div>

          </div>

          {/* Right image + badge + Our Story */}
          <div
            className="hero-visual group relative h-[340px] overflow-hidden rounded-3xl md:h-[460px]"
            style={{ "--d": 150 } as React.CSSProperties}
          >
            <Image
              src="/photos/team-packing.webp"
              alt="ASAP fulfillment team preparing a traceable shipment"
              fill
              sizes="(max-width: 768px) 100vw, 460px"
              className="object-cover transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />

            {/* Certified badge (top-left) */}
            <div
              className="hero-in-pop absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 shadow-lg backdrop-blur"
              style={{ "--d": 690 } as React.CSSProperties}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-blue"><path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              <span className="text-[12px] font-semibold text-ink">AS9120B Certified</span>
            </div>

            <div className="hero-text absolute bottom-4 left-4" style={{ "--d": 770, "--y": "10px" } as React.CSSProperties}>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">The people who own the clock</p>
              <p className="font-display mt-0.5 text-lg font-medium text-white">Traceable on every order</p>
            </div>
            <a
              href="#our-story"
              className="hero-cta absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-ink shadow-lg transition-colors duration-200 hover:bg-blue hover:text-white"
              style={{ "--d": 860 } as React.CSSProperties}
            >
              Our Story
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
