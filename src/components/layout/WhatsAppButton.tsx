"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return <motion.a href="https://wa.me/911414000000" target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: "spring" }} className="fixed bottom-6 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#218c61] text-white shadow-lg after:absolute after:inset-0 after:animate-ping after:rounded-full after:border after:border-[#218c61]/50 after:content-['']"><MessageCircle size={23} /></motion.a>;
}