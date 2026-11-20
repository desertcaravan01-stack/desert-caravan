import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import EnquiryPanel from "@/components/pages/EnquiryPanel";
import type { DestinationGuide as DestinationGuideData } from "@/lib/destination-guides";

export default function DestinationGuide({ guide }: { guide: DestinationGuideData }) {
  return (
    <main className="flex-1 bg-paper">
      <section className="relative isolate flex min-h-[580px] items-end overflow-hidden bg-desert pt-32 text-white sm:min-h-[660px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_22%,rgba(212,165,74,.22),transparent_38%),linear-gradient(135deg,rgba(30,22,17,.12),rgba(30,22,17,.82))]" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-14 pt-20 sm:px-8 sm:pb-20">
          <Link href="/tours" className="mb-8 inline-flex items-center gap-2 text-xs text-white/75 transition-colors hover:text-gold"><ArrowLeft size={15} /> All Rajasthan tour pages</Link>
          <p className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-gold"><MapPin size={14} /> {guide.location}</p>
          <h1 className="max-w-4xl font-display text-6xl leading-[.98] sm:text-7xl lg:text-[5.5rem]">{guide.heroTitle}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">{guide.heroDescription}</p>
          <a href="#guide" className="mt-9 inline-flex min-h-12 items-center gap-3 border border-white/50 px-5 text-[10px] font-bold uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold hover:text-desert">Explore the guide <ArrowDown size={15} /></a>
        </div>
      </section>

      <section id="guide" className="scroll-mt-28 border-b border-desert/10 bg-cream">
        <div className="mx-auto grid max-w-[1200px] gap-5 px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {guide.quickFacts.map((fact, index) => (
            <div key={fact} className={`flex gap-3 ${index > 0 ? "sm:border-l sm:border-desert/10 sm:pl-5" : ""}`}>
              <span className="mt-0.5 font-display text-2xl text-gold">{String(index + 1).padStart(2, "0")}</span>
              <p className="text-xs leading-5 text-desert/75">{fact}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <article className="min-w-0">
          <section>
            <p className="eyebrow">{guide.category}</p>
            <h2 className="section-title mt-3">Get to know {guide.title}.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-desert/70">{guide.introduction}</p>
          </section>

          <section className="mt-12">
            <div className="mb-6 border-b border-desert/15 pb-5">
              <p className="eyebrow">Places to explore</p>
              <h2 className="mt-2 font-display text-3xl text-desert sm:text-4xl">Make room for these stops.</h2>
            </div>
            <div className="divide-y divide-desert/10">
              {guide.places.map((place, index) => (
                <article key={place.name} className="grid gap-2 py-5 sm:grid-cols-[58px_minmax(0,1fr)] sm:gap-4">
                  <span className="font-display text-3xl text-gold">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="font-display text-2xl text-desert">{place.name}</h3>
                    <p className="mt-2 text-sm leading-6 text-desert/65">{place.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-12 bg-cream p-6 sm:p-8">
            <p className="eyebrow">A sample route · {guide.duration}</p>
            <h2 className="mt-2 font-display text-3xl text-desert sm:text-4xl">Take it at your own pace.</h2>
            <div className="mt-6 space-y-5">
              {guide.itinerary.map((item) => (
                <div key={item.day} className="grid gap-2 border-t border-desert/10 pt-4 sm:grid-cols-[82px_minmax(0,1fr)] sm:gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-[.16em] text-royal">{item.day}</span>
                  <div>
                    <h3 className="font-display text-xl text-desert">{item.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-desert/65">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <p className="eyebrow">Before you go</p>
            <h2 className="mt-2 font-display text-3xl text-desert sm:text-4xl">Plan the practical details.</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="border-t-2 border-gold pt-4">
                <h3 className="font-display text-xl text-desert">When to visit</h3>
                <p className="mt-2 text-sm leading-6 text-desert/65">{guide.bestTime}</p>
              </div>
              <div className="border-t-2 border-royal pt-4">
                <h3 className="font-display text-xl text-desert">Getting there</h3>
                <p className="mt-2 text-sm leading-6 text-desert/65">{guide.gettingThere}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 border-t border-desert/10 pt-5">
              {guide.localAdvice.map((advice) => <li key={advice} className="flex gap-3 text-sm leading-6 text-desert/65"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{advice}</li>)}
            </ul>
          </section>

          <section className="mt-12 border-t border-desert/15 pt-6">
            <p className="eyebrow">Further reading</p>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3">
              {guide.sources.map((source) => (
                <a key={source.href} href={source.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-semibold text-royal transition-colors hover:text-desert">
                  {source.label}<ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </section>
        </article>

        <aside className="space-y-7 lg:sticky lg:top-28 lg:self-start">
          <EnquiryPanel subject={`${guide.title} tour`} />
          <section className="border-t border-desert/15 pt-5">
            <h2 className="font-display text-2xl text-desert">At a glance</h2>
            <ul className="mt-4 divide-y divide-desert/10">
              <li className="py-3 text-xs leading-5 text-desert/70"><span className="font-semibold text-desert">Destination</span><br />{guide.location}</li>
              <li className="py-3 text-xs leading-5 text-desert/70"><span className="font-semibold text-desert">Suggested time</span><br />{guide.duration}</li>
              <li className="py-3 text-xs leading-5 text-desert/70"><span className="font-semibold text-desert">Travel style</span><br />{guide.category}</li>
            </ul>
          </section>
        </aside>
      </div>
    </main>
  );
}
