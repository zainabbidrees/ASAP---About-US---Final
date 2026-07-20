import Image from "next/image";

const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E";

// Band is a rotated rectangle (fixed 58deg from vertical = 32deg from
// horizontal) rather than a width-relative clip-path polygon, so its visual
// angle stays constant at every viewport width instead of flattening out on
// wide screens. The headline rotation below (-32deg) is the exact complement,
// so the text baseline always runs parallel to the band's edge.
const BAND_ROTATE = "rotate(58deg)";

export default function Mission() {
  return (
    <section id="mission" className="relative isolate h-[620px] overflow-hidden bg-slate-100 md:h-[720px] lg:h-[820px]">
      {/* diagonal navy band, fixed-angle rotated rectangle, corner to corner at any width */}
      <div
        className="absolute left-1/2 top-1/2 h-[420%] w-[18%] bg-navy-900"
        style={{ transform: `translate(-50%, -50%) ${BAND_ROTATE}` }}
      />

      {/* paper-grain texture over the whole section */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.18] mix-blend-multiply"
        style={{ backgroundImage: `url("${GRAIN}")` }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
        style={{ backgroundImage: `url("${GRAIN}")` }}
      />

      {/* top-left heading, straight (0deg) */}
      <div className="absolute left-[5%] top-[12%] z-10 max-w-[440px] md:top-[30%]">
        <p className="font-display text-[clamp(1.9rem,4.2vw,3.4rem)] font-semibold leading-[1.02] tracking-tight text-ink">
          Good sourcing
          <br />
          solves an order.
        </p>
      </div>

      {/* bottom-right body, straight (0deg) */}
      <div className="absolute right-[5%] bottom-[8%] z-10 max-w-[360px] text-left md:bottom-[12%]">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-blue">Our Mission</p>
        <p className="mt-3 text-[15px] leading-relaxed text-muted">
          Any broker can hit a due date once. That&apos;s the floor. The ceiling we chase is the call
          that comes back next time: a{" "}
          <span className="font-semibold text-ink">partner</span> who trusts us with the next program,
          and the one after that. That&apos;s what great sourcing earns.
        </p>
      </div>

      {/* handshake photo, centered on the band */}
      <div className="absolute left-1/2 top-1/2 z-10 h-[300px] w-[280px] -translate-x-1/2 -translate-y-1/2 md:h-[380px] md:w-[350px] lg:h-[440px] lg:w-[400px]">
        <Image
          src="/photos/mission-handshake.png"
          alt="ASAP team member closing a deal with a partner, shaking hands"
          fill
          sizes="(max-width: 768px) 280px, (max-width: 1024px) 350px, 400px"
          className="object-contain drop-shadow-[0_28px_40px_rgba(11,17,30,0.35)]"
        />
      </div>
    </section>
  );
}
