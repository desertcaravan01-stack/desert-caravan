"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

type AnimatedButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "gold" | "outline" | "light";
  className?: string;
};

export default function AnimatedButton({ children, href, variant = "gold", className = "" }: AnimatedButtonProps) {
  const styles = {
    gold: "bg-gold text-desert hover:bg-[#e5bb70]",
    outline: "border border-white/70 text-white hover:bg-white hover:text-desert",
    light: "bg-paper text-royal hover:bg-white",
  };

  return (
    <motion.div whileHover={{ y: -3, scale: 1.015 }} whileTap={{ scale: 0.98 }}>
      <Link href={href} className={`inline-flex min-h-12 items-center justify-center gap-3 px-6 text-xs font-bold uppercase tracking-[.13em] transition-colors ${styles[variant]} ${className}`}>
        {children}
      </Link>
    </motion.div>
  );
}