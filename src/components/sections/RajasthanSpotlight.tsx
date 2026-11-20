import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, Plane, TrainFront } from "lucide-react";
import { guidePages } from "@/lib/guide-pages";

const waysToArrive = [
  { Icon: Plane, title: "By air", detail: "Compare Jaipur, Jodhpur and Udaipur with your route." },
  { Icon: TrainFront, title: "By rail", detail: "Connect the major cities and plan station transfers." },
  { Icon: CarFront, title: "By road", detail: "Build in realistic drive times and comfortable stops." },
];

export default function RajasthanSpotlight() {
  return (
    <section id="rajasthan-field-guide" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="grid gap-8 border-b border-desert/15 pb-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow">The Rajasthan field guide</p>
            <h2 className="section-title mt-4 max-w-3xl">A better trip begins with knowing the way.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-desert/65">
              Rajasthan is vast. Choose an entry city around your plans, leave breathing room between destinations and travel with curiosity for the communities and landscapes you meet.
            </p>
          </div>
          <Link href="/rajasthan" className="inline-flex min-h-12 items-center gap-3 text-[10px] font-bold uppercase tracking-[.15em] text-royal transition hover:text-desert">
            Open the Rajasthan guide <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid gap-px bg-desert/10 sm:grid-cols-3">
          {waysToArrive.map(({ Icon, title, detail }) => (
            <Link key={title} href="/rajasthan/how-to-reach-rajasthan" className="group flex gap-4 bg-cream p-5 transition-colors hover:bg-white sm:p-7">
              <span className="grid h-11 w-11 shrink-0 place-items-center border border-gold/60 text-royal"><Icon size={20} strokeWidth={1.5} /></span>
              <span><span className="block font-display text-xl text-desert">{title}</span><span className="mt-1 block text-xs leading-5 text-desert/60">{detail}</span></span>
              <ArrowUpRight size={15} className="ml-auto mt-1 shrink-0 text-royal transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          ))}
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {guidePages.map((guide) => (
            <Link key={guide.slug} href={`/rajasthan/${guide.slug}`} className="group grid grid-cols-[112px_1fr] gap-4 border-b border-desert/15 pb-5 sm:grid-cols-[132px_1fr]">
              <span className="relative aspect-[4/3] overflow-hidden bg-desert/10">
                <Image src={guide.image} alt="" fill sizes="(max-width: 640px) 112px, 132px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </span>
              <span className="self-center">
                <span className="block text-[9px] font-bold uppercase tracking-[.16em] text-royal">{guide.eyebrow}</span>
                <span className="mt-2 block font-display text-xl leading-tight text-desert">{guide.title}</span>
                <span className="mt-2 line-clamp-2 block text-xs leading-5 text-desert/60">{guide.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
