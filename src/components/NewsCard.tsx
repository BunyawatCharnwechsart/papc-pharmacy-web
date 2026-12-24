import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import type { NewsItem } from "@/data/mockData";

// Layout follows https://web.pharmacycouncil.org/news.
// Breakpoints there: 641px (tablet), 1025px (desktop), 1441px (wide).

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";
const BADGE = "rounded-full border border-[#bfdbfe] bg-[#dbeafe] text-[0.6875rem] font-semibold whitespace-nowrap text-[#1e40af]";

/** The mock data has some non-date labels in `date`; only real dates get the calendar icon. */
function NewsDate({ date, className }: { date: string; className: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      {/\d/.test(date) && <CalendarDays className="size-3.5 shrink-0" aria-hidden="true" />}
      {date}
    </span>
  );
}

/** One slide of "เรื่องเด่น". On phones the title sits on the image and the carousel shows the link. */
export function FeaturedNewsCard({ news }: { news: NewsItem }) {
  return (
    <article className="@container relative flex h-full flex-col bg-white min-[1025px]:flex-row">
      <div className="relative aspect-video overflow-hidden rounded-[1.125rem] bg-[#f5f5f5] min-[641px]:rounded-none min-[1025px]:max-h-[34.1875rem] min-[1025px]:flex-[65_1_0%]">
        <Image
          src={news.image}
          alt=""
          fill
          sizes="(min-width: 1025px) 65vw, 100vw"
          className="object-cover"
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-3/4 bg-linear-to-t from-black/80 to-transparent min-[641px]:hidden"
        />
        <span className="absolute top-2.5 left-2.5 rounded-full bg-[#737300] px-2.5 py-[0.1875rem] text-[0.71875rem] font-semibold text-white min-[641px]:hidden">
          เรื่องเด่น
        </span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col pt-4 min-[641px]:px-8 min-[641px]:pt-6 min-[641px]:pb-7 min-[1025px]:flex-[35_1_0%] min-[1025px]:justify-center min-[1025px]:p-8 min-[1441px]:p-10">
        <div className="max-[640px]:absolute max-[640px]:inset-x-0 max-[640px]:top-0 max-[640px]:flex max-[640px]:h-[56.25cqw] max-[640px]:flex-col max-[640px]:justify-end max-[640px]:px-3.5 max-[640px]:pb-3 max-[640px]:text-white">
          <div className="mb-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 min-[641px]:mb-3.5 min-[1025px]:mb-4 min-[1025px]:gap-x-4">
            <span className={`${BADGE} px-3 py-1`}>{news.category}</span>
            <NewsDate date={news.date} className="text-[0.71875rem] min-[641px]:text-sm min-[641px]:text-[#656c79]" />
          </div>
          <h3
            title={news.title}
            className="line-clamp-2 text-[1.01875rem] leading-[1.35] font-semibold min-[641px]:text-xl min-[641px]:leading-[1.875rem] min-[641px]:text-[#1f2937] min-[1025px]:line-clamp-3 min-[1025px]:text-2xl min-[1025px]:leading-[1.35] min-[1441px]:text-[1.75rem]"
          >
            {news.title}
          </h3>
        </div>
        <p className="line-clamp-2 text-[0.9rem] leading-normal text-[#656c79] min-[641px]:mt-2.5 min-[641px]:mb-4 min-[641px]:text-sm min-[641px]:leading-6 min-[641px]:text-[#4b5563] min-[1025px]:mb-6 min-[1025px]:mt-4 min-[1025px]:line-clamp-3 min-[1025px]:text-base min-[1025px]:leading-[1.7] min-[1441px]:text-lg min-[1441px]:leading-[1.7]">
          {news.excerpt}
        </p>
        <Link
          href={`/news/${news.id}`}
          aria-label={`อ่านเพิ่มเติม: ${news.title}`}
          className={`mt-auto self-end rounded-xl border border-[#e5e7eb] px-[1.625rem] py-2.5 text-sm font-semibold text-[#1f2937] transition hover:border-[#737300] hover:bg-[#737300] hover:text-white max-[640px]:hidden min-[1025px]:mt-0 min-[1025px]:px-10 min-[1025px]:text-base min-[1441px]:py-3.5 ${FOCUS}`}
        >
          อ่านเพิ่มเติม
        </Link>
      </div>
    </article>
  );
}

/** List card: a row with a small image on phones, a full card from 641px. The whole card is the link. */
export function NewsCard({ news }: { news: NewsItem }) {
  return (
    <Link
      href={`/news/${news.id}`}
      className={`group flex h-full items-center gap-3.5 py-3.5 min-[641px]:flex-col min-[641px]:items-stretch min-[641px]:gap-0 min-[641px]:overflow-hidden min-[641px]:rounded-[1.25rem] border-[#00000008] min-[641px]:border min-[641px]:bg-white min-[641px]:py-0 min-[641px]:shadow-[0_4px_20px_rgb(0_0_0/0.04)] min-[641px]:transition min-[641px]:duration-400 min-[641px]:hover:-translate-y-2 min-[641px]:hover:border-[#737300]/10 min-[641px]:hover:shadow-[0_20px_40px_rgb(0_0_0/0.08)] motion-reduce:transform-none ${FOCUS}`}
    >
      <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-[0.875rem] bg-[#f5f5f5] min-[641px]:w-full min-[641px]:rounded-none">
        <Image
          src={news.image}
          alt=""
          fill
          sizes="(min-width: 1441px) 30vw, (min-width: 641px) 45vw, 128px"
          className="object-cover transition duration-700 min-[641px]:group-hover:scale-110 motion-reduce:transform-none"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col min-[641px]:p-4 min-[1441px]:p-6">
        <div className="mb-1 flex flex-wrap items-center gap-x-2 gap-y-1 min-[641px]:mb-2.5 min-[641px]:justify-between min-[1441px]:mb-4">
          <span className={`${BADGE} px-2 py-0.5 min-[641px]:px-3 min-[641px]:py-1`}>{news.category}</span>
          <NewsDate date={news.date} className="text-[0.71875rem] font-medium text-[#656c79] min-[641px]:text-xs" />
        </div>
        <h3
          title={news.title}
          className="line-clamp-2 text-[0.95rem] leading-[1.35] font-semibold text-[#1f2937] transition-colors min-[641px]:text-base min-[641px]:leading-6 min-[641px]:group-hover:text-[#737300] min-[1441px]:text-xl min-[1441px]:leading-[1.4]"
        >
          {news.title}
        </h3>
        <p className="mt-1 line-clamp-1 text-[0.78125rem] leading-[1.4] text-[#656c79] min-[641px]:mt-2 min-[641px]:line-clamp-3 min-[641px]:text-sm min-[641px]:leading-5 min-[641px]:text-[#4b5563] min-[1441px]:mt-3 min-[1441px]:text-[0.9375rem] min-[1441px]:leading-[1.6]">
          {news.excerpt}
        </p>
        <div className="mt-auto flex justify-end pt-3 max-[640px]:hidden min-[1441px]:pt-5">
          <span
            aria-hidden="true"
            className="rounded-lg border border-[#e5e7eb] px-5 py-[0.4375rem] text-sm font-semibold text-[#737300] transition duration-300 group-hover:border-[#737300] group-hover:bg-[#737300] group-hover:text-white"
          >
            อ่านเพิ่มเติม
          </span>
        </div>
      </div>
    </Link>
  );
}
