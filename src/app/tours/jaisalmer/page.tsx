import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  ShoppingBag,
  Sun,
  Utensils,
} from "lucide-react";
import { jaisalmerPlaces } from "@/lib/jaisalmer-places";
import { localPhoto } from "@/lib/local-images";

const photo = (id: string) => localPhoto(id);

const jaisalmerExperienceCards = [
  {
    slug: "desert-safari",
    eyebrow: "Adventure in Jaisalmer",
    title: "Desert Safari & Adventure",
    summary:
      "Discover jeep safaris, camel rides, quad biking and off-road desert exploration in the Thar.",
  },
  {
    slug: "desert-caravan",
    eyebrow: "A journey through desert life",
    title: "Camel Caravan in the Thar",
    summary:
      "A day-long camel journey with desert exploration, local meals, sunset refreshments and optional cultural experiences.",
  },
  {
    slug: "desert-trekking",
    eyebrow: "Explore the dunes on foot",
    title: "Desert Trekking",
    summary:
      "Choose a guided walk, extended sunset trek or overnight camping journey through the Thar.",
  },
  {
    slug: "desert-rural-life",
    eyebrow: "Authentic village experience",
    title: "Desert Rural Life",
    summary:
      "Meet the crafts, homes, customs and everyday traditions of rural communities in the Thar.",
  },
  {
    slug: "desert-water-wisdom",
    eyebrow: "Heritage & knowledge",
    title: "Desert Water Wisdom",
    summary:
      "Learn how water harvesting, reservoirs and community knowledge support life in a dry landscape.",
  },
  {
    slug: "stargazing",
    eyebrow: "A night under the stars",
    title: "Stargazing in the Thar Desert",
    summary:
      "Choose a quiet stargazing evening on its own or combine it with a safari, caravan or dinner.",
  },
  {
    slug: "destination-wedding",
    eyebrow: "Celebrate in the Golden Desert",
    title: "Destination Wedding in Jaisalmer",
    summary:
      "Explore wedding venues, guest stays, Rajasthani décor, catering and desert experiences through available partners.",
  },
  {
    slug: "architecture",
    eyebrow: "The art of the Golden City",
    title: "Architecture of Jaisalmer",
    summary:
      "Explore golden sandstone, merchant havelis and architecture shaped by trade and desert life.",
  },
  {
    slug: "arts-culture",
    eyebrow: "The living heritage of Rajasthan",
    title: "Arts & Culture of Jaisalmer",
    summary:
      "Discover folk music, traditional dance, colourful handicrafts, customs and desert-community heritage.",
  },
  {
    slug: "local-food",
    eyebrow: "Traditional flavours of Rajasthan",
    title: "Local Food in Jaisalmer",
    summary:
      "Explore regional dishes, desert ingredients, market snacks and traditional Rajasthani meals.",
  },
];

export const metadata: Metadata = {
  title: "Jaisalmer Travel Guide: Places, Desert Experiences & Food",
  description:
    "Plan a Jaisalmer trip with a complete guide to the Golden Fort, havelis, temples, desert dunes, historic sites, local food and markets.",
};

