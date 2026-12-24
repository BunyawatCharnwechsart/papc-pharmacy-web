import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "ติดต่อเรา | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <PageHero
        title="ติดต่อเรา"
        subtitle="ช่องทางติดต่อสำนักงานรับรองคุณภาพร้านยา"
        image="/images/visionmission/visionmission3.png"
        imageClass="scale-110 object-[92%_center]"
      />
      <ContactSection />
    </div>
  );
}
