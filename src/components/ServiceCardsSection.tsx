"use client";

import { useState } from "react";
import {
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
    <section
      id="services"
      className="bg-[#f9f9f6] py-14 max-sm:bg-white max-sm:pt-3 max-sm:pb-1 sm:pt-12 sm:pb-14"
    >
      <div className="mx-auto w-full px-3 max-sm:pr-0 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
        {/* 4 กล่องบริการหลักพอดี ไม่มีปุ่ม "ดูทั้งหมด" ตามบรีฟประชุม */}
        <div className="mb-8 max-sm:mb-3.5 max-sm:pr-3">
          <h2 className="text-xl font-bold leading-normal text-[#1f2937] sm:text-[2.1rem]">
            บริการหลักสำหรับร้านยาและประชาชน
          </h2>
        </div>

        <div
          role="region"
          aria-label="แถบเลื่อนบริการหลักสำหรับร้านยาและประชาชน"
          tabIndex={0}
          className="grid gap-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:flex max-sm:flex-nowrap max-sm:snap-x max-sm:snap-mandatory max-sm:gap-[10px] max-sm:overflow-x-auto max-sm:pt-0.5 max-sm:pr-3 max-sm:pb-2 max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((service) => {
            const Icon = ICONS[service.id];
            return (
              <button
                key={service.id}
                type="button"
                onClick={() => openModal(service)}
                className="group relative flex min-h-[240px] cursor-pointer flex-col justify-end rounded-[20px] bg-white p-8 text-left shadow-[0_10px_30px_rgba(0,0,0,0.03)] transition duration-200 hover:-translate-y-2 hover:shadow-[0_15px_40px_rgba(0,0,0,0.07)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:min-h-0 max-sm:min-w-0 max-sm:flex-[0_0_110px] max-sm:snap-start max-sm:items-center max-sm:justify-start max-sm:rounded-[15px] max-sm:bg-[#f4f5f2] max-sm:px-[6px] max-sm:pt-[18px] max-sm:pb-[14px] max-sm:text-center max-sm:shadow-none max-sm:hover:translate-y-0 max-sm:hover:shadow-none"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-6 flex size-[83px] items-center justify-center rounded-full bg-[linear-gradient(219deg,#f2f1e4,#cdcaa5)] text-[#737300] transition duration-200 group-hover:scale-105 max-sm:static max-sm:mx-auto max-sm:mb-[10px] max-sm:size-[56px]"
                >
                  <Icon className="size-[44px] stroke-[1.4] max-sm:size-7" />
                </span>

                <div className="pt-[88px] max-sm:w-full max-sm:pt-0">
                  <h3 className="mb-2.5 text-[22px] font-bold leading-[1.2] text-[#797a2e] max-sm:mb-0 max-sm:w-full max-sm:truncate max-sm:text-[13px] max-sm:leading-[1.3] sm:text-[24px]">
                    {service.title}
                  </h3>
                  <p className="line-clamp-3 text-[13px] leading-[1.4] text-[#444] max-sm:hidden">
                    {service.description}
                  </p>
                </div>
              </button>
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
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f3f4f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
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
                  rel="noopener noreferrer"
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
