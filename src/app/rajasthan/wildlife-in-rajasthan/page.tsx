import type { Metadata } from "next";
import RajasthanGuideArticle from "@/components/pages/RajasthanGuideArticle";
import { getGuidePage } from "@/lib/guide-pages";

const page = getGuidePage("wildlife-in-rajasthan");

export const metadata: Metadata = { title: page.title, description: page.description };

export default function WildlifeInRajasthanPage() {
  return <RajasthanGuideArticle page={page} />;
}