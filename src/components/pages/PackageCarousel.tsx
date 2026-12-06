"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import type { PackageSection, RajasthanPackage } from "@/lib/package-sections";
import type { PackagePhoto } from "@/lib/package-image-galleries";

function PackageCard({
  item,
  index,
  sectionGallery,
}: {
  item: RajasthanPackage;
  index: number;
  sectionGallery?: PackagePhoto[];
}) {
  const href = item.href ?? "#enquire";
  const gallery = item.gallery ?? sectionGallery;
  const cover = gallery?.[0] ?? { src: item.image, alt: item.alt };

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className={`group flex h-full w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-xl bg-white shadow-[0_8px_30px_rgba(62,42,30,.08)] transition-[box-shadow,border-color] duration-300 sm:w-[47%] lg:w-[calc((100%-2rem)/3)] ${item.highlighted ? "border-2 border-red-700 shadow-[0_14px_36px_rgba(185,28,28,.14)]" : "border border-desert/[.04] hover:border-gold/40"}`}
    >
      <Link href={href} aria-label={`Explore ${item.title}`} className="relative block aspect-[1.58] overflow-hidden bg-cream">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 640px) 86vw, (max-width: 1024px) 47vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
        <span className={`absolute left-4 top-4 rounded-full border px-3 py-2 text-[9px] font-bold uppercase tracking-[.12em] shadow-sm transition-colors duration-300 ${item.highlighted ? "border-red-700 bg-red-700 text-white group-hover:border-gold group-hover:bg-gold group-hover:text-desert" : "border-white/50 bg-white/95 text-royal group-hover:border-gold group-hover:bg-gold group-hover:text-desert"}`}>
          {item.badge}
        </span>
        <span className="absolute bottom-4 right-4 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-white text-royal opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight size={18} />
        </span>
      </Link>
      {gallery && gallery.length > 1 && (
        <div
          role="group"
          aria-label={`${item.title} additional photos`}
          className="grid grid-cols-4 gap-1 px-2 pt-2"
        >
          {gallery.slice(1).map((photo) => (
            <div key={photo.src} className="relative h-14 overflow-hidden bg-cream">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 20vw, 10vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-royal">
          <MapPin size={13} /> {item.location}
        </p>
        <h3 className="mt-3 font-display text-[1.65rem] leading-tight text-desert transition-colors duration-300 group-hover:text-royal">{item.title}</h3>
        <p className="mt-3 flex-1 text-xs leading-6 text-desert/65">{item.description}</p>
        <div className="mt-5 flex items-end justify-between gap-3 border-t border-desert/10 pt-4">
          <div>
            <p className="text-[9px] uppercase tracking-[.12em] text-desert/50">{item.price.startsWith("From") ? "Starting price" : "Personalised itinerary"}</p>
            <p className="mt-1 text-sm font-bold text-desert">{item.price}</p>
          </div>
          <Link
            href={item.href ?? "#enquire"}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md border border-royal px-3 text-[9px] font-bold uppercase tracking-[.1em] text-royal transition-all duration-200 hover:bg-royal hover:text-white hover:shadow-md"
          >
            {item.href ? "View journey" : "Enquire"} <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function PackageSectionCarousel({ section, index, total }: { section: PackageSection; index: number; total: number }) {
  const trackRef = useRef<HTMLDivElement>(null);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("article");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    const distance = card ? card.offsetWidth + gap : track.clientWidth;
    track.scrollBy({ left: distance * direction, behavior: "smooth" });
  };

  return (
    <section id={section.id} aria-labelledby={`${section.id}-title`} className={`scroll-mt-36 border-b border-desert/5 py-14 sm:py-20 ${index % 2 === 1 ? "bg-[#f7f0e7]" : "bg-paper"}`}>
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="mb-7 flex items-end justify-between gap-5 sm:mb-9">
          <div className="flex max-w-3xl items-start gap-4 sm:gap-6">
            <span aria-hidden="true" className="hidden font-display text-5xl leading-none text-gold/70 sm:block">{String(index + 1).padStart(2, "0")}</span>
            <div>
            <p className="eyebrow">{section.eyebrow}</p>
            <h2 id={`${section.id}-title`} className="section-title mt-3 text-[clamp(1.8rem,3.4vw,3rem)] transition-colors">
              {section.title}
            </h2>
            <p className="mt-3 max-w-2xl text-xs leading-6 text-desert/60 sm:text-sm">{section.description}</p>
            </div>
          </div>
          <span className="mb-1 hidden shrink-0 text-[9px] font-bold uppercase tracking-[.14em] text-desert/40 sm:block">{section.packages.length} journeys</span>
        </div>

        <div className="relative">
          <div
            ref={trackRef}
            role="region"
            aria-label={`${section.title} carousel`}
            tabIndex={0}
            className="hide-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-royal"
          >
            {section.packages.map((item, index) => (
              <PackageCard
                key={item.title}
                item={item}
                index={index}
                sectionGallery={section.gallery}
              />
            ))}
          </div>
          <motion.button
            type="button"
            onClick={() => move(-1)}
            aria-label={`Previous ${section.navLabel} packages`}
            whileHover={{ scale: 1.08, x: -2 }}
            whileTap={{ scale: 0.94 }}
            className="absolute left-0 top-1/2 z-20 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-desert/15 bg-white text-desert shadow-[0_8px_24px_rgba(62,42,30,.16)] transition-colors hover:border-royal hover:bg-royal hover:text-white sm:h-12 sm:w-12"
          >
            <ArrowLeft size={17} />
          </motion.button>
          <motion.button
            type="button"
            onClick={() => move(1)}
            aria-label={`Next ${section.navLabel} packages`}
            whileHover={{ scale: 1.08, x: 2 }}
            whileTap={{ scale: 0.94 }}
            className="absolute right-0 top-1/2 z-20 grid h-11 w-11 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-desert/15 bg-white text-desert shadow-[0_8px_24px_rgba(62,42,30,.16)] transition-colors hover:border-royal hover:bg-royal hover:text-white sm:h-12 sm:w-12"
          >
            <ArrowRight size={17} />
          </motion.button>
        </div>
        <div className="mt-1 flex items-center justify-between text-[9px] font-semibold uppercase tracking-[.14em] text-desert/40">
          <p className="sm:hidden">Swipe to explore</p>
          <p className="ml-auto">{String(index + 1).padStart(2, "0")} <span className="mx-1 text-gold">/</span> {String(total).padStart(2, "0")}</p>
        </div>
      </div>
    </section>
  );
}

export default function PackageCarousel({ sections }: { sections: PackageSection[] }) {
  return (
    <div>
      {sections.map((section, index) => (
        <PackageSectionCarousel key={section.id} section={section} index={index} total={sections.length} />
      ))}
    </div>
  );
}
