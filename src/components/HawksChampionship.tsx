import Link from "next/link";

const championshipTeams = [
  {
    year: 2026,
    src: "/academy-hawks-champions-2026.jpg",
    width: 1206,
    height: 906,
    alt: "The 2026 Hawks football team and coach celebrating with their state championship trophies",
  },
  {
    year: 2025,
    src: "/academy-hawks-champions.jpg",
    width: 1400,
    height: 1050,
    alt: "The 2025 Hawks football team and coach posing with their state championship trophies",
  },
];

export default function HawksChampionship({ linkToAthletics = false }: { linkToAthletics?: boolean }) {
  return (
    <section id="hawks-championships" aria-labelledby="hawks-championship-title" className="scroll-mt-24 bg-brown-deep py-12 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-6">
        <header className="mx-auto mb-8 max-w-3xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Hawks Football · 2025 &amp; 2026</p>
          <h2 id="hawks-championship-title" className="mb-4 text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">Back-to-Back State Champions</h2>
          <p className="text-lg leading-relaxed text-white/85">The Liberty Baptist Academy Hawks won the football state championship in 2025 and again in 2026. Congratulations to our players and coaches. Go Hawks!</p>
        </header>
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-7">
          {championshipTeams.map(({ year, src, width, height, alt }) => (
            <figure key={year} className="overflow-hidden rounded-3xl bg-black/20 shadow-xl ring-1 ring-white/15">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="block h-auto w-full" />
              <figcaption className="px-5 py-4 font-semibold text-gold-light">{year} State Champions</figcaption>
            </figure>
          ))}
        </div>
        {linkToAthletics && (
          <div className="mt-7 text-center">
            <Link href="/athletics#hawks-championships" className="inline-flex rounded-full bg-gold px-6 py-3 text-sm font-bold text-brown-deep hover:bg-gold-light">Explore Hawks Athletics</Link>
          </div>
        )}
      </div>
    </section>
  );
}
