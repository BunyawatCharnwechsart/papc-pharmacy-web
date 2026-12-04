import type { Metadata } from "next";
import { PaymentSection } from "@/components/PaymentSection";

export const metadata: Metadata = {
  title: "แจ้งชำระเงิน | สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
};

export default function PaymentPage() {
  return <PaymentSection />;
}
