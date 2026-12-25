import type { Metadata } from "next";
import { LoginSection } from "@/components/LoginSection";

export const metadata: Metadata = {
  title: "เข้าสู่ระบบ | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function LoginPage() {
  return <LoginSection />;
}
