import type { Metadata } from "next";
import { ServiceCardsSection } from "@/components/ServiceCardsSection";

export const metadata: Metadata = {
  title: "งานบริการ | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function ServicesPage() {
  return <ServiceCardsSection />;
}
