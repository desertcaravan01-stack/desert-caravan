import Link from "next/link";
import { ArrowRight, ArrowUpRight, CarFront, Plane, TrainFront } from "lucide-react";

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

      </div>
    </section>
  );
}
