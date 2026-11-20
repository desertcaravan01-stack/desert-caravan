import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Landmark,
  Leaf,
  MapPin,
  Palette,
  UsersRound,
} from "lucide-react";

const focusAreas = [
  {
    Icon: Leaf,
    category: "Environment",
    title: "Natural resource management",
    description: "Supporting the conservation of natural resources and traditional water knowledge, with communities involved in decisions about their environment.",
  },
  {
    Icon: BookOpen,
    category: "Well-being",
    title: "Health & education",
    description: "Working in health and education, including collaboration with Sanjay Ghose of Urmul Trust in Bikaner.",
  },
  {
    Icon: Palette,
    category: "Living heritage",
    title: "Art & culture",
    description: "Recognising the artists, performers and knowledge holders who keep Rajasthan's music, crafts and cultural practices alive.",
  },
  {
    Icon: Landmark,
    category: "Built heritage",
    title: "Traditional architecture",
    description: "Valuing local construction knowledge, materials and techniques shaped by Rajasthan's climate and geography.",
  },
  {
    Icon: BriefcaseBusiness,
    category: "Opportunity",
    title: "Sustainable livelihoods",
    description: "Connecting traditional skills, cultural practice and local resources with opportunities for stronger community livelihoods.",
  },
  {
    Icon: UsersRound,
    category: "Collective action",
    title: "Community participation",
    description: "Bringing young people, elders, local experts and organisations together to identify challenges and work on shared solutions.",
  },
];

const advisers = [
  {
    number: "01",
    name: "Jethu Singh Bhati",
    field: "Water knowledge & local heritage",
    description: "An adviser whose knowledge of traditional water conservation and local heritage has helped document and share the value of Rajasthan's resource-management practices.",
  },
  {
    number: "02",
    name: "Magha Ram Suthar",
    field: "Kui construction & traditional craft",
    description: "A traditional Kui builder from Jaisalmer district, recognised for his practical construction knowledge and for explaining the techniques behind this desert water structure. His work has received a prestigious award from the President of India.",
  },
  {
    number: "03",
    name: "Nand Kishore Sharma",
    field: "Art & cultural preservation",
    description: "An adviser whose work in art and culture has supported efforts to preserve Rajasthan's cultural heritage. His contributions have received a prestigious award from the President of India.",
  },
];

const villages = ["Damodar", "Khadero Ki Dhani", "Salkha", "Kanoi", "Dujasar", "Manpiya", "Barhmsar"];

export const metadata: Metadata = {
  title: "Samwet Sansthan",
  description: "Learn about Samwet Sansthan, a Jaisalmer community organisation working across natural resources, health, education, livelihoods and cultural heritage.",
};

