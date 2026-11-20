"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type DestinationCardProps = { name: string; region: string; image: string; id: string; className?: string };

export default function DestinationCard({ name, region, image, id, className = "" }: DestinationCardProps) {
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className={`group relative isolate min-h-[330px] overflow-hidden bg-desert ${className}`}>
      <Image src={image} alt={`${name}, Rajasthan`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <Link href={`/destinations/${id}`} className="absolute inset-0" aria-label={`Explore ${name}`} />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
        <div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.2em] text-gold">{region}</p><h3 className="font-display text-3xl">{name}</h3></div>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-white/50 transition-all group-hover:border-gold group-hover:bg-gold group-hover:text-desert"><ArrowUpRight size={18} /></span>
      </div>
    </motion.div>
  );
}