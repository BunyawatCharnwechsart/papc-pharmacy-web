import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { ConferencesSection } from "@/components/ConferencesSection";
import { HeroBanner } from "@/components/HeroBanner";
import { HighlightSection } from "@/components/HighlightSection";
import { NewsSection } from "@/components/NewsSection";
import { ServiceCardsSection } from "@/components/ServiceCardsSection";
import { SidebarTabsSection } from "@/components/SidebarTabsSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <SidebarTabsSection />
      <HighlightSection />
      <ServiceCardsSection />
      <AnnouncementsSection showViewAll />
      <ConferencesSection showViewAll />
      <NewsSection showViewAll />
    </>
  );
}
