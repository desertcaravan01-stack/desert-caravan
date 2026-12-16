"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { ArrowDown, ArrowRight, Compass } from "lucide-react";
import { localPhoto } from "@/lib/local-images";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

const slides = [
  { place: "Jaisalmer · The Golden City", title: "A land of many worlds.\nTake the road between them.", image: "photo-1599661046827-dacff0c0f09a", alt: "Patwon Ki Haveli's carved sandstone facade", note: "Plan around the places you want to know" },
  { place: "Thar Desert · Jaisalmer", title: "Let the horizon\nset your own pace.", image: "photo-1509316785289-025f5b846b35", alt: "Camel caravan crossing golden desert dunes", note: "Leave time for the long road west" },
  { place: "Jaisalmer · Water heritage", title: "Find a quieter rhythm\nbeside desert waters.", image: "photo-1567157577867-05ccb1388e66", alt: "Historic sandstone water reservoir in Jaisalmer", note: "Make room for the city's historic waterworks" },
  { place: "Jaisalmer · The Golden Fort", title: "Look beyond the fort.\nThe desert goes on.", image: "photo-1477587458883-47145ed94245", alt: "Jaisalmer's golden sandstone rooftops seen from above", note: "Discover the places between the landmarks" },
  { place: "Rajasthan · Folk traditions", title: "Come for the colour.\nStay curious.", image: "photo-1577083552431-6e5fd01aa342", alt: "Rajasthani folk musician performing", note: "Meet local traditions with care and respect" },
];

export default function Hero() {
  return (
    <section id="top" className="relative h-[min(850px,100svh)] min-h-[680px] overflow-hidden bg-[#2c211c] text-white">
      <Swiper modules={[Autoplay, EffectFade, Navigation, Pagination]} effect="fade" loop autoplay={{ delay: 6500, disableOnInteraction: false }} navigation pagination={{ clickable: true }} className="hero-swiper h-full">
        {slides.map((slide, index) => {
          const Heading = index === 0 ? motion.h1 : motion.h2;
          return (
            <SwiperSlide key={slide.place} className="relative isolate overflow-hidden">
              <div className="absolute inset-0 md:left-[34%]">
                <Image src={localPhoto(slide.image)} alt={slide.alt} fill priority={index === 0} sizes="(max-width: 768px) 100vw, 66vw" className="object-cover object-center md:object-[55%_center]" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#211710]/65 via-[#211710]/15 to-[#211710]/25 md:from-[#211710]/15 md:via-transparent md:to-[#211710]/20" />
              </div>
              <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-[61%] bg-[linear-gradient(125deg,#2c211c_0%,#4a2d25_100%)] md:block [clip-path:polygon(0_0,100%_0,82%_100%,0_100%)]" />
              <div className="pointer-events-none absolute inset-0 hidden opacity-[.08] md:block" style={{ backgroundImage: "radial-gradient(#fdf6ec 0.7px, transparent 0.7px)", backgroundSize: "16px 16px", maskImage: "linear-gradient(90deg, black, transparent 60%)" }} />
              <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-6 pb-20 pt-32 sm:px-8 md:pb-24">
                <motion.div key={slide.title} initial="hidden" animate="visible" className="max-w-[620px] md:w-[57%]">
                  <motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { delay: .15, duration: .65 } } }} className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-gold"><span className="h-px w-10 bg-gold" />{slide.place}</motion.p>
                  <Heading variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: .3, duration: .8, ease: [.2, .7, .2, 1] } } }} className="whitespace-pre-line font-display text-[clamp(3.15rem,5.8vw,5.8rem)] font-medium leading-[.9] tracking-[-.035em]">{slide.title}</Heading>
                  <motion.p variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { delay: .55, duration: .6 } } }} className="mt-7 max-w-md text-sm leading-7 text-white/75 sm:text-base">{slide.note}</motion.p>
                  <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { delay: .7, duration: .6 } } }} className="mt-8 flex flex-wrap items-center gap-3">
                    <Link href="/rajasthan" className="group inline-flex min-h-14 items-center gap-3 bg-gold px-6 text-[10px] font-bold uppercase tracking-[.15em] text-desert transition hover:bg-white sm:px-7">Explore Rajasthan <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" /></Link>
                    <Link href="/#contact" className="inline-flex min-h-14 items-center gap-2 border border-white/35 px-5 text-[10px] font-semibold uppercase tracking-[.13em] text-white transition hover:border-gold hover:text-gold">Plan your journey</Link>
                  </motion.div>
                  <motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: .9, duration: .6 } } }} className="mt-10 flex items-center gap-3 border-t border-white/15 pt-5 text-[9px] font-semibold uppercase tracking-[.16em] text-white/55">
                    <Compass size={15} className="text-gold" />
                    <span>Private journeys, locally crafted since 2004</span>
                  </motion.div>
                </motion.div>
              </div>
              <div className="pointer-events-none absolute bottom-9 right-8 hidden items-center gap-3 text-right text-white/75 md:flex">
                <div><p className="text-[8px] font-semibold uppercase tracking-[.2em] text-gold">The journey is yours</p><p className="mt-1 font-display text-lg italic">{slide.place.split(" · ")[0]}</p></div>
                <span className="grid h-10 w-10 place-items-center rounded-full border border-white/35"><ArrowDown size={15} /></span>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </section>
  );
}