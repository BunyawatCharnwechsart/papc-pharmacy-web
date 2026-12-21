import type { Metadata } from "next";
import { AboutAndDirectorySection } from "@/components/AboutAndDirectorySection";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function AboutPage() {
  return <AboutAndDirectorySection />;
}
