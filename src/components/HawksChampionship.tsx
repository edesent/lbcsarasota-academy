import Link from "next/link";

export default function HawksChampionship({ linkToAthletics = false }: { linkToAthletics?: boolean }) {
  return (
    <section id="hawks-championships" aria-labelledby="hawks-championship-title" className="scroll-mt-24 bg-brown-deep py-12 text-white sm:py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 lg:grid-cols-[1.15fr_.85fr] lg:gap-12">
        <figure className="overflow-hidden rounded-3xl bg-black/20 shadow-xl ring-1 ring-white/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/academy-hawks-champions.jpg" alt="Liberty Baptist Academy Hawks football players and their coach posing with championship trophies" width={1400} height={1050} className="block h-auto w-full" />
        </figure>
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-light">Hawks Football · 2025 &amp; 2026</p>
          <h2 id="hawks-championship-title" className="mb-4 text-balance font-serif text-4xl font-bold leading-tight sm:text-5xl">Back-to-Back State Champions</h2>
          <p className="max-w-md text-lg leading-relaxed text-white/85">The Liberty Baptist Academy Hawks won the football state championship in 2025 and again in 2026. Congratulations to our players and coaches. Go Hawks!</p>
          {linkToAthletics && <Link href="/athletics#hawks-championships" className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-bold text-brown-deep hover:bg-gold-light">Explore Hawks Athletics</Link>}
        </div>
      </div>
    </section>
  );
}
