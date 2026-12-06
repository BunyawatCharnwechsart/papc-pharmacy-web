import type { Metadata } from "next";
import { DownloadsSection } from "@/components/DownloadsSection";

export const metadata: Metadata = {
  title: "ดาวน์โหลด | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function DownloadsPage() {
  return <DownloadsSection />;
}
