"use client";

import { useEffect, useRef, useState } from "react";

const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

type Stat = {
  value: string;
  numeric?: number;
  unit: string;
  label: string;
  icon: React.ReactNode;
  live?: boolean;
};

const STATS: Stat[] = [
  {
    value: "17",
    numeric: 17,
    unit: "+",
    label: "Years in Business",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5 V12 L15.2 14.2" />
      </svg>
    ),
  },
  {
    value: "60,000",
    numeric: 60000,
    unit: "+",
    label: "Organizations Served",
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M4 21 V6.5 L12 3 L20 6.5 V21" />
        <path d="M9 21 V13.5 H15 V21" />
        <path d="M8.5 8.5h.01M12 8.5h.01M15.5 8.5h.01" />
      </svg>
    ),
  },
  {
    value: "5,100",
    numeric: 5100,
    unit: "+",
    label: "Manufacturers Network",
    icon: (
      <svg {...ICON_PROPS}>
        <circle cx="12" cy="5.5" r="2.2" />
        <circle cx="5.5" cy="18" r="2.2" />
        <circle cx="18.5" cy="18" r="2.2" />
        <path d="M12 7.7 V13 M12 13 L5.5 15.8 M12 13 L18.5 15.8" />
      </svg>
    ),
  },
  {
    value: "24/7/365",
    unit: "",
    label: "AOG Support",
    live: true,
    icon: (
      <svg {...ICON_PROPS}>
        <path d="M12 3 L19 5.5 V11 C19 15.8 16 19 12 20.5 C8 19 5 15.8 5 11 V5.5 Z" />
        <path d="M11 8 8.6 12.4h2.4L10.5 16 15 10.8h-2.4z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

function useInView<T extends HTMLElement>(threshold = 0.35) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

function CountUpValue({ target, active, duration = 1600 }: { target: number; active: boolean; duration?: number }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(target);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return <>{value.toLocaleString()}</>;
}

function handleSpotlight(e: React.MouseEvent<HTMLDivElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function ByTheNumbers() {
  const [gridRef, inView] = useInView<HTMLDivElement>();

  return (
    <section id="by-the-numbers" className="relative overflow-hidden bg-navy-900 py-16 md:py-20 lg:py-24">
      {/* blueprint grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />
      {/* ambient glow orbs */}
      <div className="glow-slow pointer-events-none absolute -left-40 -top-24 h-[420px] w-[420px] rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[380px] w-[380px] rounded-full bg-blue-600/15 blur-3xl" />

      <div className="relative mx-auto max-w-[1160px] px-6">
        {/* header */}
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow-dark">By The Numbers</span>
          <h2 className="font-display mt-5 max-w-xl text-[clamp(1.9rem,3.8vw,3rem)] font-medium leading-[1.1] tracking-tight text-white">
            Numbers That <span className="kw">Do The Talking.</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted-dk">
            Every figure below traces back to a certificate, a customer record, or a desk that never
            closes.
          </p>
        </div>

        {/* stat grid */}
        <div
          ref={gridRef}
          className="relative mt-12 grid grid-cols-2 divide-x divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] lg:mt-14 lg:grid-cols-4 lg:divide-y-0"
        >
          {STATS.map((s) => (
            <div
              key={s.label}
              onMouseMove={handleSpotlight}
              className="stat-pop group relative flex flex-col items-center overflow-hidden px-5 py-10 text-center transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.04] sm:px-8"
            >
              {/* cursor-tracking spotlight */}
              <span
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(220px circle at var(--mx, 50%) var(--my, 50%), rgba(37,99,235,0.16), transparent 70%)",
                }}
              />
              {/* diagonal shine sweep */}
              <span className="pointer-events-none absolute inset-0 overflow-hidden">
                <span className="absolute -inset-y-10 -left-1/2 w-1/3 -skew-x-12 bg-white/10 transition-transform duration-700 ease-out group-hover:translate-x-[420%]" />
              </span>

              {/* HUD corner brackets */}
              <span
                className={`pointer-events-none absolute left-3 top-3 h-3 w-3 border-l-2 border-t-2 transition-colors duration-500 ${s.live ? "border-blue/70" : "border-blue/0 group-hover:border-blue/70"}`}
              />
              <span
                className={`pointer-events-none absolute right-3 top-3 h-3 w-3 border-r-2 border-t-2 transition-colors duration-500 ${s.live ? "border-blue/70" : "border-blue/0 group-hover:border-blue/70"}`}
              />
              <span
                className={`pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b-2 border-l-2 transition-colors duration-500 ${s.live ? "border-blue/70" : "border-blue/0 group-hover:border-blue/70"}`}
              />
              <span
                className={`pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b-2 border-r-2 transition-colors duration-500 ${s.live ? "border-blue/70" : "border-blue/0 group-hover:border-blue/70"}`}
              />

              <span className="relative flex h-12 w-12 items-center justify-center">
                {/* glow ring behind the icon */}
                <span
                  className={`pointer-events-none absolute inset-0 rounded-xl blur-lg transition-all duration-500 ${s.live ? "bg-blue/40" : "bg-blue/0 group-hover:bg-blue/40"}`}
                />
                <span
                  className={`relative flex h-12 w-12 items-center justify-center rounded-xl ring-1 transition-all duration-300 ${
                    s.live
                      ? "bg-blue text-white ring-blue/50"
                      : "bg-white/[0.06] text-blue-300 ring-white/10 group-hover:bg-blue group-hover:text-white group-hover:ring-blue/50 group-hover:scale-110"
                  }`}
                >
                  {s.icon}
                </span>
              </span>

              <p className="font-display mt-5 whitespace-nowrap text-[clamp(1.9rem,4.4vw,3rem)] font-semibold leading-none text-white">
                {s.numeric != null ? <CountUpValue target={s.numeric} active={inView} /> : s.value}
                {s.unit && <span className="text-blue-400">{s.unit}</span>}
              </p>
              <p className="mt-3 flex items-center justify-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-dk">
                {s.live && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-red" />
                  </span>
                )}
                {s.label}
              </p>

              <span className="grow-bar mt-5 h-[3px] w-10 origin-left rounded-full bg-blue transition-all duration-300 group-hover:w-14" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
