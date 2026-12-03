import type { Metadata } from "next";
import { AboutAndDirectorySection } from "@/components/AboutAndDirectorySection";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function AboutPage() {
  return <AboutAndDirectorySection />;
}
