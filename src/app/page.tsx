import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { ConferencesSection } from "@/components/ConferencesSection";
import { HeroBanner } from "@/components/HeroBanner";
import { NewsSection } from "@/components/NewsSection";
import { ServiceCardsSection } from "@/components/ServiceCardsSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ServiceCardsSection />
      <AnnouncementsSection />
      <ConferencesSection />
      <NewsSection />
    </>
  );
}
