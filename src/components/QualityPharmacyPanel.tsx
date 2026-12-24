"use client";

import { useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react";
import { PharmacyDialog, pharmacyMapUrl, type Pharmacy } from "./PharmacyDialog";
import styles from "./SidebarTabsSection.module.css";

// Snapshot of the public list at https://www.acc-pharm.com/Pharmacy (mockup data, loaded on demand)
interface PharmacyData {
  source: string;
  retrieved: string;
  regions: string[];
  provinceRegion: Record<string, string>;
  pharmacies: Pharmacy[];
}

const PAGE_SIZE = 10;
const fieldClass =
  "h-11 rounded-xl border border-[#e5e7eb] bg-white px-3 text-sm text-[#374151] outline-none transition focus:border-[#737300] focus-visible:ring-2 focus-visible:ring-[#737300]/30";

export function QualityPharmacyPanel() {
  const [data, setData] = useState<PharmacyData | null>(null);
  const [error, setError] = useState(false);
  const [region, setRegion] = useState("");
  const [province, setProvince] = useState("");
  const [draft, setDraft] = useState("");
  const [keyword, setKeyword] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Pharmacy | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/data/quality-pharmacies.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: PharmacyData) => alive && setData(d))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  const provinces = useMemo(() => {
    if (!data) return [];
    return Object.keys(data.provinceRegion)
      .filter((p) => !region || data.provinceRegion[p] === region)
      .sort((a, b) => a.localeCompare(b, "th"));
  }, [data, region]);

  const results = useMemo(() => {
    if (!data) return [];
    const q = keyword.trim().toLowerCase();
    return data.pharmacies.filter(
      (p) =>
        (!region || data.provinceRegion[p.province] === region) &&
        (!province || p.province === province) &&
        (!q || p.name.toLowerCase().includes(q) || p.address.toLowerCase().includes(q))
    );
  }, [data, region, province, keyword]);

  const totalPages = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
  const pageItems = results.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <h2 className={styles.mainHeading}>รายชื่อร้านยาคุณภาพ</h2>
      <p className={styles.subText}>
        ค้นหาร้านยาที่ผ่านการรับรองจากสำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม
        {data && ` ทั้งหมด ${data.pharmacies.length.toLocaleString("th-TH")} ร้านทั่วประเทศ`}
      </p>

      <form
        role="search"
        className="mb-5 grid gap-3 rounded-2xl bg-[#f9f9f9] p-4 sm:grid-cols-[1fr_1fr_2fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          setKeyword(draft);
          setPage(1);
        }}
      >
        <label className="flex flex-col gap-1 text-xs font-semibold text-[#6b7280]">
          ภาค
          <select
            className={fieldClass}
            value={region}
            onChange={(e) => {
              setRegion(e.target.value);
              setProvince("");
              setPage(1);
            }}
          >
            <option value="">ทุกภาค</option>
            {data?.regions.map((r) => (
              <option key={r} value={r}>
                ภาค{r}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-[#6b7280]">
          จังหวัด
          <select
            className={fieldClass}
            value={province}
            onChange={(e) => {
              setProvince(e.target.value);
              setPage(1);
            }}
          >
            <option value="">ทุกจังหวัด</option>
            {provinces.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-[#6b7280]">
          คำค้นหา
          <input
            type="search"
            className={fieldClass}
            placeholder="ชื่อร้าน หรือ ที่อยู่"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        </label>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-xl border border-[#737300] bg-[#737300] px-6 text-sm font-semibold text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          ค้นหา
        </button>
      </form>

      {error ? (
        <p className="py-8 text-center text-sm text-[#9ca3af]">โหลดรายชื่อไม่สำเร็จ กรุณาลองใหม่อีกครั้ง</p>
      ) : !data ? (
        <p className="py-8 text-center text-sm text-[#9ca3af]" role="status">
          กำลังโหลดรายชื่อร้านยาคุณภาพ…
        </p>
      ) : (
        <>
          <p className="mb-2 text-sm text-[#6b7280]" aria-live="polite">
            พบ {results.length.toLocaleString("th-TH")} ร้าน
          </p>
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#9ca3af]">ไม่พบร้านยาที่ค้นหา</p>
          ) : (
            <ul className="divide-y divide-[#f0f0e6] rounded-2xl ring-1 ring-[#eef1e2]">
              {pageItems.map((p, i) => (
                <li
                  key={`${p.name}-${(page - 1) * PAGE_SIZE + i}`}
                  className="relative flex items-start justify-between gap-4 px-4 py-3 transition first:rounded-t-2xl last:rounded-b-2xl hover:bg-[#fbfbf3]"
                >
                  <div className="min-w-0">
                    {/* after:inset-0 makes the whole row open the dialog; the map link sits above it */}
                    <button
                      type="button"
                      aria-haspopup="dialog"
                      onClick={() => setSelected(p)}
                      className="cursor-pointer text-left font-semibold text-[#1f2937] outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-[#737300]"
                    >
                      {p.name}
                    </button>
                    <p className="mt-0.5 text-sm leading-relaxed text-[#6b7280]">{p.address}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="hidden rounded-full bg-[#f5f5e8] px-3 py-1 text-xs font-medium text-[#737300] sm:inline">
                      {p.province}
                    </span>
                    <a
                      href={pharmacyMapUrl(p)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`แผนที่ร้าน ${p.name} (เปิดในแท็บใหม่)`}
                      title="แผนที่ตั้ง"
                      className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full text-[#737300] transition hover:bg-[#ecedd6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                    >
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </a>
                    <ChevronRight className="h-5 w-5 self-center text-[#9ca3af]" aria-hidden="true" />
                  </div>
                </li>
              ))}
            </ul>
          )}

          {results.length > PAGE_SIZE && (
            <nav className="mt-4 flex items-center justify-center gap-3" aria-label="เปลี่ยนหน้ารายชื่อ">
              <button
                type="button"
                onClick={() => setPage((n) => Math.max(1, n - 1))}
                disabled={page === 1}
                aria-label="หน้าก่อนหน้า"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#737300] transition hover:bg-[#f5f5e8] disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <span className="text-sm text-[#6b7280]">
                หน้า {page.toLocaleString("th-TH")} / {totalPages.toLocaleString("th-TH")}
              </span>
              <button
                type="button"
                onClick={() => setPage((n) => Math.min(totalPages, n + 1))}
                disabled={page === totalPages}
                aria-label="หน้าถัดไป"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#737300] transition hover:bg-[#f5f5e8] disabled:opacity-30 disabled:hover:bg-transparent"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </nav>
          )}

          <p className="mt-4 text-xs text-[#9ca3af]">
            ข้อมูลจาก{" "}
            <a
              href={data.source}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#737300] underline-offset-2 hover:underline"
            >
              ระบบ Acc-Pharm
            </a>{" "}
            ณ วันที่ 6 ธันวาคม 2569 (ข้อมูลตัวอย่างสำหรับ Mockup)
            <br />
            เบอร์โทรรวบรวมจากทะเบียนใบอนุญาตของ อย., ข้อมูลเปิดของหน่วยงานรัฐ, เว็บไซต์เครือร้านยา, OpenStreetMap และเว็บไซต์สาธารณะอื่น ณ วันที่ 24 ธันวาคม 2569
          </p>

          {selected && (
            <PharmacyDialog
              pharmacy={selected}
              region={data.provinceRegion[selected.province]}
              onClose={() => setSelected(null)}
            />
          )}
        </>
      )}
    </>
  );
}
