"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="mx-auto w-full px-3 py-14 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
      <div className="mb-8 border-b border-[#a7a365] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#737300]">
          ติดต่อสำนักงานฯ
        </span>
        <h1 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">
          ติดต่อสำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม
        </h1>
        <p className="mt-1.5 text-sm text-[#4b5563] sm:text-base">
          สอบถามข้อมูลการขอรับรอง ต่ออายุร้านยาคุณภาพ ดูข้อมูล{" "}
          <Link href="/about" className="font-medium text-[#737300] hover:underline">
            เกี่ยวกับสำนักงานฯ และรายชื่อร้านยาคุณภาพ
          </Link>
          ,{" "}
          <Link href="/payment" className="font-medium text-[#737300] hover:underline">
            แจ้งชำระเงิน
          </Link>{" "}
          หรือส่งข้อความถึงเจ้าหน้าที่สำนักงานฯ
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-[#dce2c1] bg-[#fbfdf0] p-6 shadow-xs">
            <h2 className="text-lg font-bold text-[#3e4414]">{CONTACT_INFO.officeName}</h2>
            <p className="mt-1 text-xs text-[#6b7280]">{CONTACT_INFO.officeNameEn}</p>

            <ul className="mt-5 space-y-4 text-sm text-[#374151]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#737300]" />
                <span>
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#737300]" />
                <span>
                  โทร. {CONTACT_INFO.phone}
                  <br />
                  แฟกซ์ {CONTACT_INFO.fax}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#737300]" />
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="font-medium text-[#737300] hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="h-5 w-5 shrink-0 text-[#737300]" />
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <h2 className="text-lg font-bold text-[#1f2937]">กรอกแบบฟอร์มติดต่อเรา</h2>
          <p className="mt-1 text-sm text-[#6b7280]">
            เจ้าหน้าที่จะตรวจสอบและติดต่อกลับตามช่องทางที่ท่านระบุไว้
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-[#a7a365] bg-[#f4f7ee] p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#737300]" />
              <div className="mt-3 text-base font-semibold text-[#3e4414]">
                ส่งข้อความเรียบร้อยแล้ว (Prototype Demo)
              </div>
              <p className="mt-1 text-sm text-[#4b5563]">
                ขอบคุณที่ติดต่อสำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-4 rounded-xl bg-[#737300] px-5 py-2 text-sm font-semibold text-white hover:bg-[#5a5a00]"
              >
                ส่งข้อความอีกครั้ง
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                    ชื่อ-นามสกุล *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="กรอกชื่อ-นามสกุล"
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                    เบอร์โทรศัพท์ *
                  </label>
                  <input
                    required
                    type="tel"
                    placeholder="08x-xxx-xxxx"
                    className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                  อีเมล *
                </label>
                <input
                  required
                  type="email"
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#374151]">
                  รายละเอียดที่ต้องการติดต่อ *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="ระบุรายละเอียดหรือเลขที่ใบอนุญาต ขย.5 (ถ้ามี)..."
                  className="w-full rounded-xl border border-[#d1d5db] px-3.5 py-2.5 text-sm outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#737300] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#5a5a00]"
              >
                <Send className="h-4 w-4" />
                ส่งข้อความถึงสำนักงานฯ
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
