import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "ติดต่อเรา | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function ContactPage() {
  return <ContactSection />;
}
