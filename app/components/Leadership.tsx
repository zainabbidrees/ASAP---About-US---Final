import Image from "next/image";

type Leader = {
  name: string;
  title: string;
  blurb: string;
  photo: string;
};

const LEADERS: Leader[] = [
  {
    name: "Joe Faruqui",
    title: "Founder & CEO",
    blurb: "Sets the long-term direction and keeps the company accountable to every customer promise.",
    photo: "https://images.pexels.com/photos/35495795/pexels-photo-35495795.jpeg",
  },
  {
    name: "Elena Ruiz",
    title: "President",
    blurb: "Runs day-to-day operations across sourcing, quality, and fulfillment.",
    photo: "https://images.pexels.com/photos/7515590/pexels-photo-7515590.jpeg",
  },
  {
    name: "David Chen",
    title: "VP, Operations",
    blurb: "Owns the warehouse and logistics network that gets parts out the door on time.",
    photo: "https://images.pexels.com/photos/5717549/pexels-photo-5717549.jpeg",
  },
  {
    name: "Sarah Whitfield",
    title: "VP, Quality & Compliance",
    blurb: "Holds every certificate and traceability record to the same strict standard.",
    photo: "https://images.pexels.com/photos/7580766/pexels-photo-7580766.jpeg",
  },
  {
    name: "James Alden",
    title: "VP, Sales & Business Development",
    blurb: "Builds the customer relationships that turn a quote into a lasting partnership.",
    photo: "https://images.pexels.com/photos/7567598/pexels-photo-7567598.jpeg",
  },
  {
    name: "Priya Nair",
    title: "Director, Supply Chain",
    blurb: "Manages supplier vetting and inventory strategy across the global network.",
    photo: "https://images.pexels.com/photos/19746166/pexels-photo-19746166.jpeg",
  },
];

function LeaderCard({ leader }: { leader: Leader }) {
  return (
    <div
      tabIndex={0}
      className="leader-card group relative min-w-[64px] flex-1 basis-0 overflow-hidden rounded-xl outline-none transition-all duration-700 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] hover:flex-[4] focus:flex-[4] focus-visible:flex-[4]"
    >
      {/* placeholder portrait, grayscale until hovered, like the reference.
          Fixed pixel width (independent of the card's animating flex-basis)
          so object-cover never recomputes its crop mid-transition — hovering
          reveals more of the same fixed-scale photo instead of rescaling it. */}
      <div className="absolute inset-0 bg-navy-950">
        <div className="absolute left-1/2 top-0 h-full w-[500px] -translate-x-1/2">
          <Image
            src={leader.photo}
            alt={leader.name}
            fill
            sizes="500px"
            className="object-cover object-top grayscale contrast-[1.05] transition-all duration-700 group-hover:grayscale-0 group-focus:grayscale-0"
          />
        </div>
      </div>

      {/* legibility gradient */}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />

      {/* collapsed label, visible only as a thin strip */}
      <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center opacity-100 transition-opacity duration-300 group-hover:opacity-0 group-focus:opacity-0">
        <span
          className="font-display text-[13px] tracking-wide text-white/75"
          style={{ writingMode: "vertical-rl" }}
        >
          {leader.name}
        </span>
      </div>

      {/* expanded content, fades and slides in as the card opens */}
      <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all delay-100 duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100">
        <span className="eyebrow-dark inline-flex whitespace-nowrap">{leader.title}</span>
        <p className="mt-3 whitespace-nowrap font-display text-xl text-white">{leader.name}</p>
        <p className="mt-1.5 max-w-[230px] text-[13px] leading-relaxed text-white/70">{leader.blurb}</p>
      </div>
    </div>
  );
}

export default function Leadership() {
  return (
    <section id="leadership" className="relative overflow-hidden bg-bg-soft py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-6">
        {/* header */}
        <div className="flex flex-col items-center text-center">
          <span className="eyebrow">Our Leadership</span>
          <h2 className="font-display mt-5 max-w-2xl text-[clamp(1.9rem,3.6vw,2.9rem)] font-medium leading-[1.1] tracking-tight text-ink">
            The People Behind <span className="kw">Every Delivery.</span>
          </h2>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted">
            Real accountability starts with real people. Hover a card to meet the team setting the
            standard for every part that ships.
          </p>
        </div>

        {/* desktop / tablet, hover-expand strip */}
        <div className="rise-img mt-12 hidden h-[480px] gap-2 lg:mt-14 lg:flex lg:h-[520px]">
          {LEADERS.map((leader) => (
            <LeaderCard key={leader.name} leader={leader} />
          ))}
        </div>

        {/* mobile / tablet, static grid, text always visible */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:hidden">
          {LEADERS.map((leader) => (
            <div key={leader.name} className="relative aspect-[3/4] overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-navy-950">
                <Image
                  src={leader.photo}
                  alt={leader.name}
                  fill
                  sizes="50vw"
                  className="object-cover object-top grayscale contrast-[1.05]"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-navy-950 via-navy-950/60 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5">
                <span className="eyebrow-dark inline-flex text-[10px]">{leader.title}</span>
                <p className="mt-2 font-display text-[15px] leading-tight text-white">{leader.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
