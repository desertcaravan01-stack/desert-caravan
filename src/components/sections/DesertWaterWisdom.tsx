import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Droplets, Landmark, Sprout } from "lucide-react";

const waterSystems = [
  {
    number: "01",
    Icon: Droplets,
    title: "Kunds & tankas",
    description: "Rainwater is guided into covered underground tanks, ready to be saved for dry days.",
  },
  {
    number: "02",
    Icon: Landmark,
    title: "Baoris & stepwells",
    description: "Descending steps keep precious groundwater within reach as the seasons change.",
  },
  {
    number: "03",
    Icon: Sprout,
    title: "Khadins",
    description: "Earthen embankments slow monsoon runoff, helping fields hold moisture for crops.",
  },
];

export default function DesertWaterWisdom() {
  return (
    <section aria-labelledby="water-wisdom-title" className="overflow-hidden bg-[#f5eee4] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <div className="grid overflow-hidden bg-desert text-white shadow-[0_18px_55px_rgba(62,42,30,.14)] lg:grid-cols-[.92fr_1.08fr]">
          <div className="flex flex-col items-start justify-center p-7 sm:p-11 lg:p-14">
            <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gold">A legacy shaped by the rain</p>
            <h2 id="water-wisdom-title" className="mt-5 max-w-lg font-display text-4xl leading-[1.05] sm:text-6xl">
              Desert Water Wisdom
            </h2>
            <p className="mt-3 max-w-md font-display text-xl italic text-white/75 sm:text-2xl">
              The traditional water conservation systems of Rajasthan
            </p>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
              In a land where every shower matters, generations learned to catch, store and share the monsoon. Discover the ingenious structures that helped communities live with the desert.
            </p>
            <Link
              href="/rajasthan/desert-water-wisdom"
              className="group mt-8 inline-flex min-h-12 items-center gap-3 border border-gold/70 px-5 text-[10px] font-bold uppercase tracking-[.14em] text-gold transition-colors hover:bg-gold hover:text-desert"
            >
              Read the water story
              <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="relative min-h-[340px] overflow-hidden bg-[#b58b54] sm:min-h-[460px]">
            <Image
              src="/images/ran%20water/kui1(1).jpg"
              alt="A traditional stone-lined water well in Rajasthan"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-desert/65 via-transparent to-desert/10" />
            <p className="absolute bottom-6 left-6 text-[9px] font-bold uppercase tracking-[.18em] text-white/90 sm:bottom-8 sm:left-8">
              Knowledge carved into the landscape
            </p>
            <div className="absolute right-4 top-4 w-[58%] border-[5px] border-paper bg-paper p-2 shadow-xl sm:right-7 sm:top-7 sm:w-[52%] sm:border-[7px] sm:p-3">
              <Image
                src="/images/ran%20water/Khadins-img.jpg"
                alt="Diagram showing how a khadin embankment collects rainwater for fields"
                width={450}
                height={140}
                className="h-auto w-full"
              />
              <p className="mt-1 text-[8px] font-bold uppercase tracking-[.14em] text-desert/65">The khadin: harvesting runoff</p>
            </div>
          </div>
        </div>

        <div className="grid gap-px bg-desert/10 sm:grid-cols-3">
          {waterSystems.map(({ number, Icon, title, description }) => (
            <article key={title} className="bg-[#f5eee4] p-6 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center border border-gold/70 text-royal">
                  <Icon size={20} strokeWidth={1.5} />
                </span>
                <span className="font-display text-2xl text-desert/30">{number}</span>
              </div>
              <h3 className="mt-5 font-display text-2xl text-desert">{title}</h3>
              <p className="mt-2 text-xs leading-6 text-desert/65">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
