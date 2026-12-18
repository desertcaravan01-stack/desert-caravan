"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Heart } from "lucide-react";
import { localPhoto } from "@/lib/local-images";

const floatingPhotos = [
  { image: "photo-1599661046827-dacff0c0f09a", alt: "Rajasthan haveli", className: "left-[3%] top-[7%] h-36 w-32 rotate-[-2deg]" },
  { image: "photo-1577083552431-6e5fd01aa342", alt: "Rajasthani folk tradition", className: "left-[9%] top-[35%] h-28 w-24 rotate-[-4deg]" },
  { image: "photo-1509316785289-025f5b846b35", alt: "Thar Desert dunes", className: "left-[17%] top-[12%] h-24 w-28 rotate-[3deg]" },
  { image: "photo-1567157577867-05ccb1388e66", alt: "Historic Rajasthan waterwork", className: "left-[16%] top-[54%] h-32 w-40 rotate-[-1deg]" },
  { image: "photo-1477587458883-47145ed94245", alt: "Golden Rajasthan rooftops", className: "left-[2%] top-[67%] h-24 w-28 rotate-[3deg]" },
  { image: "photo-1602643163983-ed0babc39797", alt: "Royal Rajasthan architecture", className: "right-[3%] top-[7%] h-36 w-32 rotate-[2deg]" },
  { image: "photo-1529156069898-49953e39b3ac", alt: "Rajasthan celebration", className: "right-[9%] top-[35%] h-28 w-24 rotate-[4deg]" },
  { image: "photo-1561731216-c3a4d99437d5", alt: "Rajasthani landscape", className: "right-[17%] top-[12%] h-24 w-28 rotate-[-3deg]" },
  { image: "photo-1448375240586-882707db888b", alt: "Lake and palace in Rajasthan", className: "right-[16%] top-[54%] h-32 w-40 rotate-[1deg]" },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[680px] overflow-hidden bg-[#fffdf8] text-desert lg:h-[min(780px,92svh)]">
      {floatingPhotos.map((photo, index) => (
        <motion.div
          key={photo.alt}
          initial={{ opacity: 0, scale: 0.85, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.12 + index * 0.08, duration: 0.65 }}
          className={`absolute hidden overflow-hidden rounded-xl border border-white/70 bg-cream shadow-[0_12px_35px_rgba(62,42,30,.14)] lg:block ${photo.className}`}
        >
          <Image src={localPhoto(photo.image)} alt={photo.alt} fill sizes="180px" className="object-cover" />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto flex h-full min-h-[680px] max-w-[760px] items-center justify-center px-6 text-center lg:min-h-[780px]">
        <motion.div initial="hidden" animate="visible" className="w-full">
          <motion.div variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0, transition: { delay: 0.15, duration: 0.55 } } }} className="mx-auto flex w-fit items-center rounded-full border border-desert/10 bg-white px-3 py-2 shadow-[0_8px_30px_rgba(62,42,30,.08)]">
            <div className="mr-2 flex -space-x-2">
              {[ "photo-1511632765486-a01980e01a18", "photo-1529156069898-49953e39b3ac", "photo-1602643163983-ed0babc39797" ].map((image) => (
                <span key={image} className="relative h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-cream">
                  <Image src={localPhoto(image)} alt="" fill sizes="32px" className="object-cover" />
                </span>
              ))}
            </div>
            <span className="text-xs font-semibold text-desert/75 sm:text-sm">3M+ Happy Travellers</span>
            <Heart size={15} fill="#ef4444" className="ml-2 text-red-500" />
          </motion.div>

          <motion.h1 variants={{ hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { delay: 0.28, duration: 0.75 } } }} className="mt-8 font-display text-[clamp(3rem,6vw,5.8rem)] font-medium leading-[.98] tracking-[-.04em] text-[#1f2428]">
            Experience Rajasthan,
            <span className="mt-1 block font-sans text-[.78em] font-medium italic text-[#f3972d]">Beautifully!</span>
          </motion.h1>

          <motion.p variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { delay: 0.48, duration: 0.65 } } }} className="mt-6 text-base text-desert/65 sm:text-xl">
            Tell us what you want to experience.
          </motion.p>

          <motion.div variants={{ hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: { delay: 0.62, duration: 0.65 } } }} className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/rajasthan" className="group inline-flex min-h-14 items-center gap-3 rounded-full bg-[#f3972d] px-7 text-[10px] font-bold uppercase tracking-[.14em] text-white transition hover:bg-desert">
              Explore Rajasthan <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/#package-collection" className="inline-flex min-h-14 items-center rounded-full border border-desert/15 bg-white px-7 text-[10px] font-bold uppercase tracking-[.14em] text-desert transition hover:border-royal hover:text-royal">
              View packages
            </Link>
          </motion.div>

          <motion.p variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delay: 0.78, duration: 0.65 } } }} className="mt-10 text-[9px] font-bold uppercase tracking-[.22em] text-desert/35">
            Private journeys · Desert stays · Heritage experiences
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}