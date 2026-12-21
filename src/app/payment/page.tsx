import type { Metadata } from "next";
import { PaymentSection } from "@/components/PaymentSection";

export const metadata: Metadata = {
  title: "แจ้งชำระเงิน | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function PaymentPage() {
  return <PaymentSection />;
}
