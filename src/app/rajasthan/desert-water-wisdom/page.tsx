import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, Droplets, Landmark, Sprout, Waves } from "lucide-react";

const waterSystems = [
  {
    number: "01",
    label: "Catch & store",
    title: "Kunds, kundis & tankas",
    Icon: Droplets,
    description: "Covered underground stores collect rainwater from a prepared catchment. In dry country, protecting a small supply from heat and dust is as important as gathering it.",
  },
  {
    number: "02",
    label: "Reach groundwater",
    title: "Baoris & stepwells",
    Icon: Landmark,
    description: "Steps descend towards the water, making access possible as levels change. Their shaded landings also made these carefully built places part of everyday community life.",
  },
  {
    number: "03",
    label: "Hold the runoff",
    title: "Nadis & johads",
    Icon: Waves,
    description: "Village ponds and small earthen reservoirs gather seasonal runoff. Their usefulness depends on the local catchment and continued care of the water body and its banks.",
  },
  {
    number: "04",
    label: "Grow with the rain",
    title: "Khadins",
    Icon: Sprout,
    description: "An earthen bund slows monsoon water across a field so moisture can soak into the soil and support cultivation after the rain has passed.",
  },
];

export const metadata: Metadata = {
  title: "Desert Water Wisdom",
  description: "Explore Rajasthan's traditional water conservation systems: kunds, tankas, stepwells, village ponds and khadins.",
};

