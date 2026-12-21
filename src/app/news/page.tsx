import type { Metadata } from "next";
import { NewsSection } from "@/components/NewsSection";

export const metadata: Metadata = {
  title: "ข่าวสารและองค์ความรู้ | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function NewsPage() {
  return <NewsSection mobileGrid />;
}
