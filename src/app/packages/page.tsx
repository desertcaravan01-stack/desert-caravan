import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Compass, MapPinned, Sparkles } from "lucide-react";
import PackageCarousel from "@/components/pages/PackageCarousel";
import EnquiryPanel from "@/components/pages/EnquiryPanel";
import { packageSections } from "@/lib/package-sections";

export const metadata: Metadata = {
  title: "Rajasthan Tour Packages",
  description: "Explore Rajasthan tour packages for families, couples, groups and wildlife lovers. Find a journey that fits your plans.",
};

const packageCount = packageSections.reduce((total, section) => total + section.packages.length, 0);

export default function PackagesPage() {
  return (
    <main className="flex-1 bg-paper">
      <section className="relative isolate flex min-h-[500px] items-end overflow-hidden bg-desert pt-32 text-white sm:min-h-[590px]">
        <Image
          src="/images/1000122212.jpg"
          alt="Jaisalmer Fort glowing in the evening light"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211710]/85 via-[#211710]/55 to-[#211710]/10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 hidden w-[48%] bg-[radial-gradient(ellipse_at_center,rgba(212,165,74,.16),transparent_68%)] lg:block" />
        <div className="relative mx-auto grid w-full max-w-[1200px] items-end gap-10 px-6 pb-16 pt-24 sm:px-8 sm:pb-20 lg:grid-cols-[1fr_auto]">
          <div className="max-w-3xl">
            <p className="mb-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.24em] text-gold">
              <Compass size={15} /> Curated private journeys · Rajasthan
            </p>
            <h1 className="max-w-3xl font-display text-5xl leading-[.98] sm:text-7xl lg:text-[5.5rem]">Find your way into <span className="text-gold">Rajasthan.</span></h1>
            <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
              From royal cities and desert skies to tiger country, discover a Rajasthan journey shaped around you.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="#packages" className="group inline-flex min-h-12 items-center gap-3 bg-gold px-6 text-[10px] font-bold uppercase tracking-[.15em] text-desert transition-all duration-300 hover:bg-white hover:shadow-[0_10px_35px_rgba(212,165,74,.25)]">
                Explore the collection <ArrowDown size={14} className="transition-transform group-hover:translate-y-1" />
              </Link>
              <span className="text-[10px] font-medium uppercase tracking-[.14em] text-white/65">Thoughtful routes · Local knowledge</span>
            </div>
          </div>
          <div className="hidden w-64 border border-white/20 bg-black/20 p-6 backdrop-blur-md lg:block">
            <Sparkles size={19} className="text-gold" />
            <p className="mt-5 font-display text-2xl text-white">A journey that feels like yours.</p>
            <p className="mt-3 text-xs leading-6 text-white/65">Browse {packageSections.length} collections and find inspiration for your Rajasthan escape.</p>
            <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-[9px] font-bold uppercase tracking-[.16em] text-gold">
              <MapPinned size={14} /> From cities to the Thar
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="Tour package categories" className="sticky top-[70px] z-30 border-b border-desert/10 bg-paper/95 shadow-[0_5px_20px_rgba(62,42,30,.04)] backdrop-blur-xl lg:top-[102px]">
        <div className="hide-scrollbar mx-auto flex max-w-[1200px] gap-2 overflow-x-auto px-6 py-3 sm:px-8">
          {packageSections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className="shrink-0 rounded-full border border-desert/10 px-4 py-2 text-[10px] font-semibold text-desert/70 transition-all duration-200 hover:border-royal hover:bg-royal hover:text-white">
              {section.navLabel}
            </a>
          ))}
        </div>
      </nav>

      <div className="border-b border-desert/10 bg-cream">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 px-6 py-5 sm:px-8">
          <div>
            <p className="eyebrow">A little inspiration goes a long way</p>
            <p className="mt-1 font-display text-xl text-desert sm:text-2xl">Choose a collection. Make the journey your own.</p>
          </div>
          <div className="flex items-center gap-5 text-[9px] font-bold uppercase tracking-[.14em] text-desert/55">
            <span><strong className="font-display text-2xl text-royal">{packageSections.length}</strong><span className="ml-2">collections</span></span>
            <span className="h-8 w-px bg-desert/15" />
            <span><strong className="font-display text-2xl text-royal">{packageCount}</strong><span className="ml-2">journey ideas</span></span>
          </div>
        </div>
      </div>

      <div id="packages" className="scroll-mt-36">
        <PackageCarousel sections={packageSections} />
      </div>

      <section id="enquire" className="scroll-mt-36 bg-[#f7f0e7] px-6 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-[1050px] overflow-hidden rounded-2xl bg-white shadow-[0_18px_60px_rgba(62,42,30,.12)] md:grid-cols-[1fr_390px]">
          <div className="relative flex min-h-[280px] flex-col justify-end overflow-hidden bg-desert p-7 text-white sm:p-10">
            <Image
              src="/images/WhatsApp Image 2026-10-11 at 7.42.16 PM (1).jpeg"
              alt="A shaded pavilion among Jaisalmer's historic architecture"
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="relative">
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-gold">Your Rajasthan, your way</p>
              <h2 className="mt-3 max-w-lg font-display text-4xl sm:text-5xl">Not sure which journey fits?</h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/75">Tell us what you love and when you would like to travel. Our local team can help you shape a personal itinerary.</p>
              <Link href="/tours/jaisalmer" className="mt-6 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.14em] text-gold hover:text-white">
                Explore the Jaisalmer journey <ArrowRight size={14} />
              </Link>
            </div>
          </div>
          <EnquiryPanel subject="Rajasthan tour packages" />
        </div>
      </section>
    </main>
  );
}
