"use client";

import { useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Compass, HeartHandshake, Landmark, Leaf, MapPin, Star, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedButton from "@/components/ui/AnimatedButton";
import { jaisalmerPackageSection, mountAbuPackageSection, type RajasthanPackage } from "@/lib/package-sections";
import { localPhoto } from "@/lib/local-images";
import type { BlogPost, Testimonial } from "@/types";

const reveal = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };
const packageTierOrder = { Economy: 0, Standard: 1, Premium: 2, Custom: 3 };

export function WelcomeSection() {
  return <section id="welcome" className="overflow-hidden bg-paper py-24 sm:py-32"><div className="mx-auto grid max-w-[1200px] items-center gap-14 px-6 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} transition={{ staggerChildren: .12 }} className="relative mx-auto w-full max-w-[480px]">
      <motion.div variants={reveal} className="relative h-[440px] sm:h-[520px]"><Image src={localPhoto("photo-1477587458883-47145ed94245")} alt="Golden sandstone rooftops of Jaisalmer" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover" /></motion.div>
      <motion.div variants={reveal} className="absolute -bottom-7 -right-3 w-[48%] border-[8px] border-paper sm:-right-10"><div className="relative h-44 sm:h-52"><Image src={localPhoto("photo-1567157577867-05ccb1388e66")} alt="Historic sandstone water reservoir in Jaisalmer" fill sizes="(max-width: 640px) 45vw, 22vw" className="object-cover" /></div></motion.div>
      <span className="absolute -left-5 top-8 -z-0 h-24 w-24 border border-gold/50" />
    </motion.div>
    <div className="pt-5 lg:pl-3"><motion.p initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="eyebrow">A welcome from Rajasthan</motion.p><motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: .1 }} className="section-title mt-5 max-w-xl">More than a route between forts and palaces.</motion.h2><motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: .2 }} className="mt-7 max-w-xl text-sm leading-8 text-desert/65">From choosing the right arrival city to travelling thoughtfully through villages, temples and desert country, the best Rajasthan journey starts with a little local context. Come for the architecture; make time for the living culture around it.</motion.p><div className="mt-8 flex items-center gap-5"><AnimatedButton href="/rajasthan">Meet Rajasthan <ArrowUpRight size={15} /></AnimatedButton><span className="font-display text-lg italic text-desert/55">Padharo Mhare Des</span></div></div>
  </div></section>;
}

export function WhyChooseUs() {
  const reasons = [
    { Icon: HeartHandshake, title: "People before itineraries", text: "Local hosts and guides who share their home, not just their script." },
    { Icon: Compass, title: "Made around you", text: "Private journeys shaped around your pace, interests and kind of curious." },
    { Icon: Leaf, title: "Travel with care", text: "Thoughtful stays and local partnerships that keep value in the places you visit." },
    { Icon: Landmark, title: "We know the details", text: "Two decades on these roads means knowing when to turn, and when to linger." },
  ];
  return <section className="bg-cream py-20 sm:py-24"><div className="mx-auto max-w-[1200px] px-6 sm:px-8"><SectionHeading eyebrow="The difference is in the details" title="A little more local. A lot more personal." /><div className="grid gap-px bg-gold/30 sm:grid-cols-2 lg:grid-cols-4">{reasons.map(({ Icon, title, text }, index) => <motion.article key={title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} whileHover={{ y: -5 }} className="bg-cream p-7 sm:p-8"><span className="grid h-12 w-12 place-items-center border border-gold/60 text-royal"><Icon size={21} strokeWidth={1.5} /></span><h3 className="mt-6 font-display text-2xl text-desert">{title}</h3><p className="mt-3 text-sm leading-6 text-desert/60">{text}</p></motion.article>)}</div></div></section>;
}

