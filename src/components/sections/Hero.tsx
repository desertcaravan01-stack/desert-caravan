"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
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
    <section id="top" className="relative h-[min(850px,100svh)] min-h-[650px] bg-desert text-white">
      <Swiper modules={[Autoplay, EffectFade, Navigation, Pagination]} effect="fade" loop autoplay={{ delay: 6500, disableOnInteraction: false }} navigation pagination={{ clickable: true }} className="hero-swiper h-full">
        {slides.map((slide, index) => {
          const Heading = index === 0 ? motion.h1 : motion.h2;
          return (
            <SwiperSlide key={slide.place}>
              <div className="absolute inset-0"><Image src={localPhoto(slide.image)} alt={slide.alt} fill priority={index === 0} sizes="100vw" className="object-cover" /></div>
              <div className="absolute inset-0 bg-gradient-to-r from-[#211710]/75 via-[#211710]/35 to-transparent" />
              <div className="relative mx-auto flex h-full max-w-[1200px] items-center px-6 pb-12 pt-28 sm:px-8">
                <motion.div key={slide.title} initial="hidden" animate="visible" className="max-w-3xl">
                  <motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { delay: .15, duration: .65 } } }} className="mb-6 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[.24em] text-gold"><span className="h-px w-10 bg-gold" />{slide.place}</motion.p>
                  <Heading variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { delay: .3, duration: .8, ease: [.2, .7, .2, 1] } } }} className="whitespace-pre-line font-display text-[clamp(3.5rem,8vw,7rem)] font-medium leading-[.92]">{slide.title}</Heading>
                  <motion.p variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { delay: .55, duration: .6 } } }} className="mt-7 text-sm text-white/80 sm:text-base">{slide.note}</motion.p>
                  <motion.div variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { delay: .7, duration: .6 } } }} className="mt-9 flex flex-wrap items-center gap-4">
                    <Link href="/rajasthan" className="bg-gold px-7 py-4 text-[10px] font-bold uppercase tracking-[.16em] text-desert transition hover:bg-white">Explore Rajasthan <span className="ml-2">↗</span></Link>
                    <span className="text-[10px] uppercase tracking-[.13em] text-white/65">Air · rail · road · local stories</span>
                  </motion.div>
                </motion.div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
      <div className="pointer-events-none absolute bottom-10 right-8 z-10 hidden items-center gap-5 text-[9px] uppercase tracking-[.2em] text-white/70 md:flex"><span>Made for the moments between the landmarks</span><span className="h-px w-12 bg-gold" /></div>
    </section>
  );
}