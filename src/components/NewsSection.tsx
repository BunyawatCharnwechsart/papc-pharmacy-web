import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewsCarousel } from "@/components/NewsCarousel";
import { NEWS_ITEMS } from "@/data/mockData";

export function NewsSection() {
  return (
    <section
      id="news"
      className="relative overflow-hidden bg-[#f7f7f0] pt-16 pb-24 max-sm:bg-white max-sm:pt-2 max-sm:pb-5"
    >
      {/* Subtle decorative olive SVG wave matching HomeNewsSection */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-44 w-full opacity-45 max-sm:hidden sm:h-60"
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

      <div className="relative z-10 mx-auto w-full px-3 sm:px-[30px] min-[1441px]:max-w-[1920px] min-[1441px]:px-20!">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 max-sm:mb-3">
          <h2 className="text-xl font-bold leading-none text-[#111827] sm:text-[2.2rem]">
            ข่าวสารและกิจกรรมล่าสุด
          </h2>
          <Link
            href="/news"
            className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold text-[#737300] transition hover:text-[#454500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:text-sm"
          >
            <span>ดูทั้งหมด</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <NewsCarousel items={NEWS_ITEMS} label="ข่าว" arrows />
      </div>
    </section>
  );
}
