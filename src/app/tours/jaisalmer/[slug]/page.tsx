import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Clock3, MapPin } from "lucide-react";
import { getJaisalmerPlace, jaisalmerPlaces } from "@/lib/jaisalmer-places";
import { jaisalmerPlaceArticles } from "@/lib/jaisalmer-articles";
import { localPhoto } from "@/lib/local-images";

const photo = (id: string) => localPhoto(id);

type PlacePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return jaisalmerPlaces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PlacePageProps): Promise<Metadata> {
  const { slug } = await params;
  const place = getJaisalmerPlace(slug);

  if (!place) {
    return { title: "Jaisalmer Place" };
  }

  return {
    title: `${place.name} — Jaisalmer`,
    description: place.description,
  };
}

export default async function JaisalmerPlacePage({ params }: PlacePageProps) {
  const { slug } = await params;
  const placeIndex = jaisalmerPlaces.findIndex((place) => place.slug === slug);
  const place = getJaisalmerPlace(slug);
  const article = jaisalmerPlaceArticles[slug];

  if (!place || placeIndex === -1 || !article) {
    notFound();
  }

  const previousPlace = jaisalmerPlaces[placeIndex - 1];
  const nextPlace = jaisalmerPlaces[placeIndex + 1];

  return (
    <main className="flex-1 bg-paper">
      <section className="relative flex min-h-[510px] items-end overflow-hidden bg-desert pt-32 text-white sm:min-h-[590px]">
        <Image
          src={photo(place.image)}
          alt={place.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-14 pt-20 sm:px-8 sm:pb-16">
          <Link
            href="/tours/jaisalmer#places"
            className="mb-7 inline-flex items-center gap-2 text-xs text-white/80 transition-colors hover:text-gold"
          >
            <ArrowLeft size={15} /> All Jaisalmer places
          </Link>
          <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-gold">
            <MapPin size={14} /> Jaisalmer · {place.category}
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.02] sm:text-7xl">
            {place.name}
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            {place.description}
          </p>
        </div>
      </section>

      <section
        aria-label={`${place.name} visitor information`}
        className="border-b border-desert/10 bg-cream"
      >
        <div className="mx-auto grid max-w-[1200px] gap-5 px-6 py-6 sm:grid-cols-2 sm:px-8">
          <div className="flex items-start gap-3">
            <Clock3 size={17} className="mt-0.5 shrink-0 text-royal" />
            <p className="text-xs leading-5 text-desert/70">
              <span className="block font-semibold text-desert">
                Suggested time
              </span>
              {place.timeToAllow}
            </p>
          </div>
          <div className="flex items-start gap-3">
            <MapPin size={17} className="mt-0.5 shrink-0 text-royal" />
            <p className="text-xs leading-5 text-desert/70">
              <span className="block font-semibold text-desert">Location</span>
              Jaisalmer district, Rajasthan · Check local access and travel
              conditions before visiting.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-[1200px] gap-12 px-6 py-12 sm:px-8 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <article className="min-w-0">
          <section>
            <p className="eyebrow">{place.category} · Jaisalmer guide</p>
            <h2 className="section-title mt-3">Discover {place.name}.</h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-desert/70">
              {place.introduction}
            </p>
          </section>

          {article.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="font-display text-2xl text-desert sm:text-3xl">
                {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-sm leading-7 text-desert/70"
                >
                  {paragraph}
                </p>
              ))}
              {section.points && (
                <ul className="mt-4 space-y-3">
                  {section.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-6 text-desert/70"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {section.sources && (
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 border-t border-desert/10 pt-3">
                  {section.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-royal underline decoration-royal/30 underline-offset-4 hover:text-desert"
                      >
                        Source: {source.title}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section className="mt-12">
            <div className="mb-5 border-b border-desert/15 pb-5">
              <p className="eyebrow">What to look out for</p>
              <h2 className="mt-2 font-display text-3xl text-desert sm:text-4xl">
                Make the most of your visit.
              </h2>
            </div>
            <ul className="divide-y divide-desert/10">
              {place.highlights.map((highlight, index) => (
                <li
                  key={highlight}
                  className="grid gap-3 py-5 sm:grid-cols-[42px_1fr] sm:gap-4"
                >
                  <span className="font-display text-2xl text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm leading-6 text-desert/70">
                    {highlight}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12 bg-cream p-6 sm:p-8">
            <p className="eyebrow">Plan your visit</p>
            <h2 className="mt-2 font-display text-3xl text-desert sm:text-4xl">
              A few useful details.
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div className="border-t-2 border-gold pt-4">
                <h3 className="font-display text-xl text-desert">
                  When to go
                </h3>
                <p className="mt-2 text-sm leading-6 text-desert/65">
                  {place.bestTime}
                </p>
              </div>
              <div className="border-t-2 border-royal pt-4">
                <h3 className="font-display text-xl text-desert">
                  Before you set out
                </h3>
                <p className="mt-2 text-sm leading-6 text-desert/65">
                  {place.visitAdvice}
                </p>
              </div>
            </div>
          </section>

          <section className="mt-12 flex flex-col justify-between gap-5 border-t border-desert/15 pt-7 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Continue exploring</p>
              <p className="mt-2 text-sm text-desert/65">
                Browse the complete Jaisalmer destination guide for more places
                and travel ideas.
              </p>
            </div>
            <Link
              href="/tours/jaisalmer#places"
              className="inline-flex shrink-0 items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert"
            >
              All Jaisalmer places <ArrowUpRight size={15} />
            </Link>
          </section>
        </article>

        <aside className="space-y-7 lg:sticky lg:top-28 lg:self-start">
          <section className="relative min-h-[320px] overflow-hidden bg-desert">
            <Image
              src={photo(place.image)}
              alt={place.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 320px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="text-[9px] font-bold uppercase tracking-[.18em] text-gold">
                {place.category}
              </p>
              <p className="mt-2 font-display text-2xl">{place.name}</p>
            </div>
          </section>
          <section className="border-t border-desert/15 pt-5">
            <h2 className="font-display text-2xl text-desert">
              More places to explore
            </h2>
            <div className="mt-3 divide-y divide-desert/10">
              {[
                previousPlace,
                nextPlace,
              ].filter((relatedPlace) => relatedPlace !== undefined).map((relatedPlace) => (
                <Link
                  key={relatedPlace.slug}
                  href={`/tours/jaisalmer/${relatedPlace.slug}`}
                  className="group flex items-center justify-between gap-4 py-3 text-sm text-desert/70 transition-colors hover:text-royal"
                >
                  <span>{relatedPlace.name}</span>
                  <ArrowRight
                    size={15}
                    className="shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section className="bg-desert py-12 text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-5 px-6 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.18em] text-gold">
              Keep planning
            </p>
            <h2 className="mt-2 font-display text-3xl">
              See all Jaisalmer has to offer.
            </h2>
          </div>
          <Link
            href="/tours/jaisalmer#places"
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/50 px-5 text-[10px] font-bold uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold hover:text-desert"
          >
            Back to Jaisalmer guide <ArrowLeft size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
