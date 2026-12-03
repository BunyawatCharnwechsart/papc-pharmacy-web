import type { Metadata } from "next";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";

export const metadata: Metadata = {
  title: "ประกาศและกฎหมาย | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function AnnouncementsPage() {
  return <AnnouncementsSection />;
}
