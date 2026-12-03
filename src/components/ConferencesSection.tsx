import { ArrowUpRight, CalendarDays, GraduationCap, Monitor, Users } from "lucide-react";
import { CONFERENCES } from "@/data/mockData";

export function ConferencesSection() {
  return (
    <section id="conferences" className="border-t border-[#dce2c1] bg-[#fbfdf0] py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HomeMeetings header styling matching pharmacy-web-olive.vercel.app */}
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-[#a7a365] pb-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#737300]">
              <GraduationCap className="h-4 w-4" />
              การประชุมวิชาการและอบรม
            </span>
            <h2 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">
              การประชุมวิชาการและพัฒนาศักยภาพเภสัชกร
            </h2>
            <p className="mt-1.5 text-sm text-[#4b5563] sm:text-base">
              กำหนดการประชุมวิชาการ วันร้านยาคุณภาพ และหลักสูตรอบรมผู้มีหน้าที่ปฏิบัติการในร้านยา
            </p>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {CONFERENCES.map((conf) => (
            <div
              key={conf.id}
              className="flex flex-col justify-between rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-[#737300] hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#f0f4e0] px-3 py-1 text-xs font-semibold text-[#454500] ring-1 ring-[#cdcaa5]">
                    {conf.status}
                  </span>
                  <span className="text-xs font-semibold text-[#737300]">{conf.cpeCredits}</span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-[#1f2937]">
                  {conf.title}
                </h3>

                <div className="mt-4 space-y-2 border-t border-[#eef1e2] pt-4 text-xs text-[#4b5563] sm:text-sm">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[#737300]" />
                    <span>{conf.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 shrink-0 text-[#737300]" />
                    <span>รูปแบบ: {conf.format}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-[#737300]" />
                    <span>{conf.audience}</span>
                  </div>
                </div>
              </div>

              <a
                href={conf.url}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#737300] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5a5a00]"
              >
                ลงทะเบียน / ดูรายละเอียด
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
