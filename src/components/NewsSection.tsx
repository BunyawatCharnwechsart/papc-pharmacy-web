"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { NEWS_ITEMS, type NewsItem } from "@/data/mockData";

interface NewsSectionProps {
  showViewAll?: boolean;
}

export function NewsSection({ showViewAll = false }: NewsSectionProps) {
  const [activeNews, setActiveNews] = useState<NewsItem | null>(null);

  return (
    <section
      id="news"
      className="relative overflow-hidden bg-[#f7f7f0] pt-16 pb-24"
    >
      {/* Subtle decorative olive SVG wave matching HomeNewsSection */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 w-full opacity-45 sm:h-60"
      >
        <path
          fill="#e7e9cc"
          d="M0,128L80,144C160,160,320,192,480,181.3C640,171,800,117,960,101.3C1120,85,1280,107,1360,117.3L1440,128L1440,240L1360,240C1280,240,1120,240,960,240C800,240,640,240,480,240C320,240,160,240,80,240L0,240Z"
        />
        <path
          fill="#dce0b6"
          fillOpacity="0.6"
          d="M0,192L96,176C192,160,384,128,576,133.3C768,139,960,181,1152,186.7C1344,192,1400,160,1440,144L1440,240L0,240Z"
        />
      </svg>

      <div className="relative z-10 mx-auto w-full px-3 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 max-sm:mb-3.5">
          <h2 className="text-xl font-bold leading-none text-[#111827] sm:text-[2.2rem]">
            ข่าวสารและกิจกรรมล่าสุด
          </h2>
          {showViewAll && (
            <Link
              href="/news"
              className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold text-[#737300] transition hover:text-[#454500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:text-sm"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* แสดงข่าวประชาสัมพันธ์ 6 กล่อง (2 แถว x 3 คอลัมน์บน Desktop) ตามบรีฟประชุม */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS_ITEMS.map((news) => (
            <button
              key={news.id}
              type="button"
              onClick={() => setActiveNews(news)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-[20px] bg-white text-left shadow-[0_8px_20px_rgba(0,0,0,0.03)] transition duration-200 hover:-translate-y-[5px] hover:shadow-[0_12px_25px_rgba(0,0,0,0.08)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
            >
              <div className="relative h-[220px] w-full overflow-hidden bg-[#f0f4e0]">
                <Image
                  src={news.image}
                  alt={news.title}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-4 top-4 rounded-full bg-[#8a9040] px-4 py-[5.6px] text-[12.8px] font-medium text-white shadow-xs">
                  {news.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-6 pt-6 pb-8">
                <h3 className="mb-3 line-clamp-2 text-[1.15rem] font-bold leading-[1.4] text-[#111827] transition group-hover:text-[#737300]">
                  {news.title}
                </h3>
                <p className="line-clamp-2 text-[0.95rem] leading-[1.6] text-[#6b7280]">
                  {news.excerpt}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeNews && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2937]/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-[#6b7280]">
                  <span className="rounded-full bg-[#f0f4e0] px-2.5 py-0.5 font-semibold text-[#454500]">
                    {activeNews.category}
                  </span>
                  <span>{activeNews.date}</span>
                </div>
                <h3
                  id="news-modal-title"
                  className="mt-2 text-xl font-bold text-[#1f2937]"
                >
                  {activeNews.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveNews(null)}
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f3f4f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                aria-label="ปิดหน้าต่าง"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 leading-relaxed text-[#374151]">{activeNews.content}</p>

            <div className="mt-6 flex justify-end gap-2">
              <a
                href={activeNews.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-[#cdcaa5] bg-[#fbfdf0] px-4 py-2 text-sm font-semibold text-[#454500] hover:bg-[#f0f4e0]"
              >
                เปิดต้นฉบับ
              </a>
              <button
                type="button"
                onClick={() => setActiveNews(null)}
                className="rounded-xl bg-[#737300] px-5 py-2 text-sm font-semibold text-white hover:bg-[#5a5a00]"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
