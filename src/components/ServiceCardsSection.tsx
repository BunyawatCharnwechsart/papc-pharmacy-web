"use client";

import { useState } from "react";
import {
  ArrowRight,
  ClipboardCheck,
  FilePlus2,
  MessageSquareWarning,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/mockData";

const ICONS = {
  apply: FilePlus2,
  renew: RefreshCw,
  track: ClipboardCheck,
  complaint: MessageSquareWarning,
};

export function ServiceCardsSection() {
  const [selected, setSelected] = useState<ServiceItem | null>(null);
  const [trackCode, setTrackCode] = useState("");
  const [trackResult, setTrackResult] = useState<string | null>(null);

  const openModal = (service: ServiceItem) => {
    setSelected(service);
    setTrackCode("");
    setTrackResult(null);
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackCode.trim()) return;
    setTrackResult(
      `คำขอ ${trackCode.trim().toUpperCase()} — สถานะปัจจุบัน: อยู่ระหว่างการตรวจประเมินโดยคณะผู้ตรวจประเมิน (ขั้นตอนที่ 3 จาก 5)`
    );
  };

  return (
    <section id="services" className="border-y border-[#dce2c1] bg-[#f4f7ee] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-[#a7a365] pb-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#737300]">
            งานบริการออนไลน์
          </span>
          <h2 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">
            บริการหลักสำหรับร้านยาและประชาชน
          </h2>
          <p className="mt-1.5 text-sm text-[#4b5563] sm:text-base">
            เลือกบริการที่ต้องการเพื่อเริ่มต้นดำเนินการ สมัครใหม่ ต่ออายุ ตรวจสอบสถานะ หรือแจ้งข้อร้องเรียน
          </p>
        </div>

        {/* 4 กล่องบริการหลักพอดี ไม่มีปุ่ม "ดูทั้งหมด" ตามบรีฟประชุม 15:00 น. */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id];
            return (
              <div
                key={service.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#737300] hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f0f4e0] text-[#737300] transition group-hover:bg-[#737300] group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#fbfdf0] px-2.5 py-1 text-xs font-medium text-[#454500] ring-1 ring-[#dce2c1]">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-[#1f2937]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                    {service.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openModal(service)}
                  className="mt-6 inline-flex items-center justify-between rounded-xl bg-[#fbfdf0] px-4 py-2.5 text-sm font-semibold text-[#454500] ring-1 ring-[#cdcaa5] transition group-hover:bg-[#737300] group-hover:text-white group-hover:ring-[#737300]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2937]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <div className="w-full max-w-lg rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#f0f4e0] px-2.5 py-0.5 text-xs font-semibold text-[#454500]">
                  {selected.badge}
                </span>
                <h3
                  id="service-modal-title"
                  className="mt-2 text-xl font-bold text-[#1f2937]"
                >
                  {selected.title}
                </h3>
                <p className="mt-1 text-sm text-[#6b7280]">{selected.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f3f4f6]"
                aria-label="ปิดหน้าต่าง"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#737300]">
                ขั้นตอนการดำเนินการ
              </div>
              {selected.steps.map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl bg-[#fbfdf0] p-3 text-sm text-[#374151] ring-1 ring-[#dce2c1]"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#737300] text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>

            {selected.id === "track" && (
              <form
                onSubmit={handleTrack}
                className="mt-5 rounded-xl bg-[#f4f7ee] p-4 ring-1 ring-[#dce2c1]"
              >
                <label className="block text-xs font-semibold text-[#3e4414]">
                  ทดลองค้นหาสถานะคำขอ (Mock Prototype)
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={trackCode}
                    onChange={(e) => setTrackCode(e.target.value)}
                    placeholder="เช่น REQ-2569-0142 หรือ กท.10245/2564"
                    className="flex-1 rounded-lg border border-[#cdcaa5] bg-white px-3 py-2 text-sm outline-none focus:border-[#737300]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#737300] px-4 py-2 text-sm font-medium text-white hover:bg-[#5a5a00]"
                  >
                    <Search className="h-4 w-4" />
                    ค้นหา
                  </button>
                </div>
                {trackResult && (
                  <p className="mt-3 rounded-lg bg-white p-3 text-xs font-medium text-[#3e4414] ring-1 ring-[#a7a365]">
                    {trackResult}
                  </p>
                )}
              </form>
            )}

            <div className="mt-6 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-xl px-4 py-2 text-sm font-medium text-[#4b5563] hover:bg-[#f3f4f6]"
              >
                ปิด
              </button>
              {selected.href && (
                <a
                  href={selected.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-[#737300] px-5 py-2 text-sm font-semibold text-white hover:bg-[#5a5a00]"
                >
                  ไปที่ระบบดำเนินการ
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
