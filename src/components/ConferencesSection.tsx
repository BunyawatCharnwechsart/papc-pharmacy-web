import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Monitor, Users } from "lucide-react";
import { CONFERENCES } from "@/data/mockData";

interface ConferencesSectionProps {
  showViewAll?: boolean;
}

export function ConferencesSection({ showViewAll = false }: ConferencesSectionProps) {
  return (
    <section id="conferences" className="bg-white py-16">
      <div className="mx-auto w-full px-3 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 max-sm:mb-3.5">
          <h2 className="text-xl font-bold leading-normal text-[#1f2937] sm:text-[2.1rem]">
            การประชุมวิชาการและพัฒนาศักยภาพเภสัชกร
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

        <div className="space-y-8">
          {CONFERENCES.map((conf) => (
            <article
              key={conf.id}
              className="flex flex-col gap-5 border-b border-[#a7a365] pb-8 md:flex-row md:items-start md:gap-8"
            >
              {/* Date column matching HomeMeetings reference */}
              <div className="flex shrink-0 items-baseline gap-2.5 md:min-w-[108px] md:flex-col md:items-center md:gap-1 md:pt-2 md:text-center">
                <span className="text-4xl font-extrabold leading-none text-[#1f2937] sm:text-5xl">
                  {conf.day}
                </span>
                <span className="text-xl font-semibold text-[#6b7280] sm:text-2xl">
                  {conf.month}
                </span>
              </div>

              {/* Details column */}
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-bold leading-[1.4] text-[#1f2937]">
                  <a
                    href={conf.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                  >
                    {conf.title}
                  </a>
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[15.2px] text-[#4b5563]">
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[#737300]" aria-hidden="true" />
                    {conf.date}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Monitor className="h-4 w-4 shrink-0 text-[#737300]" aria-hidden="true" />
                    รูปแบบ: {conf.format}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-4 w-4 shrink-0 text-[#737300]" aria-hidden="true" />
                    {conf.audience}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center rounded-lg border border-[#dce2c1] bg-[#fbfdf0] px-[12.8px] py-[6.4px] text-[13.6px] font-bold text-[#4b5320]">
                    {conf.cpeCredits}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#f3f4f6] px-3 py-1 text-xs font-medium text-[#374151]">
                    {conf.status}
                  </span>
                  <a
                    href={conf.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#737300] transition hover:text-[#454500] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                  >
                    ลงทะเบียน / ดูรายละเอียด
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Right image matching HomeMeetings 220x150 / 280x180 */}
              <a
                href={conf.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-[180px] w-full shrink-0 overflow-hidden rounded-2xl bg-[#f4f7ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] md:h-[150px] md:w-[220px] min-[1441px]:h-[180px] min-[1441px]:w-[280px]"
              >
                <Image
                  src={conf.image}
                  alt={conf.title}
                  fill
                  sizes="(min-width: 1441px) 280px, (min-width: 768px) 220px, 100vw"
                  className="object-cover transition duration-300 hover:scale-105"
                />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
