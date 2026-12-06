"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronDown, FileText, LayoutGrid, ListFilter, Search } from "lucide-react";
import { ANNOUNCEMENTS, type AnnouncementCategory } from "@/data/mockData";
import styles from "./DocumentLibrarySection.module.css";

// Layout ported 1:1 from https://pharmacy-web-olive.vercel.app/laws,
// filled with this office's documents (ANNOUNCEMENTS) instead of Pharmacy Council laws.

const CATEGORIES: AnnouncementCategory[] = [
  "ประกาศรับรองร้านยาคุณภาพ",
  "ระเบียบและหลักเกณฑ์",
  "คู่มือและแบบฟอร์ม",
  "แบบฟอร์มสำนักงานฯ",
];
type CategoryFilter = "all" | AnnouncementCategory;

const isYear = (d: string) => /^\d{4}$/.test(d);
const yearLabel = (d: string) => (isYear(d) ? `พ.ศ. ${d}` : d);
const YEARS = Array.from(new Set(ANNOUNCEMENTS.map((a) => a.date).filter(isYear))).sort((a, b) => +b - +a);

interface DropdownProps<T extends string> {
  label: string;
  icon: React.ReactNode;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}

function Dropdown<T extends string>({ label, icon, options, value, onChange }: DropdownProps<T>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className={styles.dropdown} ref={ref}>
      <button
        type="button"
        className={styles.dropdownBtn}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {icon}
        <span>{label}</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      {open && (
        <ul className={styles.dropdownMenu}>
          {options.map((o) => (
            <li key={o.value}>
              <button
                type="button"
                className={`${styles.dropdownItem} ${o.value === value ? styles.dropdownItemActive : ""}`}
                aria-pressed={o.value === value}
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
              >
                {o.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function DocumentLibrarySection() {
  const [category, setCategory] = useState<CategoryFilter>(CATEGORIES[0]);
  const [year, setYear] = useState<string>("all");
  const [draft, setDraft] = useState("");
  const [keyword, setKeyword] = useState("");
  const [newestFirst, setNewestFirst] = useState(true);

  const groups = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const items = ANNOUNCEMENTS.filter(
      (a) =>
        (category === "all" || a.category === category) &&
        (year === "all" || a.date === year) &&
        (!q || a.title.toLowerCase().includes(q) || a.docNo.toLowerCase().includes(q))
    );
    const map = new Map<string, typeof items>();
    for (const a of items) map.set(a.date, [...(map.get(a.date) ?? []), a]);
    const keys = [...map.keys()].sort((a, b) => {
      if (isYear(a) && isYear(b)) return newestFirst ? +b - +a : +a - +b;
      if (isYear(a)) return -1;
      if (isYear(b)) return 1;
      return 0;
    });
    return { total: items.length, list: keys.map((k) => ({ key: k, items: map.get(k)! })) };
  }, [category, year, keyword, newestFirst]);

  const categoryOptions: { value: CategoryFilter; label: string }[] = [
    { value: "all", label: "ทั้งหมด" },
    ...CATEGORIES.map((c) => ({ value: c, label: c })),
  ];
  const yearOptions = [{ value: "all", label: "ทุกปี" }, ...YEARS.map((y) => ({ value: y, label: `พ.ศ. ${y}` }))];

  return (
    <section className={styles.section} aria-labelledby="doc-library-heading">
      <div className={styles.searchSection}>
        <div className={styles.searchContainer}>
          <form
            className={styles.searchWrapper}
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              setKeyword(draft);
            }}
          >
            <h2 id="doc-library-heading" className={styles.searchTitle}>
              ค้นหาประกาศและเอกสาร
            </h2>
            <div className={styles.searchRow}>
              <Dropdown
                label={category === "all" ? "ทั้งหมด" : category}
                icon={<LayoutGrid size={18} aria-hidden="true" />}
                options={categoryOptions}
                value={category}
                onChange={setCategory}
              />
              <Dropdown
                label={year === "all" ? "ปีที่ประกาศ" : `พ.ศ. ${year}`}
                icon={<CalendarDays size={18} aria-hidden="true" />}
                options={yearOptions}
                value={year}
                onChange={setYear}
              />
              <label className={styles.inputWrap}>
                <Search size={18} className={styles.inputIcon} aria-hidden="true" />
                <span className="sr-only">คำค้นหา</span>
                <input
                  type="search"
                  placeholder="ค้นหาจาก Keywords"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
              </label>
              <button type="submit" className={styles.searchBtn}>
                ค้นหา
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className={styles.layoutContainer}>
        <aside className={styles.sidebar}>
          <h3 className={styles.sidebarTitle}>ประเภทเอกสาร</h3>
          <nav className={styles.sidebarNav} aria-label="ประเภทเอกสาร">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`${styles.sidebarLink} ${category === c ? styles.sidebarLinkActive : ""}`}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </nav>
        </aside>

        <div className={styles.listWrapper}>
          <div className={styles.listHeader}>
            <h3 className={styles.listTitle}>{category === "all" ? "เอกสารทั้งหมด" : category}</h3>
            <button type="button" className={styles.yearSort} onClick={() => setNewestFirst((v) => !v)}>
              <ListFilter size={16} aria-hidden="true" />
              ปีที่ประกาศ {newestFirst ? "↓" : "↑"}
              <span className="sr-only">{newestFirst ? " (ใหม่ไปเก่า)" : " (เก่าไปใหม่)"}</span>
            </button>
          </div>
          <p className={styles.listLabel} aria-live="polite">
            <span className={styles.listCount}>{groups.total} </span>รายการ
          </p>

          {groups.total === 0 ? (
            <p className={styles.emptyState}>ไม่พบเอกสารที่ค้นหา</p>
          ) : (
            <div className={styles.list}>
              {groups.list.map((g) => (
                <div key={g.key} className={styles.yearGroup}>
                  <div className={styles.yearHeading}>{yearLabel(g.key)}</div>
                  {g.items.map((a) => (
                    <div key={a.id} className={styles.item}>
                      <FileText size={18} className={styles.pdfIcon} aria-hidden="true" />
                      <a href={a.url} target="_blank" rel="noopener noreferrer" className={styles.itemLink}>
                        {a.title}
                        <span className="sr-only"> (เปิดในแท็บใหม่)</span>
                      </a>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
