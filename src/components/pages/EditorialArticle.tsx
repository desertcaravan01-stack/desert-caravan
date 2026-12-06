import Image from "next/image";
import type { DetailSection } from "@/lib/page-details";

export default function EditorialArticle({ intro, sections, note }: { intro: string; sections: DetailSection[]; note: string }) {
  return <>
    <p className="mb-10 border-l-2 border-gold pl-5 font-display text-2xl leading-relaxed text-desert sm:text-3xl">{intro}</p>
    <div className="divide-y divide-desert/10">
      {sections.map((section, index) => <section key={section.title} className="py-9 first:pt-0">
        <p className="eyebrow">Field guide · {String(index + 1).padStart(2, "0")}</p>
        <h2 className="mt-3 font-display text-3xl text-desert">{section.title}</h2>
        <p className="mt-4 whitespace-pre-line text-sm leading-7 text-desert/70">{section.body}</p>
        {section.items && <ul className="mt-5 grid gap-3 border-l border-gold/60 pl-5 sm:grid-cols-2">{section.items.map((item) => <li key={item} className="text-xs leading-6 text-desert/70">{item}</li>)}</ul>}
        {section.image && <figure className="mt-6">
          <div className="relative aspect-[16/9] overflow-hidden bg-cream"><Image src={section.image} alt={section.caption || section.title} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" /></div>
          {section.caption && <figcaption className="mt-2 text-[10px] leading-5 text-desert/50">{section.caption}</figcaption>}
        </figure>}
      </section>)}
    </div>
    {note && <p className="mt-5 border-t border-desert/10 pt-6 text-xs leading-6 text-desert/60"><strong className="text-desert">Before you go:</strong> {note}</p>}
  </>;
}