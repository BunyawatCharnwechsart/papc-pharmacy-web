import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Monitor, Users } from "lucide-react";
import { CONFERENCES, type ConferenceItem } from "@/data/mockData";

interface ConferencesSectionProps {
  showViewAll?: boolean;
  heading?: string;
  items?: ConferenceItem[];
  /** Phones (<=640px): show the items as a two-column card grid instead of the swipe rail. */
  mobileGrid?: boolean;
}

/** Links that leave the site open in a new tab; /meetings/[id] stays in this tab. */
const linkTarget = (url: string) =>
  url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};

export function ConferencesSection({
  showViewAll = false,
  heading = "การประชุมวิชาการและพัฒนาศักยภาพเภสัชกร",
  items = CONFERENCES,
  mobileGrid = false,
}: ConferencesSectionProps) {
  return (
    <section id="conferences" className="bg-white py-16 max-sm:pt-5 max-sm:pb-2">
      <div className={`mx-auto w-full px-3 ${mobileGrid ? "" : "max-sm:pr-0"} sm:px-[30px] min-[1441px]:max-w-[1920px] min-[1441px]:px-20!`}>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 max-sm:mb-3.5 max-sm:pr-3">
          <h2 className="text-xl font-bold leading-normal text-[#1f2937] sm:text-[2.1rem]">
            {heading}
          </h2>
          {showViewAll && (
            <Link
              href="/conferences"
              className="inline-flex shrink-0 items-center gap-1.5 text-base font-semibold text-[#737300] transition hover:text-[#454500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:text-sm"
            >
              <span>ดูทั้งหมด</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div
          role="region"
          aria-label={`แถบเลื่อน${heading}`}
          tabIndex={0}
          className={`${mobileGrid ? "max-sm:hidden" : ""} space-y-8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:flex max-sm:flex-row max-sm:snap-x max-sm:snap-mandatory max-sm:gap-3 max-sm:space-y-0 max-sm:overflow-x-auto max-sm:pr-3 max-sm:pb-[5.6px] max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden`}
        >
          {items.map((conf) => (
            <article
              key={conf.id}
              className="relative flex flex-col gap-5 border-b border-[#a7a365] pb-8 max-sm:grid max-sm:flex-[0_0_88%] max-sm:shrink-0 max-sm:snap-start max-sm:grid-cols-[118px_minmax(0,1fr)] max-sm:items-center max-sm:gap-x-[11.2px] max-sm:gap-y-[5.6px] max-sm:rounded-[20px] max-sm:border-b-0 max-sm:bg-[#f9fafb] max-sm:py-2 max-sm:pr-[10px] max-sm:pl-2 md:flex-row md:items-start md:gap-8"
            >
              {/* Date column matching HomeMeetings reference (overlaid badge on mobile <=640px) */}
              <div className="flex shrink-0 items-baseline gap-2.5 max-sm:absolute max-sm:top-4 max-sm:left-4 max-sm:z-10 max-sm:min-w-[44px] max-sm:flex-col max-sm:items-center max-sm:gap-0 max-sm:rounded-[14px] max-sm:bg-white max-sm:px-2 max-sm:pt-1.5 max-sm:pb-[5px] max-sm:shadow-[0_4px_12px_rgba(17,24,39,0.08)] md:min-w-[108px] md:flex-col md:items-center md:gap-1 md:pt-2 md:text-center">
                <span className="text-4xl font-extrabold leading-none text-[#1f2937] max-sm:text-[23.2px] sm:text-5xl">
                  {conf.day}
                </span>
                <span className="text-xl font-semibold text-[#6b7280] max-sm:text-[11.5px] max-sm:leading-[1.5] sm:text-2xl">
                  {conf.month}
                </span>
              </div>

              {/* Details column */}
              <div className="min-w-0 flex-1 max-sm:col-start-2 max-sm:row-start-1">
                <h3 className="text-xl font-bold leading-[1.4] text-[#1f2937] max-sm:line-clamp-2 max-sm:text-[15.2px] max-sm:leading-[1.35]">
                  <a
                    href={conf.url}
                    {...linkTarget(conf.url)}
                    className="transition hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                  >
                    {conf.title}
                  </a>
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15.2px] text-[#4b5563] max-sm:mt-1.5 max-sm:flex-col max-sm:items-start max-sm:gap-1 max-sm:text-[12.48px] max-sm:leading-[1.5] max-sm:text-[#6b7280]">
                  <span className="inline-flex max-w-full items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[#737300] max-sm:h-3.5 max-sm:w-3.5" aria-hidden="true" />
                    <span className="max-sm:truncate">{conf.date}</span>
                  </span>
                  <span className="inline-flex max-w-full items-center gap-1.5">
                    <Monitor className="h-4 w-4 shrink-0 text-[#737300] max-sm:h-3.5 max-sm:w-3.5" aria-hidden="true" />
                    <span className="max-sm:truncate">รูปแบบ: {conf.format}</span>
                  </span>
                  <span className="inline-flex max-w-full items-center gap-1.5 max-sm:hidden">
                    <Users className="h-4 w-4 shrink-0 text-[#737300]" aria-hidden="true" />
                    <span>{conf.audience}</span>
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 max-sm:mt-2 max-sm:gap-1.5">
                  <span className="inline-flex items-center rounded-lg border border-[#dce2c1] bg-[#fbfdf0] px-[12.8px] py-[6.4px] text-[13.6px] font-bold text-[#4b5320] max-sm:absolute max-sm:bottom-4 max-sm:left-4 max-sm:z-10 max-sm:rounded-full max-sm:border-0 max-sm:bg-[#737300] max-sm:px-[8.8px] max-sm:py-[3.5px] max-sm:text-[10.88px] max-sm:leading-[1.5] max-sm:text-white">
                    {conf.cpeCredits}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#f3f4f6] px-3 py-1 text-xs font-medium text-[#374151] max-sm:px-2 max-sm:py-[3px] max-sm:text-[11px] max-sm:text-[#6b7280]">
                    {conf.status}
                  </span>
                  <a
                    href={conf.url}
                    {...linkTarget(conf.url)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#737300] transition hover:text-[#454500] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:text-xs"
                  >
                    <span className="max-sm:hidden">ลงทะเบียน / ดูรายละเอียด</span>
                    <span className="hidden max-sm:inline">รายละเอียด</span>
                    <ArrowUpRight className="h-4 w-4 max-sm:h-3.5 max-sm:w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right image on desktop / left 118x136 image on mobile rail */}
              <a
                href={conf.url}
                {...linkTarget(conf.url)}
                className="relative block h-[180px] w-full shrink-0 overflow-hidden rounded-2xl bg-[#f4f7ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:col-start-1 max-sm:row-start-1 max-sm:h-full max-sm:min-h-[136px] max-sm:w-[118px] md:h-[150px] md:w-[220px] min-[1441px]:h-[180px] min-[1441px]:w-[280px]"
              >
                <Image
                  src={conf.image}
                  alt={conf.title}
                  fill
                  sizes="(min-width: 1441px) 280px, (min-width: 768px) 220px, 118px"
                  className="object-cover transition duration-300 hover:scale-105"
                />
              </a>
            </article>
          ))}
        </div>
        {mobileGrid && (
          <ul className="mb-6 grid grid-cols-2 gap-3 sm:hidden" aria-label={heading}>
            {items.map((conf) => (
              <li key={conf.id} className="min-w-0">
                <a
                  href={conf.url}
                  {...linkTarget(conf.url)}
                  className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#ecefe2] bg-[#f9fafb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                >
                  <span className="relative block aspect-[4/3] w-full bg-[#f4f7ee]">
                    <Image src={conf.image} alt="" fill sizes="50vw" className="object-cover" />
                    <span className="absolute top-2 left-2 flex min-w-[40px] flex-col items-center rounded-xl bg-white px-1.5 pt-1 pb-0.5 shadow-[0_4px_12px_rgba(17,24,39,0.08)]">
                      <span className="text-[17px] font-extrabold leading-none text-[#1f2937]">{conf.day}</span>
                      <span className="text-[10px] leading-[1.6] text-[#6b7280]">{conf.month}</span>
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col gap-1.5 p-2.5">
                    <span className="line-clamp-3 text-[13.5px] font-bold leading-[1.35] text-[#1f2937]">
                      {conf.title}
                    </span>
                    <span className="flex items-center gap-1 text-[11.5px] text-[#6b7280]">
                      <CalendarDays className="h-3.5 w-3.5 shrink-0 text-[#737300]" aria-hidden="true" />
                      <span className="truncate">{conf.date}</span>
                    </span>
                    <span className="mt-auto flex flex-wrap gap-1 pt-1">
                      <span className="rounded-full bg-[#737300] px-2 py-[2px] text-[10.5px] font-semibold text-white">
                        {conf.cpeCredits}
                      </span>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
