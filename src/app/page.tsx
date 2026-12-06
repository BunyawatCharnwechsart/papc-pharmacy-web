import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { DocumentLibrarySection } from "@/components/DocumentLibrarySection";
import { EServiceSection } from "@/components/EServiceSection";
import { HeroBanner } from "@/components/HeroBanner";
import { HighlightSection } from "@/components/HighlightSection";
import { NewsSection } from "@/components/NewsSection";
import { SidebarTabsSection } from "@/components/SidebarTabsSection";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <SidebarTabsSection />
      <EServiceSection />
      <HighlightSection />
      <DocumentLibrarySection />
      <AnnouncementsSection showViewAll />
      <NewsSection showViewAll />
    </>
  );
}
