"use client";

import { useEffect, useRef } from "react";

type Value = {
  num: string;
  title: string;
  copy: string;
  icon: React.ReactNode;
};

const ICON_PROPS = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const VALUES: Value[] = [
  {
    num: "01",
    title: "Integrity",
    copy: "We'd rather lose a sale than fudge a certificate. Every part we ship is backed by honest paperwork and traceable to its source.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3 L19 5.5 V11 C19 15.8 16 19 12 20.5 C8 19 5 15.8 5 11 V5.5 Z" />
        <path d="M8.5 11.7 L10.8 14 L15.5 9" />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Reliability",
    copy: "When a program is grounded, hours matter. We answer the phone and deliver on the timeline we promised, no excuses.",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5 V12 L15.2 14.2" />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Passion",
    copy: "Sourcing hard-to-find parts is a craft. Our team treats every RFQ like a personal challenge, not a transaction.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3.5c1.6 2.4 4.2 4.6 4.2 8a4.2 4.2 0 0 1-8.4 0c0-1 .3-1.8.8-2.6.2 1 1 1.6 1.6 1.2-.5-2 .3-4 1.8-6.6Z" />
      </svg>
    ),
  },
  {
    num: "04",
    title: "Continuous Improvement",
    copy: "We're never finished. Every process, system, and relationship gets sharper each year, good enough isn't in our vocabulary.",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 16.5 L9.5 11 L13 14.5 L20 7" />
        <path d="M15 7 H20 V12" />
      </svg>
    ),
  },
];

const ACCENTS = ["var(--blue)", "var(--navy-900)", "var(--blue-700)", "var(--ink)"];

