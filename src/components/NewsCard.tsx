import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import type { NewsItem } from "@/data/mockData";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";

export function NewsCard({ news, featured = false }: { news: NewsItem; featured?: boolean }) {
  return (
    <article
      className={`h-full overflow-hidden border border-[#ddd9cf] bg-white shadow-[0_1px_2px_rgba(59,59,48,0.05)] ${
        featured ? "grid grid-cols-1 rounded-3xl lg:grid-cols-[3fr_2fr]" : "flex flex-col rounded-2xl"
      }`}
    >
      <div className={`relative bg-[#f0eee9] ${featured ? "aspect-[21/9] sm:aspect-video lg:aspect-auto lg:min-h-[460px]" : "aspect-[16/10]"}`}>
        <Image
          src={news.image}
          alt=""
          fill
          sizes={
            featured
              ? "(min-width: 1024px) 60vw, 100vw"
              : "(min-width: 1536px) 25vw, (min-width: 1024px) 33vw, 50vw"
          }
          className="object-cover"
        />
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "p-4 sm:p-7 lg:p-8" : "p-3 sm:p-5"}`}>
        <div className={`flex flex-wrap items-center gap-x-3 text-[#5a5a4c] ${featured ? "mb-2 gap-y-1 text-sm sm:mb-3 sm:gap-y-2" : "mb-2 gap-y-1 text-xs sm:mb-3 sm:gap-y-2 sm:text-sm"}`}>
          <span className="rounded-full bg-[#f4f7ee] px-2.5 py-1 text-[11px] font-medium text-[#454500]">
            {news.category}
          </span>
          <span className="inline-flex items-center gap-1.5">
            {/\d/.test(news.date) && <CalendarDays className="h-4 w-4" aria-hidden="true" />}
            {news.date}
          </span>
        </div>
        <h3
          className={`leading-snug font-semibold text-[#2f2f26] ${featured ? "text-lg max-sm:line-clamp-2 sm:text-2xl" : "line-clamp-3 text-sm sm:line-clamp-2 sm:text-lg"}`}
          title={news.title}
        >
          {news.title}
        </h3>
        <p className={`leading-relaxed text-[#5a5a4c] ${featured ? "mt-2 text-sm max-sm:line-clamp-2 sm:mt-3 sm:text-base" : "mt-2 line-clamp-2 text-xs sm:mt-3 sm:line-clamp-3 sm:text-sm"}`}>
          {news.excerpt}
        </p>
        <div className="mt-auto flex justify-end pt-3 sm:pt-5">
          <Link
            href={`/news/${news.id}`}
            aria-label={`อ่านเพิ่มเติม ${news.title}`}
            className={`inline-flex min-h-9 items-center rounded-[10px] border border-[#cbc7b9] px-3.5 text-xs text-[#5a5a4c] transition hover:border-[#737300] hover:text-[#454500] max-sm:min-h-11 ${FOCUS}`}
          >
            อ่านเพิ่มเติม
          </Link>
        </div>
      </div>
    </article>
  );
}
