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
      <div className="mx-auto w-full px-3 py-10 sm:px-[30px] sm:py-14 min-[1441px]:max-w-[1920px] min-[1441px]:px-20!">
        <section aria-labelledby="featured-news-title" className="mb-10 sm:mb-12">
          <h2 id="featured-news-title" className="mb-5 text-2xl font-semibold text-[#2f2f26] sm:mb-7 sm:text-3xl">
            เรื่องเด่น
          </h2>
          <NewsCarousel items={FEATURED} label="เรื่องเด่น" />
        </section>

        <section aria-labelledby="latest-news-title">
          <h2 id="latest-news-title" className="sr-only">
            ข่าวล่าสุด
          </h2>
          <div role="group" aria-label="หมวดหมู่ข่าวสาร" className="flex flex-wrap gap-x-6 border-b border-[#ddd9cf] sm:gap-x-9">
            {[ALL, ...NEWS_GROUPS].map((g) => (
              <button
                key={g}
                type="button"
                aria-pressed={g === group}
                onClick={() => setGroup(g)}
                className={`-mb-px cursor-pointer border-b-2 px-0.5 py-3 text-sm font-medium sm:text-base ${FOCUS} ${
                  g === group ? "border-[#737300] text-[#454500]" : "border-transparent text-[#5a5a4c] hover:text-[#454500]"
                }`}
              >
                {g}
              </button>
            ))}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-6 lg:grid-cols-3 2xl:grid-cols-4">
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