export default function DesertWaterWisdomPage() {
  return (
    <main className="flex-1 bg-paper">
      <section className="relative flex min-h-[650px] items-center overflow-hidden bg-desert pt-28 text-white sm:min-h-[740px]">
        <Image
          src="/images/lake/Screenshot%202026-10-23%20003128.png"
          alt="A historic sandstone gateway opening onto a water reservoir in Rajasthan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211812]/85 via-[#211812]/55 to-[#211812]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211812]/60 via-transparent to-[#211812]/15" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-24 pt-16 sm:px-8 sm:pb-32">
          <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.24em] text-gold">
            <span className="h-px w-9 bg-gold" /> A field story from Rajasthan
          </p>
          <h1 className="mt-7 max-w-4xl font-display text-6xl leading-[.94] sm:text-8xl lg:text-[108px]">
            Desert Water
            <span className="block italic text-gold">Wisdom</span>
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">
            The traditional water conservation systems of Rajasthan — and the generations of local knowledge that made life possible in a land of little rain.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="#water-systems" className="inline-flex min-h-12 items-center gap-3 bg-gold px-6 text-[10px] font-bold uppercase tracking-[.14em] text-desert transition-colors hover:bg-white">
              Explore the systems <ArrowDown size={15} />
            </Link>
            <Link href="/tours/jaisalmer" className="inline-flex min-h-12 items-center gap-3 border border-white/45 px-6 text-[10px] font-bold uppercase tracking-[.14em] text-white transition-colors hover:border-gold hover:text-gold">
              Find it in Jaisalmer <ArrowUpRight size={15} />
            </Link>
          </div>
          <div className="absolute bottom-7 left-6 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[.18em] text-white/65 sm:bottom-9 sm:left-8">
            <span className="h-px w-8 bg-gold" /> Catch the rain · Share the water · Care for the source
          </div>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-6 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="eyebrow">A landscape shaped by water</p>
            <h2 className="section-title mt-4 max-w-xl">When rain is precious, knowledge becomes an inheritance.</h2>
          </div>
          <div className="max-w-2xl">
            <p className="text-sm leading-8 text-desert/70">
              Rajasthan&apos;s dry regions receive rain unevenly. Communities learned to read the slope of the land, guide brief monsoon showers and keep water close to the homes and fields that needed it. The result was not one single solution, but a family of systems built for different places and purposes.
            </p>
            <p className="mt-5 text-sm leading-8 text-desert/70">
              A covered tanka stores rainwater; a nadi gathers runoff; a khadin holds water on cultivated land. These structures are not interchangeable. Their names and forms vary by region, reflecting the close relationship between local rainfall, soil and community life.
            </p>
            <div className="mt-8 grid grid-cols-3 border-y border-desert/15 py-5">
              {[
                ["Catch", "Guide rain from the land"],
                ["Store", "Keep water for dry days"],
                ["Share", "Maintain it together"],
              ].map(([title, detail]) => (
                <div key={title} className="pr-3 sm:pr-5">
                  <p className="font-display text-xl text-royal sm:text-2xl">{title}</p>
                  <p className="mt-1 text-[10px] leading-5 text-desert/55 sm:text-xs">{detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="water-systems" className="scroll-mt-24 bg-[#f5eee4] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-12 flex flex-col justify-between gap-5 border-b border-desert/15 pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Four ways to live with little rain</p>
              <h2 className="section-title mt-4 max-w-2xl">Different places. Different water wisdom.</h2>
            </div>
            <p className="max-w-sm text-xs leading-6 text-desert/60">
              Each structure answers a different question: where does rain fall, where does it flow, and what must it sustain?
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {waterSystems.map(({ number, label, title, Icon, description }) => (
              <article key={title} className="group flex min-h-[310px] flex-col border border-desert/10 bg-paper p-6 transition-colors hover:border-gold/70 sm:p-7">
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center bg-cream text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                    <Icon size={23} strokeWidth={1.4} />
                  </span>
                  <span className="font-display text-3xl text-desert/25">{number}</span>
                </div>
                <p className="mt-8 text-[9px] font-bold uppercase tracking-[.17em] text-royal">{label}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight text-desert">{title}</h3>
                <p className="mt-3 text-xs leading-6 text-desert/65">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-desert py-20 text-white sm:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 sm:px-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-gold">A closer look · Khadin</p>
            <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">Let the rain stay with the soil.</h2>
            <p className="mt-5 text-sm leading-7 text-white/70">
              A khadin uses a simple idea with lasting value: slow the rain where it falls. An earthen embankment, or bund, holds monsoon runoff on gently sloping land. Water has time to soak in, leaving soil moisture that can help sustain crops after the skies clear.
            </p>
            <p className="mt-4 text-sm leading-7 text-white/70">
              It is a system shaped by its terrain and cared for over time. The bund, the field and the catchment work together; the land itself becomes part of the reservoir.
            </p>
          </div>
          <figure className="bg-paper p-4 shadow-[0_20px_60px_rgba(0,0,0,.2)] sm:p-7">
            <Image
              src="/images/ran%20water/Khadins-img.jpg"
              alt="Diagram of a khadin bund holding monsoon runoff over cultivated land"
              width={450}
              height={140}
              className="h-auto w-full"
            />
            <figcaption className="mt-4 border-t border-desert/10 pt-3 text-xs leading-5 text-desert/60">
              A khadin slows runoff so moisture can settle into the cultivated land.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 sm:px-8 lg:grid-cols-[1fr_.85fr] lg:gap-16">
          <div className="relative min-h-[340px] overflow-hidden sm:min-h-[460px]">
            <Image
              src="/images/lake/1000122263.jpg"
              alt="Historic sandstone pavilion reflected in a Rajasthan reservoir"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <span className="absolute bottom-4 left-4 bg-paper/95 px-4 py-2 text-[9px] font-bold uppercase tracking-[.15em] text-desert">
              Water is also a shared place
            </span>
          </div>
          <div>
            <p className="eyebrow">More than a source</p>
            <h2 className="section-title mt-4">Water brought communities together.</h2>
            <p className="mt-5 text-sm leading-7 text-desert/70">
              Reservoirs, wells and stepwells were part of daily life as well as feats of design. They shaped how people gathered, worked and moved through a settlement. Their story is not only about storing water; it is also about access, shared responsibility and care.
            </p>
            <p className="mt-4 text-sm leading-7 text-desert/70">
              Around Jaisalmer, historic water places such as Gadisar Lake, Bada Bagh and Amar Sagar offer a glimpse of this relationship between settlement and scarce water. Conditions and access differ from site to site, so check locally before visiting.
            </p>
            <Link href="/tours/jaisalmer" className="mt-7 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-royal transition-colors hover:text-desert">
              Explore Jaisalmer&apos;s water heritage <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-24">
        <div className="mx-auto max-w-[900px] px-6 text-center sm:px-8">
          <p className="eyebrow">A living lesson in conservation</p>
          <h2 className="section-title mt-4">Collecting water is only the beginning.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-desert/65">
            Traditional systems worked because they were understood, maintained and shared. Their enduring lesson is to care for the catchment as well as the water, use what is needed thoughtfully and keep community knowledge alive.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-xs leading-6 text-desert/55">
            When visiting a water site, respect its local and religious significance. Follow access guidance, do not enter wells or fragile structures, and leave the place as you found it.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/tours/jaisalmer" className="inline-flex min-h-12 items-center gap-2 bg-royal px-6 text-[10px] font-bold uppercase tracking-[.14em] text-white transition-colors hover:bg-desert">
              Discover Jaisalmer <ArrowUpRight size={14} />
            </Link>
            <Link href="/rajasthan" className="inline-flex min-h-12 items-center gap-2 border border-desert/25 px-6 text-[10px] font-bold uppercase tracking-[.14em] text-desert transition-colors hover:border-royal hover:text-royal">
              More Rajasthan guides <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
