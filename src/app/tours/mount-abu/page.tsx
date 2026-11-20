import type { Metadata } from "next";
import DestinationGuide from "@/components/pages/DestinationGuide";
import { destinationGuides } from "@/lib/destination-guides";

const guide = destinationGuides["mount-abu"];

export const metadata: Metadata = {
  title: "Mount Abu Travel Guide",
  description: guide.metaDescription,
};

export default function MountAbuPage() {
  return <DestinationGuide guide={guide} />;
}
