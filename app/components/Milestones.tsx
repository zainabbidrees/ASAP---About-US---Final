"use client";

import { useEffect, useRef, useState } from "react";

type Milestone = {
  year: string;
  title: string;
  copy: string;
  live?: boolean;
};

const MILESTONES: Milestone[] = [
  {
    year: "2009",
    title: "Founded",
    copy: "Launched in Anaheim as an independent aerospace & defense parts distributor.",
  },
  {
    year: "2016",
    title: "Inc. 5000",
    copy: "Ranked among America's fastest-growing private companies.",
  },
  {
    year: "2020",
    title: "Top Distributor",
    copy: "Recognized industry-wide for the second time running.",
  },
  {
    year: "2025",
    title: "Company of the Year",
    copy: "Named Aerospace & Defense Distributor of the Year.",
  },
  {
    year: "2026",
    title: "Still Delivering",
    copy: "Trusted today by programs that can't afford a shortcut.",
    live: true,
  },
];

export default function Milestones() {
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
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="milestones" className="relative overflow-hidden bg-bg-soft py-16 md:py-20 lg:py-24">
      <div className="pointer-events-none absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-blue-050 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-blue-050/70 blur-3xl" />

      <div className="relative mx-auto max-w-[1120px] px-6">
        {/* header */}
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Our Journey</span>
          <h2 className="font-display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-tight text-ink">
            Milestones <span className="kw">Along the Way.</span>
          </h2>
        </div>

        {/* centered timeline, animates in when it enters view */}
        <div ref={ref} className={`relative mt-16 ${inView ? "mstl-in" : ""}`}>
          {/* connecting line + traveling glow (desktop) */}
          <div className="absolute left-[10%] right-[10%] top-[58px] hidden md:block">
            <div className="mstl-line h-px w-full bg-gradient-to-r from-blue/15 via-blue/50 to-blue/15" />
            <span className="mstl-pulse" />
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 md:grid-cols-5">
            {MILESTONES.map((m, i) => (
              <div
                key={m.year}
                className="mstl-item group flex flex-col items-center text-center"
                style={{ "--d": `${i * 130}ms` } as React.CSSProperties}
              >
                <p
                  className="mstl-year-chase font-display text-[2rem] font-semibold leading-none text-ink"
                  style={{ animationDelay: `${1.3 + (i / (MILESTONES.length - 1)) * 4.5}s` } as React.CSSProperties}
                >
                  {m.year}
                </p>

                <span className="mstl-dot relative mt-5 flex h-3.5 w-3.5 items-center justify-center">
                  <span className="absolute h-3.5 w-3.5 rounded-full bg-blue/25 transition-transform duration-300 group-hover:scale-[1.9]" />
                  <span className="relative h-3 w-3 rounded-full bg-blue ring-4 ring-bg-soft" />
                </span>

                <p className="font-display mt-5 flex items-center gap-2 text-[15px] font-semibold text-ink">
                  {m.title}
                  {m.live && (
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    </span>
                  )}
                </p>
                <p className="mt-1.5 max-w-[200px] text-[13px] leading-snug text-muted">{m.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
