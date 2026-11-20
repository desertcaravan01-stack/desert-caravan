"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock3, Star } from "lucide-react";

export type TourCardData = { title: string; category: string; duration: string; price: string; rating: string; image: string; slug: string; location: string };

export default function TourCard({ tour }: { tour: TourCardData }) {
  return (
    <motion.article layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="group overflow-hidden bg-white shadow-[0_8px_35px_rgba(62,42,30,.08)]">
      <div className="relative h-64 overflow-hidden">
        <Link href="/tours/jaisalmer" aria-label={`Explore ${tour.title}`} className="absolute inset-0 z-[1]"><Image src={tour.image} alt={tour.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" /></Link>
        <span className="absolute left-4 top-4 bg-paper px-3 py-2 text-[10px] font-bold uppercase tracking-widest text-royal">{tour.category}</span>
        <span className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/95 px-3 py-2 text-xs font-semibold text-desert"><Clock3 size={14} className="text-royal" />{tour.duration}</span>
        <span className="absolute right-4 top-4 flex items-center gap-1 bg-desert/85 px-2.5 py-2 text-xs text-white"><Star size={13} fill="currentColor" className="text-gold" />{tour.rating}</span>
      </div>
      <div className="flex items-center justify-between gap-4 p-5">
        <div><p className="text-[10px] font-semibold uppercase tracking-[.16em] text-royal">{tour.location}</p><h3 className="mt-2 font-display text-2xl text-desert">{tour.title}</h3><p className="mt-3 text-xs text-desert/55">Starting from <strong className="text-base text-desert">{tour.price}</strong> <span className="text-[10px]">/ person</span></p></div>
        <Link href="/tours/jaisalmer" aria-label={`View ${tour.title}`} className="grid h-11 w-11 shrink-0 place-items-center bg-cream text-royal transition-colors hover:bg-royal hover:text-white"><ArrowRight size={18} /></Link>
      </div>
    </motion.article>
  );
}