export default function Values() {
  const lineWrapRef = useRef<HTMLDivElement>(null);
  const growLineRef = useRef<HTMLDivElement>(null);
  const tracerRef = useRef<HTMLDivElement>(null);
  const revealRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return; // CSS forces the fully-visible resting state instead

    const targets = revealRefs.current.filter((el): el is HTMLElement => !!el);
    const wrap = lineWrapRef.current;
    const growLine = growLineRef.current;
    const tracer = tracerRef.current;
    let ticking = false;

    // one scroll+rAF loop drives both the reveal-band check and the line
    // progress, a single deterministic mechanism (getBoundingClientRect
    // read on every tick) rather than IntersectionObserver, which never
    // delivered a single callback in testing, not even its guaranteed
    // initial one, for reasons outside this component's control
    function render() {
      ticking = false;
      const vh = window.innerHeight;
      const bandTop = vh * 0.15;
      const bandBottom = vh * 0.85;

      targets.forEach((el) => {
        if (el.classList.contains("is-in")) return;
        const r = el.getBoundingClientRect();
        if (r.bottom >= bandTop && r.top <= bandBottom) {
          el.classList.add("is-in");
        }
      });

      if (!wrap || !growLine) return;
      const rect = wrap.getBoundingClientRect();
      const total = rect.height + vh;
      const traveled = vh - rect.top;
      const progress = Math.min(1, Math.max(0, total > 0 ? traveled / total : 0));

      growLine.style.transform = `scaleY(${progress})`;
      if (tracer) {
        tracer.style.top = `${progress * 100}%`;
        const fadeIn = Math.min(1, progress / 0.04);
        const fadeOut = Math.min(1, (1 - progress) / 0.08);
        tracer.style.opacity = String(Math.max(0, Math.min(fadeIn, fadeOut)));
      }
    }

    function requestRender() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(render);
    }

    render();
    window.addEventListener("scroll", requestRender, { passive: true });
    window.addEventListener("resize", requestRender);

    return () => {
      window.removeEventListener("scroll", requestRender);
      window.removeEventListener("resize", requestRender);
    };
  }, []);

  let revealIndex = 0;
  function registerReveal(el: HTMLElement | null) {
    revealRefs.current[revealIndex++] = el;
  }

  return (
    <section id="values" className="relative overflow-hidden bg-white py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-32 top-0 h-[380px] w-[380px] rounded-full bg-blue-050/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-050 blur-3xl" />

      <div className="relative mx-auto max-w-[1080px] px-6">
        {/* header */}
        <div ref={registerReveal} className="value-heading flex flex-col items-center text-center">
          <span className="eyebrow">Our Values</span>
          <h2 className="font-display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-tight text-ink">
            The Principles Behind <span className="text-blue">Every Shipment.</span>
          </h2>
        </div>

        {/* timeline */}
        <div className="relative mt-12 lg:mt-14">
          {/* vertical line: faint static track + accent fill that draws in
              as you scroll (JS-driven progress, see effect above) + a
              glowing tracer riding its tip */}
          <div ref={lineWrapRef} className="absolute left-6 top-2 bottom-2 w-px bg-line lg:left-1/2">
            <div ref={growLineRef} className="grow-line absolute inset-0 w-px bg-blue" />
            <div ref={tracerRef} className="line-tracer left-1/2 -translate-x-1/2" />
          </div>

          <div className="flex flex-col gap-10 lg:gap-0">
            {VALUES.map((v, i) => {
              const accent = ACCENTS[i % ACCENTS.length];
              const flip = i % 2 === 0;
              return (
                <div
                  key={v.num}
                  className={`relative pl-16 lg:flex lg:items-center lg:gap-16 lg:py-8 lg:pl-0 ${
                    flip ? "lg:flex-row-reverse" : ""
                  } ${flip ? "value-row-right" : "value-row-left"}`}
                >
                  {/* node on the line */}
                  <div className="absolute left-0 top-0 z-10 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2">
                    <div
                      ref={registerReveal}
                      className="value-node flex h-12 w-12 items-center justify-center rounded-full border-2 bg-white"
                      style={{ borderColor: accent, color: accent, "--accent": accent } as React.CSSProperties}
                    >
                      {v.icon}
                    </div>
                  </div>

                  {/* content */}
                  <div className="lg:w-[calc(50%-4rem)]">
                    <div ref={registerReveal} className="value-title">
                      <p
                        className="font-display text-4xl font-semibold leading-none opacity-15"
                        style={{ color: accent }}
                      >
                        {v.num}
                      </p>
                      <span
                        className="mt-2 inline-block rounded px-4 py-1.5 font-mono text-[12.5px] font-semibold uppercase tracking-[0.1em] text-white"
                        style={{ backgroundColor: accent }}
                      >
                        {v.title}
                      </span>
                    </div>
                    <p
                      ref={registerReveal}
                      className="value-copy mt-2 max-w-md text-[15.5px] leading-relaxed text-muted lg:max-w-sm"
                    >
                      {v.copy}
                    </p>
                  </div>

                  {/* spacer keeps the opposite side empty on desktop */}
                  <div className="hidden lg:block lg:w-[calc(50%-4rem)]" />
                </div>
              );
            })}
          </div>

          {/* closing arrow + promise box */}
          <div ref={registerReveal} className="value-promise relative mt-6 flex flex-col items-center pl-16 lg:pl-0">
            <svg width="14" height="22" viewBox="0 0 16 28" fill="none" className="text-blue lg:hidden" style={{ marginLeft: "0.5rem" }} aria-hidden>
              <path d="M8 0 V22 M2 16 L8 22 L14 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg width="14" height="22" viewBox="0 0 16 28" fill="none" className="hidden text-blue lg:block" aria-hidden>
              <path d="M8 0 V22 M2 16 L8 22 L14 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>

            <div className="mt-2 w-full max-w-2xl rounded-2xl border border-line bg-bg-soft px-6 py-6 text-center">
              <span className="eyebrow block">Our Promise</span>
              <div className="mx-auto mt-4 grid w-fit grid-cols-1 gap-x-10 gap-y-2.5 text-left sm:grid-cols-2">
                {[
                  "Certified paperwork, every time.",
                  "On-time delivery, no excuses.",
                  "A team that picks up the phone.",
                  "Always improving, never settling.",
                ].map((line) => (
                  <p key={line} className="flex items-start gap-2 whitespace-nowrap text-[14.5px] leading-snug text-ink">
                    <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-blue" />
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
