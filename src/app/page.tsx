import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import RajasthanSpotlight from "@/components/sections/RajasthanSpotlight";
import DesertWaterWisdom from "@/components/sections/DesertWaterWisdom";
import { CallToAction, FeaturedTours, FestivalsSection, GallerySection, JournalSection, NewsletterSection, RecognitionStrip, StatsSection, TestimonialsSection, WelcomeSection, WhyChooseUs } from "@/components/sections/HomeSections";

export const metadata: Metadata = {
  title: "Private Rajasthan Tours & Experiences",
  description: "Discover Rajasthan's forts, desert landscapes, lakes and living traditions with thoughtfully crafted private journeys by Royal Rajasthan Tours.",
  openGraph: { title: "Royal Rajasthan Tours", description: "A kingdom of stories, waiting to be yours.", images: ["/images/1000122212.jpg"] },
};

export default function Home() {
  return (
    <>
      <Hero />
      
      <WelcomeSection />
      <DesertWaterWisdom />
      <FeaturedTours />
      <RajasthanSpotlight />
      <WhyChooseUs />
      <FestivalsSection />
      <StatsSection />
      <TestimonialsSection />
      <GallerySection />
      <RecognitionStrip />
      <CallToAction />
      <JournalSection />
      <NewsletterSection />
    </>
  );
}
