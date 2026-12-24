"use client";

import { useState } from "react";
import { NewsCard } from "@/components/NewsCard";
import { NewsCarousel } from "@/components/NewsCarousel";
import { NEWS_GROUPS, NEWS_ITEMS } from "@/data/mockData";

const FEATURED = NEWS_ITEMS.slice(0, 3);
const ALL = "ข่าวทั้งหมด";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";

export function NewsList() {
  const [group, setGroup] = useState<string>(ALL);
  const items = group === ALL ? NEWS_ITEMS : NEWS_ITEMS.filter((n) => n.group === group);

  return (
    <div className="bg-white">
      <div className="mx-auto w-full px-3 py-10 min-[641px]:px-[30px] min-[641px]:py-12 min-[1441px]:max-w-[1920px] min-[1441px]:px-20">
        <section aria-labelledby="featured-news-title" className="mb-6 min-[641px]:mb-10 min-[1441px]:mb-16">
          <h2
            id="featured-news-title"
            className="mb-3.5 text-xl leading-none font-semibold text-[#1f2937] min-[641px]:mb-8 min-[641px]:text-[2.2rem]"
          >
            เรื่องเด่น
          </h2>
          <NewsCarousel items={FEATURED} label="เรื่องเด่น" />
        </section>

        <section aria-labelledby="latest-news-title">
          <h2 id="latest-news-title" className="sr-only">
            ข่าวล่าสุด
          </h2>
          {/* Pills on phones, underlined tabs from 641px */}
          <div
            role="group"
            aria-label="หมวดหมู่ข่าวสาร"
            className="mb-1.5 flex flex-wrap gap-2 min-[641px]:mb-7 min-[641px]:gap-8 min-[641px]:border-b-2 min-[641px]:border-[#f5f5f5] min-[1441px]:mb-12 min-[1441px]:gap-12"
          >
            {[ALL, ...NEWS_GROUPS].map((g) => {
              const active = g === group;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setGroup(g)}
                  className={`relative cursor-pointer rounded-full border px-4 py-[0.5625rem] text-[0.8375rem] whitespace-nowrap transition min-[641px]:rounded-none min-[641px]:border-0 min-[641px]:bg-transparent min-[641px]:px-0 min-[641px]:py-3.5 min-[641px]:text-base min-[641px]:font-medium min-[1441px]:py-5 min-[1441px]:text-[1.0625rem] ${FOCUS} ${
                    active
                      ? "border-[#cdcaa5] bg-[#cdcaa5] font-semibold text-[#1f2937] min-[641px]:text-[#737300]"
                      : "border-[#cdcaa5] bg-white text-[#656c79] hover:text-[#737300]"
                  }`}
                >
                  {g}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-1 rounded-t-full bg-[#737300] max-[640px]:hidden"
                    />
                  )}
                </button>
              );
            })}
          </div>
          <ul className="grid grid-cols-1 max-[640px]:divide-y max-[640px]:divide-[#e5e7eb] min-[641px]:grid-cols-2 min-[641px]:gap-5 min-[1441px]:grid-cols-3 min-[1441px]:gap-10">
            {items.map((news) => (
              <li key={news.id}>
                <NewsCard news={news} />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
