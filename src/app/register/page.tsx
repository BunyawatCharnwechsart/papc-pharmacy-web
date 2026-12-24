import type { Metadata } from "next";
import { RegisterSection } from "@/components/RegisterSection";

export const metadata: Metadata = {
  title: "สมัครร้านยาคุณภาพ | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function RegisterPage() {
  return <RegisterSection />;
}
