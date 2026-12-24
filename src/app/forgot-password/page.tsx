import type { Metadata } from "next";
import { ForgotPasswordSection } from "@/components/ForgotPasswordSection";

export const metadata: Metadata = {
  title: "ลืมรหัสผ่าน | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordSection />;
}
