import type { Metadata } from "next";
import { ConferencesSection } from "@/components/ConferencesSection";
import { TRAININGS } from "@/data/training";

export const metadata: Metadata = {
  title: "ฝึกอบรม | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function TrainingPage() {
  return <ConferencesSection heading="หลักสูตรฝึกอบรม" items={TRAININGS} mobileGrid />;
}
