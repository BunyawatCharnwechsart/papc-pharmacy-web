"use client";

import { useState } from "react";
import { ArrowUpRight, Calendar, Newspaper, X } from "lucide-react";
import { NEWS_ITEMS, type NewsItem } from "@/data/mockData";

const OLIVE_ACCENTS = [
  "from-[#737300] to-[#454500]",
  "from-[#5a5a00] to-[#3e4414]",
  "from-[#8a9040] to-[#5a5a00]",
  "from-[#4b5320] to-[#2e3a1f]",
  "from-[#797a2e] to-[#454500]",
  "from-[#686805] to-[#3e4414]",
];

export function NewsSection() {
  const [activeNews, setActiveNews] = useState<NewsItem | null>(null);

  return (
    <section id="news" className="border-t border-[#dce2c1] bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-[#a7a365] pb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#737300]">
            <Newspaper className="h-4 w-4" />
            ข่าวประชาสัมพันธ์และองค์ความรู้
          </span>
          <h2 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">
            ข่าวสารและกิจกรรมล่าสุด
          </h2>
          <p className="mt-1.5 text-sm text-[#4b5563] sm:text-base">
            ติดตามข่าวประชาสัมพันธ์ ประกาศสำคัญ และบทความวิชาการจากสำนักงานรับรองร้านยาคุณภาพ
          </p>
        </div>

        {/* แสดงข่าวประชาสัมพันธ์ 6 กล่อง (2 แถว x 3 คอลัมน์บน Desktop) ตามบรีฟประชุม 15:00 น. */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {NEWS_ITEMS.map((news, idx) => (
            <article
              key={news.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#dce2c1] bg-white shadow-xs transition hover:-translate-y-0.5 hover:border-[#737300] hover:shadow-md"
            >
              <div
                className={`relative h-36 bg-gradient-to-br ${
                  OLIVE_ACCENTS[idx % OLIVE_ACCENTS.length]
                } p-5 text-white`}
              >
                <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
                  {news.category}
                </span>
                <div className="mt-6 flex items-center gap-1.5 text-xs text-white/90">
                  <Calendar className="h-3.5 w-3.5" />
                  {news.date}
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-semibold leading-snug text-[#1f2937] group-hover:text-[#737300]">
                    {news.title}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#4b5563]">
                    {news.excerpt}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveNews(news)}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-[#737300] hover:text-[#454500]"
                >
                  อ่านรายละเอียด
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </article>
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
                className="rounded-lg p-1.5 text-[#6b7280] hover:bg-[#f3f4f6]"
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
                rel="noreferrer"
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
