import Image from "next/image";

/** Newest first. The top of the home page leads with these. */
const LATEST: {
  href: string;
  external: boolean;
  label: string;
  date: string;
  title: string;
  img: string;
  /** A companion link shown under the title (e.g. the guide that goes with a video). */
  also?: { href: string; label: string };
  /** Held slot for a video still being made: no link, no picture yet. */
  soon?: boolean;
}[] = [
  {
    href: "https://www.youtube.com/watch?v=a8IJ4qb4PvE",
    external: true,
    label: "Directed",
    date: "Dec 9",
    title: "The Light, for Alliance Defending Freedom",
    img: "/portfolio/latest-the-light.jpg",
  },
  {
    href: "https://www.youtube.com/watch?v=RKjXjUFjATA",
    external: true,
    label: "Livestream",
    date: "Dec 1",
    title: "Using Blender to Previz an AI Short Film",
    img: "/portfolio/latest-blender-previz-live.jpg",
  },
  {
    href: "https://www.youtube.com/watch?v=6bXPpGyPphY",
    external: true,
    label: "Short film",
    date: "Nov 27",
    title: "Good Bird, a Thanksgiving short",
    img: "/portfolio/latest-good-bird.jpg",
  },
  {
    href: "https://www.youtube.com/watch?v=VOGM5PTEulw",
    external: true,
    label: "Spec spot · FORM",
    date: "Nov 2",
    title: "Downwind",
    img: "/portfolio/stills/form-downwind.jpg",
  },
];

export function Latest() {
  return (
    <div className="hero-in mb-10 md:mb-14">
      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue">Latest</p>
      <ul className="-mx-4 mt-3 flex snap-x snap-mandatory scroll-px-4 gap-4 sm:scroll-px-6 md:scroll-px-0 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:overflow-visible md:px-0 md:pb-0">
        {LATEST.map((item) => (
          <li key={item.href} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
            {item.soon ? (
              <div className="block">
                <span className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-dashed border-ink/25 bg-paper-muted/60">
                  <span className="font-serif text-2xl italic text-ink/40">Coming soon</span>
                </span>
                <span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/50">
                  {item.label} <span className="font-mono font-normal tracking-[0.12em]">· {item.date}</span>
                </span>
                <span className="mt-1 block text-balance font-serif text-lg leading-snug text-ink/60">{item.title}</span>
              </div>
            ) : (
            <a
              href={item.href}
              {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="lift group block rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <span className="relative block aspect-video overflow-hidden rounded-xl bg-black shadow-lg ring-1 ring-ink/10">
                <Image
                  src={item.img}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 18rem, (min-width: 768px) 24rem, 78vw"
                  className="object-cover transition duration-500 motion-safe:group-hover:scale-105"
                />
              </span>
              <span className="mt-3 block text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                {item.label} <span className="font-mono font-normal tracking-[0.12em] text-ink/50">· {item.date}</span>
              </span>
              <span className="mt-1 block text-balance font-serif text-lg leading-snug text-ink transition group-hover:text-accent">
                {item.title}
                {item.external ? <span aria-hidden="true"> ↗</span> : null}
              </span>
            </a>
            )}
            {item.also ? (
              <a
                href={item.also.href}
                className="mt-2 inline-flex items-center gap-1 text-sm font-medium text-ink/70 underline decoration-ink/25 underline-offset-4 transition hover:text-accent hover:decoration-accent"
              >
                {item.also.label} <span aria-hidden="true">→</span>
              </a>
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
}
