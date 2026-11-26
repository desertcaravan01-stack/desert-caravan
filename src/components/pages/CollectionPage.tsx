import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, Plane, TrainFront } from "lucide-react";

export type CollectionItem = {
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  href: string;
};

type CollectionPageProps = {
  title: string;
  eyebrow: string;
  description: string;
  heroImage: string;
  items: CollectionItem[];
  overview?: { title: string; paragraphs: string[] };
};

export default function CollectionPage({ title, eyebrow, description, heroImage, items, overview }: CollectionPageProps) {
  return (
    <main className="flex-1">
      <section className="relative flex min-h-[560px] items-end overflow-hidden bg-desert pt-32 sm:min-h-[660px]">
        <Image src={heroImage} alt="Amber Fort, one of Rajasthan's historic landmarks" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211710]/80 via-[#211710]/45 to-[#211710]/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#211710]/40 to-transparent" />
        <div className="relative mx-auto w-full max-w-[1200px] px-6 pb-16 pt-20 text-white sm:px-8 sm:pb-20">
          <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-gold"><span className="h-px w-9 bg-gold" />{eyebrow}</p>
          <h1 className="max-w-4xl font-display text-5xl leading-[.98] sm:text-7xl lg:text-8xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">{description}</p>
          <Link href="#guide-index" className="mt-8 inline-flex min-h-12 items-center gap-3 bg-gold px-6 text-[10px] font-bold uppercase tracking-[.15em] text-desert transition hover:bg-white">
            Explore the field guide <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <section aria-label="Ways to arrive in Rajasthan" className="border-b border-desert/10 bg-paper">
        <div className="mx-auto grid max-w-[1200px] divide-y divide-desert/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8">
          {[
            { Icon: Plane, title: "Arrive by air", text: "Jaipur, Jodhpur or Udaipur may fit your route." },
            { Icon: TrainFront, title: "Connect by rail", text: "Rail links bring major cities within reach." },
            { Icon: CarFront, title: "Travel by road", text: "Allow time for the distances between places." },
          ].map(({ Icon, title, text }) => (
            <Link key={title} href="/rajasthan/how-to-reach-rajasthan" className="group flex items-center gap-4 py-5 sm:px-6 sm:py-7">
              <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/60 text-royal"><Icon size={20} strokeWidth={1.5} /></span>
              <span><span className="block font-display text-xl text-desert">{title}</span><span className="mt-1 block text-xs text-desert/60">{text}</span></span>
              <ArrowUpRight size={15} className="ml-auto shrink-0 text-royal transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </section>

      {overview && <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto grid max-w-[1200px] gap-6 px-6 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow">Getting to know the state</p>
            <h2 id="rajasthan-overview-title" className="section-title mt-4">{overview.title}</h2>
          </div>
          <div className="space-y-5">
            {overview.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-7 text-desert/70">{paragraph}</p>)}
          </div>
        </div>
      </section>}

      <section id="guide-index" className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-10 grid gap-5 sm:mb-14 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="eyebrow">Read before you go</p>
              <h2 className="section-title mt-4 max-w-2xl">The details that make a trip your own.</h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-desert/60">Start with the practicalities, then explore the places, people and seasonal traditions that shape the state.</p>
          </div>
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article key={item.href} className="group">
                <Link href={item.href} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-desert/10">
                    <Image src={item.image} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />
                    <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center rounded-full bg-paper text-royal transition-transform group-hover:rotate-45"><ArrowUpRight size={18} /></span>
                  </div>
                  <p className="mt-5 text-[9px] font-bold uppercase tracking-[.18em] text-royal">{item.eyebrow}</p>
                  <h3 className="mt-2 font-display text-3xl leading-tight text-desert">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-desert/65">{item.description}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-desert px-6 py-14 text-white sm:px-8 sm:py-16">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-gold">Keep planning</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">Ready to shape your route?</h2>
          </div>
          <Link href="/packages" className="inline-flex min-h-12 items-center justify-center gap-3 self-start border border-gold px-6 text-[10px] font-bold uppercase tracking-[.15em] text-white transition hover:bg-gold hover:text-desert sm:self-auto">
            Browse tour packages <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </main>
  );
}