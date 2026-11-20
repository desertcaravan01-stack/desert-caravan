import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import EnquiryPanel from "@/components/pages/EnquiryPanel";

type EditorialPageLayoutProps = {
  title: string;
  eyebrow: string;
  description: string;
  heroImage: string;
  sidebarTitle?: string;
  quickFacts?: string[];
  children: ReactNode;
};

export default function EditorialPageLayout({ title, eyebrow, description, heroImage, sidebarTitle = title, quickFacts, children }: EditorialPageLayoutProps) {
  return (
    <main className="flex-1">
      <section className="relative flex min-h-[420px] items-end overflow-hidden bg-desert pt-32 sm:min-h-[500px]">
        <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/10" />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-12 pt-16 text-white sm:px-10 sm:pb-16">
          <Link href="/" className="mb-7 inline-flex items-center gap-2 text-xs text-white/75 transition-colors hover:text-gold"><ArrowLeft size={15} /> Back to home</Link>
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[.22em] text-gold">{eyebrow}</p>
          <h1 className="max-w-3xl font-display text-5xl leading-[1.04] sm:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">{description}</p>
        </div>
      </section>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
        <article className="min-w-0">{children}</article>
        <aside className="space-y-7 lg:sticky lg:top-28 lg:self-start">
          <EnquiryPanel subject={sidebarTitle} />
          {quickFacts && <section className="border-t border-desert/15 pt-5">
            <h2 className="font-display text-2xl text-desert">At a glance</h2>
            <ul className="mt-4 divide-y divide-desert/10">
              {quickFacts.map((fact) => <li key={fact} className="py-3 text-xs leading-5 text-desert/70">{fact}</li>)}
            </ul>
          </section>}
        </aside>
      </div>
    </main>
  );
}