const CheckIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="text-blue-300" aria-hidden>
    <path d="M20 6 9 17l-5-5" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function PartnerWithAsap() {
  return (
    <section id="partner" className="relative overflow-hidden bg-navy-900 py-12 md:py-14 lg:py-16">
      {/* blueprint grid texture, echoes By The Numbers for a bookended close */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* ambient glow, brighter than earlier dark sections, the finale gets the most energy */}
      <div className="glow-slow pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/25 blur-[100px]" />

      <div className="rise relative mx-auto flex max-w-[720px] flex-col items-center px-6 text-center">
        <span className="eyebrow-dark">Partner With ASAP</span>
        <h2 className="font-display mt-5 text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[1.06] tracking-tight text-white">
          Let&rsquo;s Get Your
          <br />
          Parts <span className="text-blue">Moving.</span>
        </h2>
        <p className="mt-4 max-w-md text-[16px] leading-relaxed text-muted-dk">
          You get more than parts, a team that answers, delivers on time, and stands behind every
          certificate it ships.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-white px-6 py-3.5 text-[14.5px] font-semibold text-ink shadow-[0_20px_45px_-18px_rgba(37,99,235,0.55)] transition-all hover:-translate-y-0.5 hover:bg-blue-050"
          >
            Request a Quote
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white/[0.03] px-6 py-3.5 text-[14.5px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10"
          >
            Contact Us
          </a>
        </div>

        <p className="mt-5 inline-flex items-center gap-2 text-[13px] text-muted-dk">
          <CheckIcon />
          No pressure, no placeholder pricing, a real quote, on your timeline.
        </p>
      </div>
    </section>
  );
}