export function FeaturedTours() {
  const packageSections = [jaisalmerPackageSection, mountAbuPackageSection];

  return (
    <>
      <section id="package-collection" className="bg-paper py-20 sm:py-24">
        <div className="mx-auto max-w-[1800px] px-6 sm:px-8 lg:px-10">
          <p className="eyebrow">Explore our packages</p>
          <h2 className="section-title mt-3 !text-[clamp(2rem,4vw,4.5rem)]">Rajasthan package collection</h2>
          {packageSections.map((section) => (
            <div key={section.id} className="mt-10 first:mt-7">
              <h3 className="font-display text-2xl text-desert">{section.navLabel}</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {section.packages.map((item, index) => (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.35, delay: (index % 4) * 0.05 }}
                    whileHover={{ y: -2 }}
                  >
                    <Link
                      href={item.href ?? "/packages#enquire"}
                      aria-label={`Explore ${item.title}`}
                      className={`flex min-h-[100px] items-center justify-between gap-2 border px-4 py-4 font-display text-base leading-tight transition sm:text-xl ${item.highlighted ? "border-red-700 bg-red-700 text-white shadow-[0_10px_24px_rgba(185,28,28,.16)] hover:bg-red-800" : "border-desert/10 bg-white text-desert hover:border-gold hover:text-royal"}`}
                    >
                      <span>{item.title}</span>
                      <ArrowRight size={16} className="shrink-0" />
                    </Link>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="package-highlights" className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-[1800px] px-6 sm:px-8 lg:px-10">
        {packageSections.map((section) => (
          <div key={section.id} id={section.id === "jaisalmer-experiences" ? "jaisalmer-packages" : `${section.id}-comparison`} className="scroll-mt-32">
            <SectionHeading
              eyebrow={`${section.navLabel} highlights`}
              title={section.title}
              description={section.description}
            />
            <div className="space-y-4">
              {section.packages.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.05 }}
                  className={`grid min-w-0 gap-4 border border-desert/10 bg-white p-4 shadow-[0_8px_24px_rgba(62,42,30,.05)] sm:p-5 lg:gap-0 lg:p-0 ${item.tiers ? "lg:grid-cols-[minmax(15rem,.8fr)_minmax(0,2.2fr)]" : ""}`}
                >
                  <div className="flex min-w-0 flex-col items-start justify-center md:p-6">
                    <div className="relative mb-4 aspect-[16/8] w-full overflow-hidden bg-cream">
                      <Image
                        src={item.gallery?.[0]?.src ?? item.image}
                        alt={item.gallery?.[0]?.alt ?? item.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 22vw"
                        className="object-cover"
                      />
                    </div>
                    {item.gallery && item.gallery.length > 1 && (
                      <div
                        role="group"
                        aria-label={`${item.title} additional photos`}
                        className="mb-3 grid w-full grid-cols-4 gap-1"
                      >
                        {item.gallery.slice(1).map((photo) => (
                          <div key={photo.src} className="relative h-12 overflow-hidden bg-cream">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(max-width: 768px) 22vw, 6vw"
                              className="object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    )}
                    <p className="text-[9px] font-bold uppercase tracking-[.14em] text-royal">{item.location}</p>
                    <h3 className="mt-2 font-display text-2xl leading-tight text-desert">{item.title}</h3>
                    <p className="mt-2 text-xs leading-6 text-desert/65">{item.description}</p>
                    {item.budgetNote && <p className="mt-3 text-xs font-semibold text-royal">{item.budgetNote}</p>}
                    {item.keyPoints && item.keyPoints.length > 0 && (
                      <details className="mt-4 w-full border-t border-desert/10 pt-3">
                        <summary className="cursor-pointer text-[9px] font-bold uppercase tracking-[.12em] text-red-800 marker:text-gold">
                          Package key points
                        </summary>
                        <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[11px] leading-5 text-desert/65">
                          {item.keyPoints.map((point) => <li key={point}>{point}</li>)}
                        </ul>
                      </details>
                    )}
                    <Link
                      href={item.href ?? "/packages#enquire"}
                      className="mt-4 inline-flex min-h-10 items-center gap-2 text-[9px] font-bold uppercase tracking-[.12em] text-royal transition hover:text-desert"
                    >
                      Enquire <ArrowRight size={14} />
                    </Link>
                  </div>
                  {item.tiers && <PackageTierCarousel item={item} />}
                </motion.article>
              ))}
            </div>
          </div>
        ))}
      </div>
      </section>
    </>
  );
}

function PackageTierCarousel({ item }: { item: RajasthanPackage }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tiers = [...(item.tiers ?? [])].sort((a, b) => packageTierOrder[a.name] - packageTierOrder[b.name]);

  const move = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    const card = track.querySelector<HTMLElement>("[data-tier-card]");
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
    track.scrollBy({ left: ((card?.offsetWidth ?? track.clientWidth) + gap) * direction, behavior: "smooth" });
  };

  return (
    <div className="min-w-0 border-t border-desert/10 pt-4 lg:flex lg:h-full lg:flex-col lg:border-l lg:border-t-0 lg:pt-5">
      <div className="mb-3 flex items-center justify-between gap-3 border-b border-desert/10 pb-3 lg:ml-5 lg:mr-5">
        <p className="text-[9px] font-bold uppercase tracking-[.14em] text-desert/55">Choose your package</p>
        <div className="flex shrink-0 gap-2" role="group" aria-label={`${item.title} package controls`}>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={`Previous ${item.title} package`}
            className="grid h-9 w-9 place-items-center border border-desert/15 text-desert transition hover:border-royal hover:bg-royal hover:text-white"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={`Next ${item.title} package`}
            className="grid h-9 w-9 place-items-center border border-desert/15 text-desert transition hover:border-royal hover:bg-royal hover:text-white"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
      <div
        ref={trackRef}
        role="region"
        aria-label={`${item.title} package options`}
        tabIndex={0}
        className="hide-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain scroll-smooth pb-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal lg:ml-5 lg:mr-5 lg:flex-1"
      >
        {tiers.map((tier) => {
          const tierImage = item.gallery?.length
            ? item.gallery[packageTierOrder[tier.name] % item.gallery.length]
            : { src: item.image, alt: item.alt };

          return (
            <div
              key={tier.name}
              data-tier-card
              className="flex min-h-[360px] w-[86%] shrink-0 snap-start flex-col border border-desert/10 bg-cream/50 p-4 sm:w-[calc((100%-0.75rem)/2)] lg:h-full lg:min-h-0 lg:w-[calc((100%-1.5rem)/3)]"
            >
              <p className="mb-2 text-[9px] font-bold uppercase tracking-[.14em] text-royal">{tier.name}</p>
              <div className="relative mb-3 h-52 overflow-hidden bg-cream">
                <Image
                  src={tierImage.src}
                  alt={tierImage.alt}
                  fill
                  sizes="(max-width: 640px) 86vw, (max-width: 1024px) 40vw, 30vw"
                  className="object-cover"
                />
              </div>
              <p className="font-display text-lg text-desert">{tier.price}</p>
              <p className="mt-2 text-[11px] leading-5 text-desert/65">{tier.details}</p>
              <details className="mt-4 border-t border-desert/10 pt-3">
                <summary className="cursor-pointer text-[9px] font-bold uppercase tracking-[.12em] text-red-800 marker:text-gold">
                  Package key points
                </summary>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-[11px] leading-5 text-desert/65 marker:text-gold">
                  {tier.keyPoints.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </details>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FestivalDate({ date }: { date: string }) {
  const label = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
  return <span className="text-[10px] font-semibold uppercase tracking-[.14em] text-gold">{label}</span>;
}

export function FestivalsSection() {
  const photo = (id: string) => localPhoto(id);
  const festivals = [
    { name: "Pushkar Camel Fair", place: "Pushkar · November", date: "2026-11-17", image: photo("photo-1509316785289-025f5b846b35") },
    { name: "Desert Festival", place: "Jaisalmer · February", date: "2027-02-20", image: photo("photo-1577083552431-6e5fd01aa342") },
    { name: "Teej Festival", place: "Jaipur · August", date: "2027-08-11", image: photo("photo-1529156069898-49953e39b3ac") },
    { name: "Gangaur Festival", place: "Across Rajasthan · March", date: "2027-03-25", image: photo("photo-1577083552431-6e5fd01aa342") },
  ];
  return <section id="festivals" className="overflow-hidden bg-desert py-24 text-white sm:py-28"><div className="mx-auto max-w-[1200px] px-6 sm:px-8"><SectionHeading eyebrow="A calendar full of colour" title="Come when Rajasthan celebrates." description="The best seat is often a courtyard, a roadside stall or a place beside the music." light /><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{festivals.map((festival, index) => <motion.article key={festival.name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .09 }} className="group relative min-h-[310px] overflow-hidden bg-black/20"><Image src={festival.image} alt="Rajasthani folk musician performing" fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover opacity-70 transition duration-700 group-hover:scale-105 group-hover:opacity-85" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" /><div className="absolute inset-x-0 bottom-0 p-5"><FestivalDate date={festival.date} /><h3 className="mt-3 font-display text-2xl">{festival.name}</h3><p className="mt-1 text-xs text-white/65">{festival.place}</p></div></motion.article>)}</div></div></section>;
}

export function StatsSection() {
  const stats = [{ value: "15,000+", label: "Happy travellers" }, { value: "20+", label: "Years on the road" }, { value: "50+", label: "Thoughtful journeys" }, { value: "100%", label: "Locally rooted" }];
  return <section className="relative overflow-hidden bg-[#7a1f2b] py-16 text-white sm:py-20"><div className="absolute inset-0 opacity-15" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #fdf6ec 1px, transparent 0)", backgroundSize: "28px 28px" }} /><div className="relative mx-auto grid max-w-[1200px] grid-cols-2 gap-y-10 px-6 sm:px-8 lg:grid-cols-4">{stats.map((stat, index) => <motion.div key={stat.label} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .12 }} className="text-center"><p className="font-display text-4xl sm:text-5xl">{stat.value}</p><p className="mt-2 text-[9px] font-semibold uppercase tracking-[.2em] text-white/65">{stat.label}</p></motion.div>)}</div></section>;
}

export function TestimonialsSection() {
  const testimonials: Testimonial[] = [
    { name: "Amelia R.", country: "United Kingdom", quote: "It felt less like following an itinerary and more like being welcomed into someone's home state.", tour: "The Royal Rajasthan", rating: 5 },
    { name: "Daniel & Sophie", country: "Australia", quote: "Our guide knew when to tell a story and when to let a place speak for itself. We still talk about the desert night.", tour: "Thar Desert Escape", rating: 5 },
    { name: "Priya K.", country: "Singapore", quote: "Thoughtful at every turn, from the haveli stay to the little lunch stop we would never have found alone.", tour: "Blue City Stories", rating: 5 },
    { name: "Luca M.", country: "Italy", quote: "Rajasthan was beautiful, but the people we met made the journey unforgettable.", tour: "Lake & Fort Retreat", rating: 5 },
    { name: "Noah & Eva", country: "Canada", quote: "The best part was having the space to linger. Nothing felt rushed or staged.", tour: "Palaces for Two", rating: 5 },
    { name: "Chloe T.", country: "New Zealand", quote: "Every transfer was easy, every detail considered, and every day had a little surprise.", tour: "Pushkar & the Sacred Lake", rating: 5 },
  ];
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  const move = (direction: number) => setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  return <section className="bg-paper py-24 sm:py-28"><div className="mx-auto max-w-[850px] px-6 sm:px-8"><SectionHeading eyebrow="Notes from the road" title="The moments they brought home." /><div className="relative min-h-[265px] text-center"><AnimatePresence mode="wait"><motion.div key={testimonial.name} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: .35 }}><div className="mb-6 flex justify-center gap-1 text-gold">{Array.from({ length: testimonial.rating }).map((_, index) => <Star key={index} size={15} fill="currentColor" />)}</div><blockquote className="font-display text-3xl leading-snug text-desert sm:text-4xl">“{testimonial.quote}”</blockquote><p className="mt-7 text-xs font-bold uppercase tracking-[.14em] text-royal">{testimonial.name} <span className="font-normal text-desert/45">· {testimonial.country}</span></p><p className="mt-2 text-[10px] text-desert/45">Travelled with us: {testimonial.tour}</p></motion.div></AnimatePresence><div className="mt-8 flex justify-center gap-3"><button onClick={() => move(-1)} aria-label="Previous testimonial" className="grid h-10 w-10 place-items-center border border-desert/15 text-desert transition hover:bg-desert hover:text-white"><ArrowLeft size={16} /></button><button onClick={() => move(1)} aria-label="Next testimonial" className="grid h-10 w-10 place-items-center border border-desert/15 text-desert transition hover:bg-desert hover:text-white"><ArrowRight size={16} /></button></div></div></div></section>;
}

export function GallerySection() {
  const images = [
    { image: "photo-1477587458883-47145ed94245", alt: "Golden sandstone rooftops of Jaisalmer", wide: true },
    { image: "photo-1509316785289-025f5b846b35", alt: "Camel caravan crossing the Thar Desert" },
    { image: "photo-1567157577867-05ccb1388e66", alt: "Pavilion beside a historic Jaisalmer reservoir" },
    { image: "photo-1599661046827-dacff0c0f09a", alt: "Carved sandstone architecture in Jaisalmer" },
    { image: "photo-1577083552431-6e5fd01aa342", alt: "Rajasthani folk musician performing" },
  ];
  const [selected, setSelected] = useState<number | null>(null);
  return <section className="bg-cream py-24 sm:py-28"><div className="mx-auto max-w-[1200px] px-6 sm:px-8"><SectionHeading eyebrow="Postcards, not just pictures" title="A few frames from the journey." /><div className="grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[230px] sm:grid-cols-4">{images.map((item, index) => <motion.button key={item.image} initial={{ opacity: 0, scale: .97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .08 }} onClick={() => setSelected(index)} aria-label={`View image: ${item.alt}`} className={`group relative overflow-hidden text-left ${item.wide ? "col-span-2 row-span-2" : ""}`}><Image src={localPhoto(item.image)} alt={item.alt} fill sizes={item.wide ? "50vw" : "25vw"} className="object-cover transition duration-700 group-hover:scale-105" /><span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" /></motion.button>)}</div><div className="mt-7 text-center"><Link href="/#contact" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-royal">See the journal <ArrowUpRight size={14} /></Link></div></div>
    <AnimatePresence>{selected !== null && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/90 p-5"><button onClick={() => setSelected(null)} aria-label="Close gallery image" className="absolute right-6 top-6 z-10 grid h-11 w-11 place-items-center border border-white/30 text-white"><X /></button><motion.div initial={{ scale: .94 }} animate={{ scale: 1 }} exit={{ scale: .94 }} onClick={(event) => event.stopPropagation()} className="relative h-[75vh] w-full max-w-5xl"><Image src={localPhoto(images[selected].image)} alt={images[selected].alt} fill sizes="90vw" className="object-contain" /></motion.div></motion.div>}</AnimatePresence>
  </section>;
}

export function JournalSection() {
  const photo = (id: string) => localPhoto(id);
  const blogPosts: BlogPost[] = [
    { slug: "a-slower-jaipur", title: "A slower morning in the Pink City", category: "City Notes", date: "12 Sep 2026", image: photo("photo-1599661046827-dacff0c0f09a"), excerpt: "Before the gates open and the streets grow loud, Jaipur belongs to its morning walkers." },
    { slug: "desert-night", title: "What a night in the Thar really sounds like", category: "Field Notes", date: "28 Aug 2026", image: photo("photo-1509316785289-025f5b846b35"), excerpt: "The quiet after sunset is not empty. Listen closely and the desert begins to tell its story." },
    { slug: "udaipur-by-water", title: "Udaipur, best understood from the water", category: "Local Guide", date: "04 Aug 2026", image: photo("photo-1567157577867-05ccb1388e66"), excerpt: "A boat ride reveals the details that disappear when you only look from the shore." },
    { slug: "craft-of-blue-pottery", title: "The hands behind Jaipur's blue pottery", category: "People & Craft", date: "19 Jul 2026", image: photo("photo-1577083552431-6e5fd01aa342"), excerpt: "Meet the patient craft and changing traditions behind a colour synonymous with Jaipur." },
  ];
  return <section id="journal" className="bg-paper py-24 sm:py-28"><div className="mx-auto max-w-[1200px] px-6 sm:px-8"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div className="text-left"><p className="eyebrow">Field notes & local knowledge</p><h2 className="section-title mt-4">Stories for the way there.</h2></div><Link href="/#journal" className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.13em] text-royal">All stories <ArrowRight size={14} /></Link></div><div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{blogPosts.map((post, index) => <motion.article key={post.slug} variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: index * .08 }} className="group"><Link href="/#journal"><div className="relative h-56 overflow-hidden"><Image src={post.image} alt={post.title} fill sizes="(max-width: 640px) 100vw, 25vw" className="object-cover transition duration-700 group-hover:scale-105" /></div><p className="mt-4 text-[9px] font-bold uppercase tracking-[.16em] text-royal">{post.category} <span className="mx-1 text-gold">/</span> {post.date}</p><h3 className="mt-2 font-display text-2xl leading-tight text-desert transition group-hover:text-royal">{post.title}</h3><p className="mt-2 text-xs leading-6 text-desert/60">{post.excerpt}</p></Link></motion.article>)}</div></div></section>;
}

export function RecognitionStrip() {
  return <section className="border-y border-desert/10 bg-[#f7f0e7] py-8"><div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-12 gap-y-5 px-6 text-center sm:px-8"><span className="text-[9px] font-bold uppercase tracking-[.16em] text-desert/45">In good company</span><span className="font-display text-lg text-desert/65">Rajasthan Tourism</span><span className="font-display text-lg text-desert/65">IATO Member</span><span className="font-display text-lg text-desert/65">Ministry of Tourism</span><span className="flex items-center gap-1 font-display text-lg text-desert/65"><Star size={14} className="text-gold" fill="currentColor" /> Travellers&apos; Choice</span></div></section>;
}

export function CallToAction() {
  return <section className="relative isolate overflow-hidden bg-royal py-20 text-center sm:py-24"><svg aria-hidden="true" className="pointer-events-none absolute -right-20 -top-36 -z-10 h-[520px] w-[520px] text-gold/15" viewBox="0 0 400 400" fill="none"><circle cx="200" cy="200" r="175" stroke="currentColor" /><circle cx="200" cy="200" r="145" stroke="currentColor" /><circle cx="200" cy="200" r="92" stroke="currentColor" /><path d="M200 24v352M24 200h352M76 76l248 248M324 76 76 324M200 55c33 38 55 88 55 145s-22 107-55 145c-33-38-55-88-55-145s22-107 55-145Z" stroke="currentColor" /></svg><div className="relative mx-auto max-w-3xl px-6"><p className="eyebrow !text-gold">Your story starts here</p><h2 className="mt-5 font-display text-4xl text-white sm:text-6xl">Plan your royal journey.</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/70">Tell us what draws you in. We will take care of the roads, the right people and the small details.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><AnimatedButton href="/#contact" variant="light">Start a conversation <ArrowUpRight size={15} /></AnimatedButton><a href="tel:+911414000000" className="inline-flex min-h-12 items-center gap-2 border border-white/40 px-6 text-xs font-semibold uppercase tracking-[.13em] text-white hover:bg-white/10"><MapPin size={15} /> Speak to a local</a></div></div></section>;
}

export function NewsletterSection() {
  const [subscribed, setSubscribed] = useState(false);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubscribed(true); };
  return <section className="bg-paper px-6 py-16 sm:px-8"><div className="mx-auto flex max-w-[1050px] flex-col items-center justify-between gap-8 border-y border-desert/15 py-10 text-center sm:flex-row sm:text-left"><div><p className="eyebrow">Letters from Rajasthan</p><h2 className="mt-2 font-display text-3xl text-desert">Good stories. No noise.</h2><p className="mt-2 text-xs text-desert/60">Occasional field notes and thoughtful travel ideas.</p></div><form onSubmit={onSubmit} className="flex w-full max-w-md border-b border-desert/30 focus-within:border-royal sm:w-[48%]"><label htmlFor="newsletter-email" className="sr-only">Email address</label><input id="newsletter-email" type="email" required placeholder="Your email address" className="min-w-0 flex-1 bg-transparent px-1 py-4 text-sm outline-none placeholder:text-desert/40" /><button type="submit" className="flex shrink-0 items-center gap-2 py-3 pl-3 text-[10px] font-bold uppercase tracking-wider text-royal">{subscribed ? <><Check size={15} /> You&apos;re in</> : <>Subscribe <ArrowRight size={15} /></>}</button></form></div></section>;
}