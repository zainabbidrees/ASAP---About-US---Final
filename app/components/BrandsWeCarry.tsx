import Image from "next/image";

/* Manufacturers we carry, marquee names first for instant authority. */
const BRANDS = [
  { file: "boeing", name: "Boeing" },
  { file: "lockheed-martin", name: "Lockheed Martin" },
  { file: "honeywell", name: "Honeywell" },
  { file: "ge-aviation", name: "GE Aviation" },
  { file: "eaton", name: "Eaton" },
  { file: "parker", name: "Parker" },
  { file: "goodrich", name: "Goodrich" },
  { file: "rexroth", name: "Rexroth" },
  { file: "flextronics", name: "Flextronics" },
  { file: "freescale", name: "Freescale" },
  { file: "everlight", name: "Everlight" },
  { file: "harwin", name: "Harwin" },
  { file: "elmwood", name: "Elmwood Sensors" },
  { file: "edison", name: "Edison" },
  { file: "jamicon", name: "Jamicon" },
  { file: "ziatech", name: "Ziatech" },
  { file: "kadon-aerospace", name: "Kadon Aerospace" },
  { file: "de-havilland-aircraft-of-canada", name: "De Havilland Canada" },
  { file: "jonsons-bros", name: "Johnson Bros" },
];

function LogoChip({ b }: { b: (typeof BRANDS)[number] }) {
  return (
    <div className="group mx-2.5 flex h-[76px] w-[196px] shrink-0 items-center justify-center rounded-2xl border border-line bg-white px-7 shadow-[0_12px_30px_-18px_rgba(12,18,32,0.22)] transition-all duration-300 hover:-translate-y-1.5 hover:border-blue/30 hover:shadow-[0_24px_46px_-18px_rgba(37,99,235,0.42)]">
      <Image
        src={`/brands/${b.file}.webp`}
        alt={b.name}
        width={160}
        height={48}
        loading="eager"
        className="max-h-9 w-auto object-contain opacity-80 grayscale-[35%] transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0"
      />
    </div>
  );
}

function MarqueeRow({ items, className }: { items: typeof BRANDS; className: string }) {
  return (
    <div className="marquee-mask relative overflow-hidden py-2">
      <div className={`marquee-track flex ${className}`}>
        {[...items, ...items].map((b, i) => (
          <LogoChip key={`${b.file}-${i}`} b={b} />
        ))}
      </div>
    </div>
  );
}

export default function BrandsWeCarry() {
  const rowOne = BRANDS.slice(0, 10);
  const rowTwo = BRANDS.slice(10).concat(BRANDS.slice(0, 3)); // keep the second row full

  return (
    <section className="relative overflow-hidden border-y border-line bg-gradient-to-b from-white via-bg-soft to-white py-16 md:py-20">
      {/* ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-4 h-[340px] w-[880px] -translate-x-1/2 rounded-full bg-blue-050/70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[280px] w-[280px] rounded-full bg-blue-050/60 blur-3xl" />

      <div className="relative">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <span className="eyebrow">The Manufacturers We Carry</span>
          <h2 className="font-display mt-4 text-[clamp(1.5rem,2.6vw,2.1rem)] font-medium leading-[1.15] tracking-tight text-ink">
            Backed By The Industry&rsquo;s
            <br />
            <span className="kw">Most Trusted</span> Names.
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-[15.5px] leading-relaxed text-muted">
            5,100+ manufacturers in the ASAP network.
          </p>
        </div>

        {/* two rows drifting in opposite directions */}
        <div className="mt-12 flex flex-col gap-4">
          <MarqueeRow items={rowOne} className="animate-marquee" />
          <MarqueeRow items={rowTwo} className="animate-marquee-rev" />
        </div>
      </div>
    </section>
  );
}
