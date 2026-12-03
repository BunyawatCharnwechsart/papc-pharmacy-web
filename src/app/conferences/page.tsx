import type { Metadata } from "next";
import { ConferencesSection } from "@/components/ConferencesSection";

export const metadata: Metadata = {
  title: "ประชุมวิชาการ | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function ConferencesPage() {
  return <ConferencesSection />;
}