export default function JaisalmerTourPage() {
  return (
    <main className="flex-1">
      <section className="relative flex min-h-[620px] items-end overflow-hidden bg-desert pt-32 text-white sm:min-h-[700px]">
        <Image
          src={photo("photo-1509316785289-025f5b846b35")}
          alt="Sunset over the Thar Desert near Jaisalmer"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-black/5" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-16 pt-24 sm:px-8 sm:pb-20">
          <Link
            href="/tours"
            className="mb-7 inline-flex items-center gap-2 text-xs text-white/75 transition-colors hover:text-gold"
          >
            <ArrowLeft size={15} /> All Rajasthan tour pages
          </Link>
          <p className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-gold">
            <MapPin size={14} /> The Golden City · Rajasthan
          </p>
          <h1 className="max-w-4xl font-display text-6xl leading-[.98] sm:text-7xl">
            Jaisalmer, carved in gold.
          </h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
            Walk a living fort, trace the artistry of merchant havelis, discover
            desert history and watch the sun set over the Thar. Start here to
            plan the whole Jaisalmer journey.
          </p>
          <a
            href="#places"
            className="mt-9 inline-flex min-h-12 items-center gap-3 border border-white/50 px-5 text-[10px] font-bold uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold hover:text-desert"
          >
            Explore all {jaisalmerPlaces.length} places <ArrowDown size={15} />
          </a>
        </div>
        <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-[9px] font-semibold uppercase tracking-[.18em] text-white/75 lg:flex">
          <span>Fort · Culture · Desert</span>
          <span className="h-px w-10 bg-gold" />
        </div>
      </section>

      <section aria-label="Jaisalmer quick facts" className="border-b border-desert/10 bg-cream">
        <div className="mx-auto grid max-w-[1200px] gap-5 px-6 py-7 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {[
            ["01", "Best season", "October to March is popular for comfortable sightseeing."],
            ["02", "Suggested stay", "Allow 2–3 days for the city and nearby desert."],
            ["03", "City pace", "Walk the fort and old city; arrange transport for outlying sites."],
            ["04", "Travel style", "Heritage, desert landscapes, food and living culture."],
          ].map(([number, title, detail]) => (
            <div key={number} className="flex gap-3">
              <span className="font-display text-2xl text-gold">{number}</span>
              <p className="text-xs leading-5 text-desert/70">
                <span className="block font-semibold text-desert">{title}</span>
                {detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <div>
            <p className="eyebrow">The story of Sonar Quila</p>
            <h2 className="section-title mt-3">A fort that is still a city.</h2>
            <p className="mt-5 text-sm leading-7 text-desert/70">
              Founded by Rawal Jaisal in 1156, Jaisalmer Fort rises above the
              desert in honey-gold sandstone. Its walls hold a living
              neighbourhood of homes, temples, shops and cafés—not just a
              monument to walk through.
            </p>
            <p className="mt-4 text-sm leading-7 text-desert/70">
              Jaisalmer grew around historic overland trade routes. Merchants
              and camel caravans carried goods across the desert, and the
              prosperity of that trade helped shape the city&apos;s carved
              havelis and distinctive architecture.
            </p>
            <p className="mt-4 text-sm leading-7 text-desert/70">
              Give the fort time beyond its ramparts: notice the stonework,
              explore its lanes respectfully and look for the viewpoints that
              open over the old city.
            </p>
            <a
              href="#plan"
              className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert"
            >
              Plan your visit <ArrowRight size={14} />
            </a>
          </div>
          <div className="relative min-h-[340px] overflow-hidden bg-cream sm:min-h-[480px]">
            <Image
              src={photo("photo-1477587458883-47145ed94245")}
              alt="Golden Jaisalmer architecture in the warm desert light"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-6 pt-20 text-white">
              <p className="text-[9px] font-bold uppercase tracking-[.2em] text-gold">
                1156 · Founded by Rawal Jaisal
              </p>
              <p className="mt-2 font-display text-3xl">The Golden Fort</p>
            </div>
          </div>
        </div>
      </section>

      <section id="places" className="scroll-mt-24 bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-10 grid gap-6 border-b border-desert/15 pb-8 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="eyebrow">Places & things to see</p>
              <h2 className="section-title mt-3">Ways into Jaisalmer.</h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-desert/65">
                Start in the old city, then choose a few stops beyond it. The
                border-region temples, memorials and pilgrimage sites need
                advance planning and more time on the road.
              </p>
            </div>
            <span className="font-display text-5xl text-gold">
              {jaisalmerPlaces.length}
              <span className="ml-2 text-base text-desert/50">stops</span>
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jaisalmerPlaces.map((place, index) => (
              <Link
                href={`/tours/jaisalmer/${place.slug}`}
                aria-label={`Explore ${place.name}`}
                key={place.name}
                className="group overflow-hidden bg-white shadow-[0_8px_35px_rgba(62,42,30,.07)] transition-shadow hover:shadow-[0_14px_42px_rgba(62,42,30,.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
              >
                <div className="relative aspect-[1.55] overflow-hidden bg-desert">
                  <Image
                    src={photo(place.image)}
                    alt={place.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 bg-paper px-3 py-2 text-[9px] font-bold uppercase tracking-[.14em] text-royal">
                    {place.category}
                  </span>
                  <span className="absolute bottom-4 right-4 font-display text-3xl text-white/80">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={18}
                    className="absolute right-4 top-4 text-white transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-2xl text-desert">
                    {place.name}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-desert/65">
                    {place.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-8 border-t border-desert/15 pt-5 text-xs leading-6 text-desert/60">
            Opening hours, entry rules, temple access and desert activities can
            change. Confirm local conditions before travelling, especially for
            remote or security-sensitive areas.
          </p>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow">Built for the desert · Alive with tradition</p>
            <h2 className="section-title mt-3">Read the city in its details.</h2>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <article className="border-t-2 border-gold bg-cream p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-royal">
                Architecture
              </p>
              <h3 className="mt-3 font-display text-3xl text-desert">
                Golden stone, ingenious living.
              </h3>
              <p className="mt-4 text-sm leading-7 text-desert/65">
                Local sandstone, carved jharokhas, shaded spaces, courtyards
                and traditional homes tell a story of craftsmanship shaped by
                trade and a hot, dry climate. Look beyond the famous fort and
                havelis to notice how the old city itself was built.
              </p>
              <Link
                href="/tours/jaisalmer/experiences/architecture"
                className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert"
              >
                Explore architecture <ArrowRight size={14} />
              </Link>
            </article>
            <article className="border-t-2 border-royal bg-cream p-6 sm:p-8">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-royal">
                Living culture
              </p>
              <h3 className="mt-3 font-display text-3xl text-desert">
                Stories, skills & desert life.
              </h3>
              <p className="mt-4 text-sm leading-7 text-desert/65">
                Folk melodies, dance, regional clothing and crafts carry
                traditions across generations. A locally hosted village walk
                or cultural evening can offer a closer look; ask permission
                before photographing people and their homes.
              </p>
              <Link
                href="/tours/jaisalmer/experiences/arts-culture"
                className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert"
              >
                Explore arts & culture <ArrowRight size={14} />
              </Link>
            </article>
          </div>
          <div className="mt-8 border-l-2 border-gold pl-5">
            <h3 className="font-display text-2xl text-desert">
              Choose a desert experience that fits your pace.
            </h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {[
                {
                  name: "Short & simple",
                  detail:
                    "A shorter camel ride or guided walk, with time to enjoy the dunes at an easy pace.",
                },
                {
                  name: "Sunset outing",
                  detail:
                    "A longer desert route with sunset views and tea or snacks, where included in the selected arrangement.",
                },
                {
                  name: "Extended evening",
                  detail:
                    "Ask about longer camel-caravan or trekking options with dinner, camping or stargazing; inclusions vary.",
                },
              ].map((option) => (
                <article key={option.name} className="border-t border-desert/15 pt-4">
                  <h4 className="font-display text-xl text-desert">
                    {option.name}
                  </h4>
                  <p className="mt-2 text-xs leading-6 text-desert/65">
                    {option.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experiences" className="scroll-mt-24 bg-desert py-16 text-white sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-9 max-w-2xl">
            <p className="eyebrow !text-gold">Experiences & special interests</p>
            <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
              Explore more than the landmarks.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70">
              Read the detailed guides for desert adventures, local culture,
              heritage, food and special occasions. Confirm availability,
              inclusions and arrangements before booking.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jaisalmerExperienceCards.map((experience) => (
              <Link
                key={experience.slug}
                href={`/tours/jaisalmer/experiences/${experience.slug}`}
                className="group border border-white/15 bg-white/[.04] p-6 transition-colors hover:border-gold/70 hover:bg-white/[.08] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <p className="text-[9px] font-bold uppercase tracking-[.18em] text-gold">
                  {experience.eyebrow}
                </p>
                <h3 className="mt-3 flex items-center justify-between gap-3 font-display text-2xl">
                  {experience.title}
                  <ArrowUpRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </h3>
                <p className="mt-3 text-xs leading-6 text-white/70">
                  {experience.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 sm:px-8 lg:grid-cols-2">
          <article className="bg-cream p-6 sm:p-9">
            <div className="flex items-center gap-3 text-royal">
              <Utensils size={19} />
              <p className="eyebrow">A taste of the desert</p>
            </div>
            <h2 className="mt-3 font-display text-3xl text-desert sm:text-4xl">
              Eat your way through Rajasthan.
            </h2>
            <p className="mt-4 text-sm leading-7 text-desert/65">
              Jaisalmer&apos;s food reflects life in a dry climate: bold spices,
              grains, lentils and ingredients that keep well. Look out for
              regional favourites such as ker sangri and gatte ki sabzi, along
              with local snacks and traditional thalis.
            </p>
            <Link
              href="/tours/jaisalmer/experiences/local-food"
              className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert"
            >
              Read the complete food guide <ArrowRight size={14} />
            </Link>
            <ul className="mt-5 space-y-3 text-sm text-desert/70">
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Ask about spice levels and confirm ingredients if you have
                dietary needs.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Choose busy food spots with good food-handling practices.
              </li>
            </ul>
          </article>
          <article className="relative isolate overflow-hidden bg-desert p-6 text-white sm:p-9">
            <Image
              src={photo("photo-1602643163983-ed0babc39797")}
              alt="Traditional Rajasthani crafts and architecture"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="absolute inset-0 -z-10 object-cover opacity-20"
            />
            <div className="flex items-center gap-3 text-gold">
              <ShoppingBag size={19} />
              <p className="text-[10px] font-bold uppercase tracking-[.2em]">
                Old-city markets
              </p>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Find a little piece of Jaisalmer.
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/75">
              Explore Sadar Bazaar, Manak Chowk and Bhatia Bazaar for colourful
              textiles, mirror-work, jewellery, puppets, leather goods and
              handmade souvenirs. The market lanes are part of everyday life,
              so browse respectfully and ask before photographing people.
            </p>
            <p className="mt-5 border-t border-white/20 pt-4 text-xs leading-6 text-white/65">
              Allow 1–2 hours to browse, compare prices and ask about materials
              and craftsmanship.
            </p>
            <Link
              href="/tours/jaisalmer/jaisalmer-city-markets"
              className="mt-4 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-gold transition-colors hover:text-white"
            >
              Read the complete market guide <ArrowRight size={14} />
            </Link>
          </article>
        </div>
      </section>

      <section id="plan" className="scroll-mt-24 bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Plan your visit</p>
            <h2 className="section-title mt-3">A little planning goes a long way.</h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
            <div className="space-y-5">
              {[
                {
                  day: "Day 01",
                  title: "The living fort & old city",
                  detail:
                    "Explore Jaisalmer Fort and its Jain temples, then visit Patwon Ki Haveli and Nathmal Ki Haveli. Leave time for the old-city lanes and market.",
                },
                {
                  day: "Day 02",
                  title: "Water heritage & desert sunset",
                  detail:
                    "Visit Gadisar Lake and choose nearby heritage stops such as Bada Bagh, Kuldhara or Khaba Fort. Head to Sam or Khuri for a desert evening.",
                },
                {
                  day: "Day 03",
                  title: "Choose your regional excursion",
                  detail:
                    "Pick a museum visit, a pilgrimage or a longer desert route. Tanot, Longewala and Ramdevra are far from the city, so plan travel time and access in advance.",
                },
              ].map((item) => (
                <article
                  key={item.day}
                  className="grid gap-2 border-t border-desert/15 pt-5 sm:grid-cols-[90px_1fr] sm:gap-5"
                >
                  <span className="text-[10px] font-bold uppercase tracking-[.16em] text-royal">
                    {item.day}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl text-desert">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-desert/65">
                      {item.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>
            <aside className="bg-white p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Sun size={20} className="text-gold" />
                <h3 className="font-display text-2xl text-desert">
                  Before you set out
                </h3>
              </div>
              <ul className="mt-5 space-y-4 text-sm leading-6 text-desert/65">
                <li>
                  October to March is generally popular for sightseeing. Early
                  mornings and late afternoons are more comfortable for walks.
                </li>
                <li>
                  Wear comfortable shoes for the fort&apos;s narrow lanes and
                  uneven surfaces; carry water and sun protection.
                </li>
                <li>
                  Check current opening hours, entry fees, temple rules,
                  photography restrictions and road conditions.
                </li>
                <li>
                  Border areas and the Pokhran Test Range have security
                  restrictions. Follow official instructions and never enter
                  restricted locations.
                </li>
                <li>
                  Dress respectfully at places of worship and ask before
                  photographing residents, shopkeepers or local families.
                </li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-desert py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 sm:px-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-gold">
              Celebrations in the Golden City
            </p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl sm:text-4xl">
              Make Jaisalmer the setting for your celebration.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70">
              Heritage stays and desert scenery can set the mood for a
              destination wedding. Enquire about venues, guest accommodation,
              Rajasthani décor, catering, folk performances, photography and
              transport through available partners. Options and inclusions
              depend on dates, venue and budget.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/50 px-6 text-[10px] font-bold uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold hover:text-desert"
          >
            Enquire about celebrations <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>

      <section className="bg-paper py-16 sm:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 px-6 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">Make it your Rajasthan journey</p>
            <h2 className="mt-3 max-w-2xl font-display text-3xl text-desert sm:text-4xl">
              Discover the Golden City at your own pace.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-desert/65">
              Ask about local transport, accommodation and tour options through
              available service partners.
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-royal px-6 text-[10px] font-bold uppercase tracking-[.14em] text-white transition-colors hover:bg-desert"
          >
            Plan your visit <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}
