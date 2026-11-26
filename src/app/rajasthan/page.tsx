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
      overview={{
        title: "Explore a state of many landscapes and traditions.",
        paragraphs: [
          "Rajasthan brings together historic cities, forts, palaces, desert settlements, Aravalli hills, wetlands and rural landscapes. Its communities, temples, crafts and seasonal celebrations add further layers to a journey, and each region has its own character.",
          "The state is large, so choose an arrival city and route around the places you most want to see. Air, rail and road can work in combination; allow realistic time for intercity journeys, transfers and rest rather than trying to fit every destination into one short trip.",
          "Use the guides below to prepare for car travel, local transport, community visits, temple etiquette, wildlife areas and festival dates. Schedules, access rules and seasonal conditions can change, so confirm current details before making fixed plans.",
        ],
      }}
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