export default function SamwetSansthanPage() {
  return (
    <main className="flex-1 bg-[#f7f3eb] text-[#24382f]">
      <section className="relative overflow-hidden bg-[#24382f] text-[#f7f3eb]">
        <div className="absolute -left-36 -top-32 h-[440px] w-[440px] rounded-full border border-white/10" />
        <div className="absolute -left-20 -top-16 h-[310px] w-[310px] rounded-full border border-white/10" />
        <div className="mx-auto grid min-h-[660px] max-w-[1400px] lg:grid-cols-[1.03fr_.97fr]">
          <div className="relative z-10 flex flex-col items-start justify-center px-6 pb-14 pt-36 sm:px-10 sm:pb-20 lg:px-16 lg:py-28">
            <p className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-[#d9ae70]">
              <span className="h-px w-8 bg-[#d9ae70]" /> Rooted in Jaisalmer · Since 2012
            </p>
            <div className="mt-9 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center border border-[#d9ae70]/70 font-display text-xl text-[#d9ae70]">S</span>
              <span className="text-[9px] font-bold uppercase tracking-[.2em] text-white/65">Samwet Sansthan</span>
            </div>
            <h1 className="mt-6 max-w-2xl font-display text-5xl leading-[.98] sm:text-7xl lg:text-[82px]">
              Stronger communities.
              <span className="mt-2 block italic text-[#d9ae70]">Living heritage.</span>
            </h1>
            <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              A community-based organisation bringing people, nature and local knowledge together for a more sustainable and culturally connected Rajasthan.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="#our-story" className="inline-flex min-h-12 items-center gap-3 bg-[#d9ae70] px-5 text-[10px] font-bold uppercase tracking-[.14em] text-[#24382f] transition-colors hover:bg-white">
                Discover Samwet <ArrowDown size={15} />
              </Link>
              <Link href="#our-work" className="inline-flex min-h-12 items-center gap-3 border border-white/30 px-5 text-[10px] font-bold uppercase tracking-[.14em] text-white transition-colors hover:border-[#d9ae70] hover:text-[#d9ae70]">
                Areas of work <ArrowRight size={14} />
              </Link>
            </div>
            <p className="mt-12 border-l border-[#d9ae70] pl-4 text-xs leading-5 text-white/55">
              Nature <span className="mx-2 text-[#d9ae70]">/</span> Knowledge <span className="mx-2 text-[#d9ae70]">/</span> Culture <span className="mx-2 text-[#d9ae70]">/</span> Opportunity
            </p>
          </div>

          <div className="relative min-h-[420px] overflow-hidden lg:min-h-[660px]">
            <Image
              src="/images/1000122218.jpg"
              alt="Jaisalmer's sandstone temple and old-city architecture"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#171b17]/70 via-transparent to-[#24382f]/10 lg:bg-gradient-to-r lg:from-[#24382f]/25 lg:via-transparent lg:to-transparent" />
            <div className="absolute bottom-7 left-6 border-l-2 border-[#d9ae70] pl-4 text-white sm:bottom-10 sm:left-10">
              <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#f0c98e]">Jaisalmer, Rajasthan</p>
              <p className="mt-1 font-display text-2xl">Local roots. A shared vision.</p>
            </div>
          </div>
        </div>
      </section>

      <div className="border-b border-[#24382f]/10 bg-[#e8dfd0]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 py-5 text-center sm:justify-between sm:px-8">
          <span className="text-[9px] font-bold uppercase tracking-[.18em] text-[#24382f]/50">A collective vision</span>
          <span className="font-display text-lg text-[#24382f]">People</span>
          <span className="text-[#b8874f]">·</span>
          <span className="font-display text-lg text-[#24382f]">Place</span>
          <span className="text-[#b8874f]">·</span>
          <span className="font-display text-lg text-[#24382f]">Knowledge</span>
          <span className="text-[#b8874f]">·</span>
          <span className="font-display text-lg text-[#24382f]">Culture</span>
        </div>
      </div>

      <section id="our-story" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9b5b3e]">How it began</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#24382f] sm:text-5xl">Development shaped with the community.</h2>
            <p className="mt-5 text-sm leading-7 text-[#24382f]/65">
              Samwet Sansthan grew from a shared belief: lasting progress begins when communities take part in shaping it.
            </p>
          </div>
          <div className="space-y-5 text-sm leading-7 text-[#24382f]/70">
            <p>
              In 2012, young people and socially conscious elders in Jaisalmer came together with a common purpose: to protect natural resources, preserve art and culture, strengthen livelihoods, and improve access to health and education.
            </p>
            <p>
              Rather than working on a single issue, Samwet connects environmental conservation with social progress and cultural heritage. Its approach brings local communities, traditional knowledge holders, experienced individuals and partner organisations into the conversation.
            </p>
            <p>
              While its roots are in Jaisalmer, its vision reaches across Rajasthan — recognising the value of the state&apos;s varied traditions, natural resources and community practices.
            </p>
            <div className="mt-8 grid gap-5 border-t border-[#24382f]/15 pt-6 sm:grid-cols-[auto_1fr]">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-[#24382f] font-display text-2xl text-[#d9ae70]">KB</div>
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#9b5b3e]">Founder · Kundan Singh Bhati</p>
                <p className="mt-2 text-xs leading-6 text-[#24382f]/65">
                  After completing his undergraduate education in Jaisalmer, Kundan Singh Bhati began his professional journey with the Social Work and Research Centre (SWRC) in Tilonia, known as Barefoot College. His experience in community development and natural resource management helped shape the vision for Samwet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="our-work" className="scroll-mt-24 bg-[#e8dfd0] py-20 sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9b5b3e]">Connected areas of work</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#24382f] sm:text-5xl">A whole-community approach to development.</h2>
            <p className="mt-4 text-sm leading-7 text-[#24382f]/65">
              Each area connects to the others: a healthy environment, strong livelihoods and a living culture all contribute to community well-being.
            </p>
          </div>

          <div className="grid gap-px bg-[#24382f]/15 sm:grid-cols-2 lg:grid-cols-3">
            {focusAreas.map(({ Icon, category, title, description }, index) => (
              <article key={title} className="group min-h-[265px] bg-[#f7f3eb] p-6 transition-colors hover:bg-white sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center border border-[#b8874f]/50 text-[#9b5b3e] transition-colors group-hover:bg-[#24382f] group-hover:text-[#f7f3eb]">
                    <Icon size={21} strokeWidth={1.5} />
                  </span>
                  <span className="font-display text-3xl text-[#24382f]/20">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="mt-7 text-[9px] font-bold uppercase tracking-[.16em] text-[#9b5b3e]">{category}</p>
                <h3 className="mt-2 font-display text-2xl text-[#24382f]">{title}</h3>
                <p className="mt-3 text-xs leading-6 text-[#24382f]/65">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#24382f] py-20 text-[#f7f3eb] sm:py-28">
        <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
          <div className="grid gap-8 border-b border-white/15 pb-9 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d9ae70]">Knowledge carried forward</p>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">Experience that keeps tradition in conversation.</h2>
            </div>
            <p className="max-w-sm text-xs leading-6 text-white/60">
              Samwet&apos;s advisers bring hands-on knowledge of water, construction, art and cultural preservation.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {advisers.map(({ number, name, field, description }) => (
              <article key={name} className="border border-white/15 bg-white/[.04] p-6 sm:p-8">
                <p className="font-display text-3xl text-[#d9ae70]">{number}</p>
                <p className="mt-6 text-[9px] font-bold uppercase tracking-[.16em] text-[#d9ae70]">{field}</p>
                <h3 className="mt-2 font-display text-2xl text-white">{name}</h3>
                <p className="mt-4 text-xs leading-6 text-white/65">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#9b5b3e]">Rooted in the district</p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-[#24382f] sm:text-5xl">Local connections. A wider Rajasthan vision.</h2>
            <p className="mt-5 text-sm leading-7 text-[#24382f]/65">
              Samwet&apos;s activities and community engagement have been associated with villages across Jaisalmer district.
            </p>
          </div>
          <div className="border-l border-[#b8874f]/60 pl-6 sm:pl-9">
            <div className="grid gap-3 sm:grid-cols-2">
              {villages.map((village, index) => (
                <div key={village} className="flex items-center gap-3 border-b border-[#24382f]/10 py-4">
                  <MapPin size={15} className="shrink-0 text-[#9b5b3e]" />
                  <span className="flex-1 text-sm text-[#24382f]/80">{village}</span>
                  <span className="font-display text-lg text-[#24382f]/25">{String(index + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-6 text-[#24382f]/55">
              From natural resource management and education to art, culture and livelihoods, these local connections are part of a broader effort to keep community knowledge visible and valued.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#d9ae70] px-6 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#24382f]/65">Explore the stories behind the work</p>
            <h2 className="mt-3 font-display text-4xl leading-tight text-[#24382f] sm:text-5xl">Discover Rajasthan through its people and knowledge.</h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/rajasthan/desert-water-wisdom" className="inline-flex min-h-12 items-center gap-2 bg-[#24382f] px-5 text-[10px] font-bold uppercase tracking-[.13em] text-white transition-colors hover:bg-[#395747]">
              Desert water wisdom <ArrowUpRight size={14} />
            </Link>
            <Link href="/tours/jaisalmer" className="inline-flex min-h-12 items-center gap-2 border border-[#24382f]/35 px-5 text-[10px] font-bold uppercase tracking-[.13em] text-[#24382f] transition-colors hover:border-[#24382f]">
              Explore Jaisalmer <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
