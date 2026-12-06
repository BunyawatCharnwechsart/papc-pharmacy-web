"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Download,
  ExternalLink,
  FileText,
  Search,
} from "lucide-react";
import { ANNOUNCEMENTS, type AnnouncementCategory } from "@/data/mockData";

const CATEGORIES: ("ทั้งหมด" | AnnouncementCategory)[] = [
  "ทั้งหมด",
  "ประกาศรับรองร้านยาคุณภาพ",
  "ระเบียบและหลักเกณฑ์",
  "คู่มือและแบบฟอร์ม",
  "แบบฟอร์มสำนักงานฯ",
];

interface AnnouncementsSectionProps {
  showViewAll?: boolean;
}

/** หน้าแรก (showViewAll) แสดงไม่เกินจำนวนนี้ ที่เหลือดูได้ที่ /announcements */
const HOME_LIMIT = 10;

export function AnnouncementsSection({ showViewAll = false }: AnnouncementsSectionProps) {
  const [category, setCategory] = useState<"ทั้งหมด" | AnnouncementCategory>("ทั้งหมด");
  const [search, setSearch] = useState("");
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const items = useMemo(() => {
    const q = search.trim().toLowerCase();
    const filtered = ANNOUNCEMENTS.filter((item) => {
      const matchCat = category === "ทั้งหมด" || item.category === category;
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.docNo.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
    return showViewAll ? filtered.slice(0, HOME_LIMIT) : filtered;
  }, [category, search, showViewAll]);

  return (
    <section id="announcements" className="bg-white py-16">
      <div className="mx-auto w-full px-3 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 max-sm:mb-3.5">
          <h2 className="text-xl font-bold leading-normal text-[#1f2937] sm:text-[2.1rem]">
            ประกาศรับรองร้านยาคุณภาพ ระเบียบ และคู่มือ
          </h2>
          {showViewAll && (
            <Link
              href="/announcements"
              className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold text-[#737300] transition hover:text-[#454500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:text-sm"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition sm:text-sm ${
                    active
                      ? "bg-[#737300] text-white shadow-xs"
                      : "bg-[#fbfdf0] text-[#4b5563] ring-1 ring-[#dce2c1] hover:bg-[#f0f4e0] hover:text-[#737300]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="ค้นหาเลขที่ประกาศหรือชื่อเอกสาร..."
              aria-label="ค้นหาเลขที่ประกาศหรือชื่อเอกสาร"
              className="h-12 w-full rounded-xl border border-[#d1d5db] bg-white pl-10 pr-4 text-[14.4px] text-[#1f2937] outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
            />
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[20px] bg-white shadow-[0_10px_30px_rgba(0,0,0,0.04)] ring-1 ring-[#eef1e2]">
          <div className="divide-y divide-[#eef1e2]">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 p-4 transition hover:bg-[#fbfdf0] sm:flex-row sm:items-center sm:px-6 sm:py-4"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f4e0] text-[#737300] ring-1 ring-[#dce2c1]">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#737300]">
                        {item.docNo}
                      </span>
                      <span className="rounded-md bg-[#f4f7ee] px-2 py-0.5 text-xs text-[#454500]">
                        {item.category}
                      </span>
                      {item.isNew && (
                        <span className="rounded-md bg-[#fef08a] px-2 py-0.5 text-xs font-semibold text-[#854d0e]">
                          ใหม่
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 text-sm font-semibold text-[#1f2937] sm:text-base">
                      {item.title}
                    </h3>
                    <div className="mt-1 flex items-center gap-3 text-xs text-[#6b7280]">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-[#8a9040]" aria-hidden="true" />
                        {item.date}
                      </span>
                      <span>• {item.fileSize}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center sm:pl-4">
                  {item.linkKind === "index" ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#cdcaa5] bg-[#fbfdf0] px-4 py-2 text-xs font-semibold text-[#454500] transition hover:border-[#737300] hover:bg-[#737300] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] sm:w-auto sm:text-sm"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      ไปหน้าดาวน์โหลดของสำนักงานฯ
                    </a>
                  ) : (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setDownloadedId(item.id)}
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#cdcaa5] bg-[#fbfdf0] px-4 py-2 text-xs font-semibold text-[#454500] transition hover:border-[#737300] hover:bg-[#737300] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] sm:w-auto sm:text-sm"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {downloadedId === item.id ? "เปิดเอกสารแล้ว" : "เปิดดูเอกสาร"}
                    </a>
                  )}
                </div>
              </div>
            ))}

            {items.length === 0 && (
              <div className="p-10 text-center text-sm text-[#6b7280]">
                ไม่พบประกาศหรือเอกสารที่ตรงกับเงื่อนไขการค้นหา
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
