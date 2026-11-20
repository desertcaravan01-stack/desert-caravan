import type { Metadata } from "next";
import RajasthanGuideArticle from "@/components/pages/RajasthanGuideArticle";
import { getGuidePage } from "@/lib/guide-pages";

const page = getGuidePage("how-to-reach-rajasthan");

export const metadata: Metadata = { title: page.title, description: page.description };

export default function HowToReachRajasthanPage() {
  return <RajasthanGuideArticle page={page} />;
}