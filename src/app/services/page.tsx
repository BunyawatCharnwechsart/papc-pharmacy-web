import type { Metadata } from "next";
import { ServiceCardsSection } from "@/components/ServiceCardsSection";

export const metadata: Metadata = {
  title: "งานบริการ | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function ServicesPage() {
  return <ServiceCardsSection />;
}
