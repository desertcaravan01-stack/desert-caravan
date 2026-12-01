"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Compass, Menu, Phone, X } from "lucide-react";
import { tours } from "@/lib/tours";

type HeaderMenu =
  | { label: string; href: string }
  | { label: string; children: { label: string; href: string }[] };

const menus: HeaderMenu[] = [
  { label: "Rajasthan", children: [
    { label: "All Rajasthan guides", href: "/rajasthan" },
    { label: "Car On Rent In Rajasthan", href: "/rajasthan/car-rental-in-rajasthan" },
    { label: "How to Reach Rajasthan", href: "/rajasthan/how-to-reach-rajasthan" },
    { label: "Tribes of Rajasthan", href: "/rajasthan/tribes-of-rajasthan" },
    { label: "Temples of Rajasthan", href: "/rajasthan/temples-of-rajasthan" },
    { label: "Wildlife in Rajasthan", href: "/rajasthan/wildlife-in-rajasthan" },
    { label: "Festivals of Rajasthan", href: "/rajasthan/festivals-of-rajasthan" },
  ] },
  { label: "Destination Wedding", href: "/tours/jaisalmer/experiences/destination-wedding" },
  { label: "Tours", children: [
    { label: "All tours & destination guides", href: "/tours" },
    ...tours.map((tour) => ({ label: `${tour.title.split(":")[0]} Places & Attractions`, href: `/tours/${tour.slug}` })),
  ] },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "bg-paper/95 shadow-[0_4px_24px_rgba(62,42,30,.09)] backdrop-blur-xl" : "bg-desert/20 text-white backdrop-blur-sm"}`}>
      <div className={`hidden items-center justify-between px-6 text-[10px] tracking-wide lg:flex ${scrolled ? "h-8 border-b border-desert/10 text-desert/65" : "h-9 border-b border-white/15 text-white/80"}`}>
        <span>Private journeys, locally crafted since 2004</span>
        <div className="flex items-center gap-5"><a href="tel:+911414000000" className="flex items-center gap-1.5"><Phone size={12} /> +91 141 400 0000</a><a href="mailto:hello@royalrajasthantours.com">hello@royalrajasthantours.com</a><span aria-label="Instagram">◎</span><span aria-label="Facebook">f</span></div>
      </div>
      <div className={`mx-auto flex max-w-[1320px] items-center justify-between px-5 transition-all sm:px-8 ${scrolled ? "h-[70px]" : "h-[78px]"}`}>
        <Link href="/#top" aria-label="Royal Rajasthan Tours home" className={`flex items-center gap-3 ${scrolled ? "text-desert" : "text-white"}`}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/80 text-gold"><Compass size={21} strokeWidth={1.4} /></span>
          <span className="leading-none"><strong className="block font-display text-[21px] font-semibold">Royal Rajasthan</strong><small className={`mt-1.5 block text-[9px] font-semibold uppercase tracking-[.28em] ${scrolled ? "text-royal" : "text-gold"}`}>Tours & Journeys</small></span>
        </Link>

        <nav className="hidden items-center gap-3 whitespace-nowrap lg:flex xl:gap-5" aria-label="Main navigation">
          <Link href="/#top" className={`text-[11px] font-semibold ${scrolled ? "text-desert" : "text-white"}`}>Home</Link>
          {menus.map((menu) => "href" in menu ? <Link key={menu.label} href={menu.href} className={`text-[11px] font-semibold ${scrolled ? "text-desert" : "text-white"}`}>{menu.label}</Link> : <div key={menu.label} className="relative" onMouseEnter={() => setActiveMenu(menu.label)} onMouseLeave={() => setActiveMenu(null)}>
            <button onFocus={() => setActiveMenu(menu.label)} onClick={() => setActiveMenu(activeMenu === menu.label ? null : menu.label)} className={`flex items-center gap-1.5 py-5 text-[11px] font-semibold ${scrolled ? "text-desert" : "text-white"}`} aria-expanded={activeMenu === menu.label}>{menu.label}<ChevronDown size={13} /></button>
            <AnimatePresence>{activeMenu === menu.label && <motion.div initial={{ opacity: 0, y: 9 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: .18 }} className="absolute left-1/2 top-full min-w-56 -translate-x-1/2 border-t-2 border-gold bg-paper p-3 text-desert shadow-soft">
              {menu.children.map((child) => <Link key={child.label} href={child.href} onClick={() => setActiveMenu(null)} className="block border-b border-desert/10 px-5 py-3 font-display text-base transition-colors last:border-b-0 hover:bg-cream hover:text-royal">{child.label}</Link>)}
            </motion.div>}</AnimatePresence>
          </div>)}
          <Link href="/rajasthan/desert-water-wisdom" className={`text-[11px] font-semibold ${scrolled ? "text-desert" : "text-white"}`}>Desert Water Wisdom</Link>
          <Link href="/rajasthan/samwet-sansthan" className={`text-[11px] font-semibold ${scrolled ? "text-desert" : "text-white"}`}>Samwet Sansthan</Link>
          <Link href="/#contact" className={`text-[11px] font-semibold ${scrolled ? "text-desert" : "text-white"}`}>Contact</Link>
          <motion.div whileHover={{ scale: 1.04, boxShadow: "0 8px 25px rgba(212,165,74,.35)" }} className="bg-gold px-5 py-3 text-[10px] font-bold uppercase tracking-[.14em] text-desert"><Link href="/#contact">Book a journey</Link></motion.div>
        </nav>
        <button className={`grid h-11 w-11 place-items-center lg:hidden ${scrolled ? "text-desert" : "text-white"}`} onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button>
      </div>

      <AnimatePresence>{mobileOpen && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[60] bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)}>
        <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "tween", duration: .28 }} onClick={(event) => event.stopPropagation()} className="ml-auto h-full w-[min(88vw,390px)] overflow-y-auto bg-paper p-6 text-desert">
          <div className="mb-8 flex items-center justify-between"><span className="font-display text-2xl">Explore Rajasthan</span><button onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button></div>
          <Link href="/#top" onClick={() => setMobileOpen(false)} className="block border-b border-desert/10 py-4 font-semibold">Home</Link>
          {menus.map((menu) => "href" in menu ? <Link key={menu.label} href={menu.href} onClick={() => setMobileOpen(false)} className="block border-b border-desert/10 py-4 font-semibold">{menu.label}</Link> : <details key={menu.label} className="border-b border-desert/10"><summary className="cursor-pointer list-none py-4 font-semibold">{menu.label}<ChevronDown size={15} className="float-right mt-1" /></summary><div className="pb-3 pl-3">{menu.children.map((child) => <Link key={child.label} href={child.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-desert/65">{child.label}</Link>)}</div></details>)}
          <Link href="/rajasthan/desert-water-wisdom" onClick={() => setMobileOpen(false)} className="block border-b border-desert/10 py-4 font-semibold">Desert Water Wisdom</Link>
          <Link href="/rajasthan/samwet-sansthan" onClick={() => setMobileOpen(false)} className="block border-b border-desert/10 py-4 font-semibold">Samwet Sansthan</Link>
          <Link href="/#contact" onClick={() => setMobileOpen(false)} className="block py-4 font-semibold">Contact</Link>
          <Link href="/#contact" onClick={() => setMobileOpen(false)} className="mt-5 block bg-royal py-4 text-center text-xs font-bold uppercase tracking-widest text-white">Plan your journey</Link>
        </motion.aside>
      </motion.div>}</AnimatePresence>
    </header>
  );
}