import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { DownloadsSection } from "@/components/DownloadsSection";

export const metadata: Metadata = {
  title: "ดาวน์โหลด | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default async function DownloadsPage() {
  // Refreshed daily so the default year follows the calendar without a new deploy
  "use cache";
  cacheLife("days");

  const currentYear =
    Number(new Intl.DateTimeFormat("en", { year: "numeric", timeZone: "Asia/Bangkok" }).format(new Date())) + 543;
  return <DownloadsSection currentYear={currentYear} />;
}
