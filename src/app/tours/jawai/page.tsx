import type { Metadata } from "next";
import DestinationGuide from "@/components/pages/DestinationGuide";
import { destinationGuides } from "@/lib/destination-guides";

const guide = destinationGuides.jawai;

export const metadata: Metadata = {
  title: "Jawai Travel Guide",
  description: guide.metaDescription,
};

export default function JawaiPage() {
  return <DestinationGuide guide={guide} />;
}
