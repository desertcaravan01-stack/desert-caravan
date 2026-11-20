import type { Metadata } from "next";
import DestinationGuide from "@/components/pages/DestinationGuide";
import { destinationGuides } from "@/lib/destination-guides";

const guide = destinationGuides.jodhpur;

export const metadata: Metadata = {
  title: "Jodhpur Travel Guide",
  description: guide.metaDescription,
};

export default function JodhpurPage() {
  return <DestinationGuide guide={guide} />;
}
