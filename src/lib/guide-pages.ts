import { localPhoto } from "@/lib/local-images";
import { guideDocumentContent } from "@/lib/guide-document-content";

type GuidePageSummary = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  quickFacts: string[];
};

export type GuidePage = GuidePageSummary & {
  intro: string;
  sections: { title: string; body: string; image?: string; caption?: string; items?: string[] }[];
  note: string;
};

const photo = (id: string) => localPhoto(id);

export const guidePages: GuidePageSummary[] = [
  {
    slug: "car-rental-in-rajasthan",
    title: "Car On Rent In Rajasthan",
    eyebrow: "Travel at your own pace",
    description: "Connect Rajasthan's forts, desert towns and lake cities with a private car and a local driver who knows the roads between them.",
    image: photo("photo-1477587458883-47145ed94245"),
    quickFacts: ["Private sedan, SUV and larger vehicles", "City transfers and multi-day routes", "Best arranged before peak-season travel"],
  },
  {
    slug: "how-to-reach-rajasthan",
    title: "How to Reach Rajasthan",
    eyebrow: "Plan your arrival",
    description: "Rajasthan is connected to India's major cities by air, rail and road. Choose an entry city around your itinerary to keep transfers simple.",
    image: photo("photo-1599661046827-dacff0c0f09a"),
    quickFacts: ["Jaipur is the main gateway for many first visits", "Rail links connect major cities across the state", "Allow time for long intercity transfers"],
  },
  {
    slug: "tribes-of-rajasthan",
    title: "Tribes of Rajasthan",
    eyebrow: "Living traditions",
    description: "Rajasthan's communities carry distinct languages, crafts, music and relationships with the land. Meet them with curiosity and respect.",
    image: photo("photo-1577083552431-6e5fd01aa342"),
    quickFacts: ["Community traditions vary by region", "Choose locally led experiences", "Ask permission before photographing people"],
  },
  {
    slug: "temples-of-rajasthan",
    title: "Temples of Rajasthan",
    eyebrow: "Sacred architecture",
    description: "From intricately carved marble to living neighbourhood shrines, Rajasthan's temples invite a slower look at faith, craft and place.",
    image: photo("photo-1602643163983-ed0babc39797"),
    quickFacts: ["Modest dress is appreciated at sacred sites", "Photography rules differ from temple to temple", "Remove footwear wherever requested"],
  },
  {
    slug: "wildlife-in-rajasthan",
    title: "Wildlife in Rajasthan",
    eyebrow: "Desert, forest and wetlands",
    description: "Look beyond the palaces to tiger country, bird-filled wetlands and desert habitats shaped by Rajasthan's varied landscapes.",
    image: photo("photo-1561731216-c3a4d99437d5"),
    quickFacts: ["Permits and park zones are limited", "Wildlife sightings are never guaranteed", "Use official operators and follow naturalists"],
  },
  {
    slug: "festivals-of-rajasthan",
    title: "Festivals of Rajasthan",
    eyebrow: "A calendar of celebration",
    description: "Music, devotion, fairs and changing seasons bring Rajasthan's cities and desert towns together throughout the year.",
    image: photo("photo-1577083552431-6e5fd01aa342"),
    quickFacts: ["Dates can shift each year", "Book stays and transport early", "Ask permission before taking photographs"],
  },
];

export function getGuidePage(slug: string): GuidePage {
  const page = guidePages.find((guidePage) => guidePage.slug === slug);
  if (!page) throw new Error(`Missing Rajasthan guide content for: ${slug}`);
  const documentContent = guideDocumentContent[slug];
  if (!documentContent) throw new Error(`Missing source document content for: ${slug}`);
  return { ...page, ...documentContent };
}
