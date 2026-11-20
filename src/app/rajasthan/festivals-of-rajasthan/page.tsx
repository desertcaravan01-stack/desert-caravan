import type { Metadata } from "next";
import RajasthanGuideArticle from "@/components/pages/RajasthanGuideArticle";
import { getGuidePage } from "@/lib/guide-pages";

const page = getGuidePage("festivals-of-rajasthan");

export const metadata: Metadata = { title: page.title, description: page.description };

export default function FestivalsOfRajasthanPage() {
  return <RajasthanGuideArticle page={page} />;
}