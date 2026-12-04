"use client";

import { useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  Search,
  Store,
  Users,
} from "lucide-react";
import {
  ABOUT_HISTORY,
  BOARD_MEMBERS,
  CONTACT_INFO,
  QUALITY_PHARMACIES,
  VISION_MISSION,
} from "@/data/mockData";

type TabId = "history" | "vision" | "board" | "directory";

const TABS: { id: TabId; label: string; icon: typeof Building2 }[] = [
  { id: "history", label: "ประวัติความเป็นมา", icon: Building2 },
  { id: "vision", label: "วิสัยทัศน์และพันธกิจ", icon: Compass },
  { id: "board", label: "คณะกรรมการบริหาร", icon: Users },
  { id: "directory", label: "รายชื่อร้านยาคุณภาพ", icon: Store },
];

export function AboutAndDirectorySection() {
  const [activeTab, setActiveTab] = useState<TabId>("history");
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState("ทั้งหมด");

  const provinces = useMemo(
    () => ["ทั้งหมด", ...Array.from(new Set(QUALITY_PHARMACIES.map((p) => p.province)))],
    []
  );

  const filteredPharmacies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return QUALITY_PHARMACIES.filter((p) => {
      const matchProvince = province === "ทั้งหมด" || p.province === province;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.licenseNo.toLowerCase().includes(q) ||
        p.certNo.toLowerCase().includes(q) ||
        p.province.toLowerCase().includes(q);
      return matchProvince && matchQuery;
    });
  }, [query, province]);

  return (
    <section
      id="about"
      className="mx-auto w-full px-3 py-14 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5"
    >
      <div className="mb-8 border-b border-[#a7a365] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#737300]">
          เกี่ยวกับสำนักงานฯ และเครือข่ายร้านยา
        </span>
        <h2 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">
          สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม
        </h2>
        <p className="mt-1.5 text-sm text-[#4b5563] sm:text-base">
          ข้อมูลหน่วยงานตามข้อบังคับสภาเภสัชกรรม พ.ศ. 2558 คณะกรรมการรับรองคุณภาพร้านยา และระบบค้นหารายชื่อร้านยาคุณภาพ
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="tablist"
        aria-label="ข้อมูลสำนักงานและรายชื่อร้านยาคุณภาพ"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                active
                  ? "bg-[#737300] text-white shadow-sm"
                  : "bg-white text-[#4b5563] ring-1 ring-[#dce2c1] hover:bg-[#f0f4e0] hover:text-[#737300]"
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-sm sm:p-8">
        {activeTab === "history" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              <h3 className="text-xl font-semibold text-[#1f2937]">
                ประวัติความเป็นมาของสำนักงานรับรองคุณภาพร้านยา (สรร.)
              </h3>
              {ABOUT_HISTORY.map((paragraph, idx) => (
                <p key={idx} className="leading-relaxed text-[#4b5563]">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="rounded-xl bg-[#f4f7ee] p-5 ring-1 ring-[#dce2c1] lg:col-span-4">
              <h4 className="text-base font-semibold text-[#3e4414]">
                มาตรฐานที่ร้านยาคุณภาพต้องผ่าน
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#3e4414]/90">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#737300]" />
                  <span>หมวดสถานที่ อุปกรณ์ และบุคลากรตามมาตรฐาน GPP</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#737300]" />
                  <span>การควบคุมคุณภาพยาและบริการเภสัชกรรมครบ 40 ข้อ</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#737300]" />
                  <span>ผ่านข้อกำหนด Critical Defect ทุกข้อและคะแนนรวม ≥ 70%</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#737300]" />
                  <span>งานพัฒนาคุณภาพ (QA) และการตรวจรักษามาตรฐานหลังรับรอง</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === "vision" && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="rounded-xl bg-gradient-to-br from-[#737300] to-[#454500] p-6 text-white lg:col-span-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#f0f4e0]">
                วิสัยทัศน์ (Vision)
              </div>
              <p className="mt-3 text-lg font-medium leading-relaxed sm:text-xl">
                “{VISION_MISSION.vision}”
              </p>
            </div>
            <div className="lg:col-span-7">
              <h3 className="text-xl font-semibold text-[#1f2937]">พันธกิจและอำนาจหน้าที่หลัก</h3>
              <ul className="mt-4 space-y-3">
                {VISION_MISSION.missions.map((mission, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-xl bg-[#fbfdf0] p-3.5 text-sm text-[#374151] ring-1 ring-[#dce2c1]"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#737300] text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{mission}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {activeTab === "board" && (
          <div>
            <div className="mb-5">
              <h3 className="text-xl font-semibold text-[#1f2937]">
                คณะกรรมการรับรองคุณภาพร้านยา สภาเภสัชกรรม
              </h3>
              <p className="mt-1 text-sm text-[#6b7280]">
                รายนามคณะกรรมการตามข้อมูลบนเว็บไซต์สำนักงานรับรองร้านยาคุณภาพ (วาระคราวละ 4 ปี)
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {BOARD_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="rounded-xl border border-[#dce2c1] bg-[#fbfdf0] p-5 transition hover:border-[#737300] hover:bg-white"
                >
                  <div className="inline-flex rounded-lg bg-[#f0f4e0] px-2.5 py-1 text-xs font-semibold text-[#454500]">
                    {member.role}
                  </div>
                  <div className="mt-3 text-base font-semibold text-[#1f2937]">
                    {member.title}
                  </div>
                  <p className="mt-1 text-sm text-[#6b7280]">{member.department}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "directory" && (
          <div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-[#1f2937]">
                  ตรวจสอบรายชื่อร้านยาคุณภาพ
                </h3>
                <p className="text-sm text-[#6b7280]">
                  ค้นหาด้วยชื่อร้านยา เลขที่ใบอนุญาต (ขย.5) เลขที่ใบรับรอง หรือจังหวัด
                </p>
              </div>
              <a
                href={CONTACT_INFO.pharmacyListUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#737300] underline-offset-4 hover:underline"
              >
                เปิดฐานข้อมูลร้านยาคุณภาพฉบับเต็ม (acc-pharm.com) →
              </a>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ค้นหาชื่อร้านยา, เลข ขย.5 หรือเลขใบรับรอง..."
                  className="w-full rounded-xl border border-[#d1d5db] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1f2937] outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
                />
              </div>
              <select
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                aria-label="กรองตามจังหวัด"
                className="rounded-xl border border-[#d1d5db] bg-white px-4 py-2.5 text-sm text-[#374151] outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#f0f4e0]"
              >
                {provinces.map((prov) => (
                  <option key={prov} value={prov}>
                    จังหวัด: {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-5 overflow-x-auto rounded-xl border border-[#e5e7eb]">
              <table className="min-w-full divide-y divide-[#e5e7eb] text-left text-sm">
                <thead className="bg-[#f4f7ee] text-xs font-semibold text-[#3e4414]">
                  <tr>
                    <th className="px-4 py-3">ชื่อร้านยาคุณภาพ</th>
                    <th className="px-4 py-3">เลข ขย.5</th>
                    <th className="px-4 py-3">เลขที่ใบรับรอง</th>
                    <th className="px-4 py-3">พื้นที่</th>
                    <th className="px-4 py-3">วันหมดอายุ</th>
                    <th className="px-4 py-3">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f3f4f6] bg-white">
                  {filteredPharmacies.map((p) => (
                    <tr key={p.id} className="hover:bg-[#fbfdf0]">
                      <td className="min-w-48 px-4 py-3 font-medium text-[#1f2937]">{p.name}</td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-[#4b5563]">
                        {p.licenseNo}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 font-mono text-xs font-semibold text-[#737300]">
                        {p.certNo}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[#4b5563]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#8a9040]" />
                          {p.district}, {p.province}
                        </span>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[#4b5563]">
                        {p.validUntil}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                            p.status === "รับรองอยู่"
                              ? "bg-[#f0f4e0] text-[#454500]"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {p.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {filteredPharmacies.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-[#6b7280]">
                        ไม่พบข้อมูลร้านยาคุณภาพที่ตรงกับคำค้นหา
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
