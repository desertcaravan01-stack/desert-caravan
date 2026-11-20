import type { Metadata } from "next";
import RajasthanGuideArticle from "@/components/pages/RajasthanGuideArticle";
import { getGuidePage } from "@/lib/guide-pages";

const page = getGuidePage("car-rental-in-rajasthan");

export const metadata: Metadata = { title: page.title, description: page.description };

export default function CarRentalInRajasthanPage() {
  return <RajasthanGuideArticle page={page} />;
}