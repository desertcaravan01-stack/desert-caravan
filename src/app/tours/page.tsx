import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock3, MapPin, Star } from "lucide-react";
import { tours } from "@/lib/tours";

export const metadata: Metadata = {
  title: "Tours & Destination Guides",
  description: "Browse our Rajasthan tour pages and destination guides, starting with the Golden City of Jaisalmer.",
};

export default function ToursPage() {
  return (
    <main className="flex-1 bg-paper">
      <section className="relative flex min-h-[410px] items-end overflow-hidden bg-desert pt-32 text-white sm:min-h-[480px]">
        <Image
          src="/images/1000122212.jpg"
          alt="Golden sandstone rooftops of Jaisalmer"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-14 pt-24 sm:px-8 sm:pb-16">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-gold">Explore Rajasthan</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.04] sm:text-7xl">Tours & destination guides</h1>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
            Browse our destination pages and start planning what you would like to explore.
          </p>
          <Link href="#tour-pages" className="mt-8 inline-flex items-center gap-2 border border-white/50 px-5 py-3 text-[10px] font-bold uppercase tracking-[.14em] transition-colors hover:border-gold hover:bg-gold hover:text-desert">
            Browse tour pages <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      <section className="bg-cream py-12 sm:py-16">
        <div className="mx-auto grid max-w-[1200px] overflow-hidden bg-white shadow-[0_8px_35px_rgba(62,42,30,.08)] md:grid-cols-2">
          <Link href="/tours/jaisalmer" aria-label="Explore the complete Jaisalmer travel guide" className="group relative block min-h-[280px] overflow-hidden bg-desert sm:min-h-[360px]">
            <Image
              src="/images/1000122242.webp"
              alt="Camel caravan crossing the Thar Desert near Jaisalmer"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[.18em] text-gold">Featured destination · Rajasthan</span>
          </Link>
          <div className="flex flex-col justify-center p-7 sm:p-10">
            <p className="eyebrow">Start with the Golden City</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-desert sm:text-5xl">Jaisalmer, beyond the dunes.</h2>
            <p className="mt-4 text-sm leading-7 text-desert/65">
              Explore the living fort, historic havelis, temples, desert villages, border-region memorials, local food and markets in one complete destination guide.
            </p>
            <Link href="/tours/jaisalmer" className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert">
              Explore the Jaisalmer guide <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-paper px-6 pb-12 sm:px-8 sm:pb-16">
        <div className="mx-auto grid max-w-[1200px] overflow-hidden bg-[#3e2a1e] text-white md:grid-cols-[.8fr_1.2fr]">
          <div className="relative min-h-[190px] bg-paper p-6 sm:min-h-[240px] sm:p-8">
            <Image
              src="/images/ran%20water/Khadins-img.jpg"
              alt="Diagram of a traditional khadin rainwater harvesting system"
              fill
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-contain p-5 sm:p-8"
            />
          </div>
          <div className="flex flex-col items-start justify-center p-7 sm:p-10">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-gold">Beyond the usual itinerary</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Desert Water Wisdom</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
              Explore the kunds, stepwells and khadins that helped Rajasthan&apos;s communities make the most of scarce rain.
            </p>
            <Link href="/rajasthan/desert-water-wisdom" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-gold transition-colors hover:text-white">
              Discover the water systems <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream px-6 pb-12 sm:px-8 sm:pb-16">
        <div className="mx-auto grid max-w-[1200px] overflow-hidden bg-[#24382f] text-white md:grid-cols-[.85fr_1.15fr]">
          <div className="relative min-h-[250px] overflow-hidden sm:min-h-[320px]">
            <Image
              src="/images/1000122218.jpg"
              alt="Jaisalmer's sandstone architecture and temple"
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <span className="absolute bottom-5 left-5 text-[9px] font-bold uppercase tracking-[.18em] text-white/90">Jaisalmer · Rajasthan</span>
          </div>
          <div className="flex flex-col items-start justify-center p-7 sm:p-10">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9ae70]">People · Place · Knowledge</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">Samwet Sansthan</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/70">
              Meet a Jaisalmer community organisation connecting natural resource care, cultural heritage, livelihoods, health and education.
            </p>
            <Link href="/rajasthan/samwet-sansthan" className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-[#d9ae70] transition-colors hover:text-white">
              Discover Samwet&apos;s story <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <section id="tour-pages" className="scroll-mt-36 bg-paper py-14 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-9 flex flex-col justify-between gap-4 border-b border-desert/15 pb-7 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="section-title mt-3">More Rajasthan destinations.</h2>
            </div>
            <Link href="/packages" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert">
              Browse all packages <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tours.filter((tour) => tour.slug !== "jaisalmer").map((tour) => (
              <article key={tour.slug} className="group overflow-hidden bg-white shadow-[0_8px_35px_rgba(62,42,30,.08)] transition-shadow hover:shadow-[0_14px_42px_rgba(62,42,30,.14)]">
                <Link href={`/tours/${tour.slug}`} aria-label={`Explore ${tour.title}`} className="relative block aspect-[1.9] overflow-hidden bg-cream">
                {tour.image && <Image src={tour.image} alt={tour.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
                  <span className="absolute left-4 top-4 bg-paper px-3 py-2 text-[9px] font-bold uppercase tracking-[.14em] text-royal">{tour.category} guide</span>
                </Link>
                <div className="p-6 sm:p-8">
                  <p className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.16em] text-royal">
                    <MapPin size={13} /> {tour.location}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-desert sm:text-4xl">{tour.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-desert/65">{tour.description}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-desert/10 pt-4 text-xs text-desert/65">
                    <span className="inline-flex items-center gap-1.5"><Clock3 size={14} className="text-royal" />{tour.duration}</span>
                    {tour.rating !== undefined && <span className="inline-flex items-center gap-1.5"><Star size={14} fill="currentColor" className="text-gold" />{tour.rating.toFixed(2)}</span>}
                    {tour.price !== undefined && <span>From ₹{tour.price.toLocaleString("en-IN")} / person</span>}
                  </div>
                  <Link href={`/tours/${tour.slug}`} className="mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert">
                    Explore {tour.title.split(":")[0]} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
