import type { Metadata } from "next";
import CollectionPage from "@/components/pages/CollectionPage";
import { guidePages } from "@/lib/guide-pages";

export const metadata: Metadata = {
  title: "Rajasthan Travel Guide: Routes, Culture & Places",
  description: "Plan your Rajasthan journey with practical guides to arriving by air, rail or road, car rental, local communities, temples, wildlife and festivals.",
};

export default function RajasthanPage() {
  return (
    <CollectionPage
      eyebrow="A field guide to Rajasthan"
      title="Plan the journey. Leave room for discovery."
      description="A practical starting point for choosing your route, travelling between cities and getting to know Rajasthan's landscapes and living traditions."
      heroImage={guidePages[1].image}
      items={guidePages.map((page) => ({
        title: page.title,
        eyebrow: page.eyebrow,
        description: page.description,
        image: page.image,
        href: `/rajasthan/${page.slug}`,
      }))}
    />
  );
}