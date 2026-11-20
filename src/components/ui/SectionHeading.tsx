"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = { eyebrow: string; title: string; description?: string; light?: boolean };

export default function SectionHeading({ eyebrow, title, description, light = false }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="mx-auto mb-12 max-w-2xl text-center"
    >
      <p className={`eyebrow ${light ? "!text-gold" : ""}`}>{eyebrow}</p>
      <h2 className={`section-title mt-4 ${light ? "!text-white" : ""}`}>{title}</h2>
      <motion.span className="ornament" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} />
      {description && <p className={`mx-auto mt-5 max-w-xl text-sm leading-7 ${light ? "text-white/70" : "text-desert/65"}`}>{description}</p>}
    </motion.div>
  );
}