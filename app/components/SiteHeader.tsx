const NAV = ["Catalogue", "Manufacturers", "Tools", "About", "Contact"];

function DiamondLogo() {
  return (
    <a href="#" className="flex shrink-0 items-center gap-2.5" aria-label="ASAP Aerospace & Defense home">
      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M12 3 L20.5 20 L12 15.5 L3.5 20 Z" fill="#2563eb" />
          <path d="M12 3 L20.5 20 L12 15.5 Z" fill="#3b82f6" />
        </svg>
      </span>
      <span className="leading-none">
        <span className="block font-display text-[19px] font-bold tracking-tight text-ink">ASAP</span>
        <span className="mt-0.5 block font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-muted">
          Aerospace &amp; Defense
        </span>
      </span>
    </a>
  );
}

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50">
      {/* Utility bar */}
      <div className="bg-navy-950 text-white">
        <div className="mx-auto flex h-9 max-w-[1240px] items-center justify-between gap-4 px-6 text-[12px]">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wide text-white">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
              AOG Desk · 24/7 Line
            </span>
            <span className="hidden font-mono text-[11px] tracking-wide text-white/55 md:inline">
              AS9120B:2015&nbsp;&nbsp;·&nbsp;&nbsp;ISO 9001:2015&nbsp;&nbsp;·&nbsp;&nbsp;FAA AC 00-56B
            </span>
          </div>
          <a href="tel:+17147054780" className="font-mono text-[11px] tracking-wide text-white/80 transition-colors hover:text-white">
            +1 (714) 705-4780
          </a>
        </div>
      </div>

      {/* Main nav */}
      <div className="border-b border-line bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-6 px-6">
          <DiamondLogo />

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV.map((item) => {
              const active = item === "About";
              return (
                <a
                  key={item}
                  href="#"
                  className={`rounded-md px-3 py-2 text-[14px] font-medium transition-colors ${
                    active ? "bg-blue-050 text-blue" : "text-ink/75 hover:text-blue"
                  }`}
                >
                  {item}
                </a>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-3">
            {/* Catalogue search */}
            <label className="hidden items-center gap-2 rounded-lg border border-line bg-bg-soft px-3 py-2 text-muted transition-colors focus-within:border-blue md:flex">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                placeholder="Search catalogue…"
                className="w-40 bg-transparent text-[13px] text-ink outline-none placeholder:text-muted xl:w-52"
              />
            </label>

            {/* RFQ cart */}
            <a href="#" className="hidden items-center gap-2 whitespace-nowrap text-[13px] font-medium text-ink/75 transition-colors hover:text-blue sm:flex">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M3 4h2l2.4 12.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L21 8H6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="20" r="1.4" fill="currentColor" />
                <circle cx="18" cy="20" r="1.4" fill="currentColor" />
              </svg>
              RFQ Cart
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-line px-1 font-mono text-[11px] text-ink">0</span>
            </a>

            <a
              href="#"
              className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue px-4 py-2.5 text-[13.5px] font-semibold text-white shadow-sm transition-all hover:bg-blue-600"
            >
              Request a Quote
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
