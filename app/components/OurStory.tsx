"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function OurStory() {
  const revealRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = revealRefs.current.filter((el): el is HTMLElement => !!el);
    let ticking = false;

    // scroll+rAF band check, not IntersectionObserver / animation-timeline:
    // view(), see the note above .story-rise in globals.css for why.
    function render() {
      ticking = false;
      const vh = window.innerHeight;
      const bandTop = vh * 0.15;
      const bandBottom = vh * 0.9;

      targets.forEach((el) => {
        if (el.classList.contains("is-in")) return;
        const r = el.getBoundingClientRect();
        if (r.bottom >= bandTop && r.top <= bandBottom) {
          el.classList.add("is-in");
        }
      });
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
    <section id="our-story" className="relative overflow-clip bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950">
      {/* blueprint grid + ambient blue glows for depth */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.55) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse at 72% 38%, #000, transparent 68%)",
          WebkitMaskImage: "radial-gradient(ellipse at 72% 38%, #000, transparent 68%)",
        }}
      />
      <div className="story-orb glow-slow pointer-events-none absolute -left-40 top-0 h-[520px] w-[520px] rounded-full bg-blue/20 blur-3xl" />
      <div className="story-orb pointer-events-none absolute right-1/4 -top-24 h-[360px] w-[360px] rounded-full bg-blue/15 blur-3xl" />
      <div className="story-orb glow-slow pointer-events-none absolute -right-32 bottom-0 h-[400px] w-[400px] rounded-full bg-blue/15 blur-3xl" style={{ animationDirection: "reverse" } as React.CSSProperties} />

      <div className="relative mx-auto grid max-w-[1240px] grid-cols-1 items-stretch gap-12 px-6 py-20 lg:grid-cols-[1fr_0.95fr] lg:gap-16 lg:py-28">
        {/* ---------- Left: story ---------- */}
        <div className="flex flex-col items-start justify-center">
          <span ref={registerReveal} className="eyebrow-dark story-rise">Our Story</span>
          <h2 className="font-display mt-5 text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-tight text-white">
            <span ref={registerReveal} className="story-heading block" style={{ transitionDelay: "80ms" }}>
              Independent By Choice.
            </span>
            <span ref={registerReveal} className="story-heading block bg-gradient-to-r from-[#7cb0ff] via-[#4d90ff] to-[#2563eb] bg-clip-text text-transparent" style={{ transitionDelay: "170ms" }}>
              Trusted By Necessity.
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-muted-dk">
            <span ref={registerReveal} className="story-line block" style={{ transitionDelay: "260ms" }}>
              ASAP was founded in 2009 on a simple bet: aerospace and defense programs deserve a parts
              partner who&rsquo;d rather lose a sale than fudge a certificate.
            </span>
            <span ref={registerReveal} className="story-line mt-1 block" style={{ transitionDelay: "330ms" }}>
              No gray-market shortcuts, no unverifiable paperwork. Just traceable stock, backed by
              real people who answer the phone when a jet is grounded.
            </span>
          </p>

          <div
            ref={registerReveal}
            className="story-rise story-hover mt-8 max-w-lg border-l-2 border-blue py-1 pl-6"
            style={{ transitionDelay: "410ms" }}
          >
            <p className="font-display text-xl font-medium leading-snug text-white md:text-[22px]">
              &ldquo;Our name was the promise: <span className="story-sweep bg-gradient-to-r from-[#7cb0ff] to-[#2563eb] bg-clip-text text-transparent">As Soon As Possible</span>,
              never at the cost of a shortcut.&rdquo;
            </p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-dk">
              The Founding Team, 2009
            </p>
          </div>
        </div>

        {/* ---------- Right: facility photo ---------- */}
        <div
          ref={registerReveal}
          className="story-visual story-hover group relative h-[340px] overflow-clip rounded-3xl ring-1 ring-white/10 shadow-[0_50px_120px_-40px_rgba(37,99,235,0.55)] lg:h-full"
          style={{ transitionDelay: "120ms" }}
        >
          <Image
            src="https://cdn.asapsemi.com/asapsemi/web/content/assets/images/what-we-section-04.jpg"
            alt="ASAP Semiconductor headquarters in Anaheim, California"
            fill
            sizes="(max-width: 1024px) 100vw, 560px"
            className="kenburns object-cover"
            style={{ objectPosition: "center 55%" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
          {/* blue sheen sweep on hover */}
          <div className="pointer-events-none absolute inset-0 translate-x-[-120%] bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-[120%]" />

          <div
            ref={registerReveal}
            className="story-rise float-slow absolute right-4 top-4 rounded-2xl bg-blue px-4 py-2.5 text-white shadow-[0_16px_40px_-16px_rgba(37,99,235,0.9)]"
            style={{ transitionDelay: "460ms" }}
          >
            <p className="font-mono text-[10.5px] uppercase tracking-wide text-white/85">Est.</p>
            <p className="font-display text-xl font-semibold leading-none">2009</p>
          </div>

          <div ref={registerReveal} className="story-rise absolute bottom-4 left-4" style={{ transitionDelay: "520ms" }}>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/80">Headquarters</p>
            <p className="font-display mt-0.5 text-lg font-medium text-white">Anaheim, California</p>
          </div>
        </div>
      </div>

      <div className="story-handoff pointer-events-none absolute inset-x-0 bottom-0 h-40" />
    </section>
  );
}
