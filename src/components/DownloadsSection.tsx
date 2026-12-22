"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CalendarDays, ChevronDown, FileText, LayoutGrid, ListFilter, Search } from "lucide-react";
import { DOWNLOAD_CATEGORIES, type DownloadItem } from "@/data/downloads";
import styles from "./DownloadsSection.module.css";

// Download page — template ported 1:1 from https://pharmacy-web-olive.vercel.app/laws
// (search box + category sidebar + year-grouped list); real documents from papc.pharmacycouncil.org.

const ALL = "all";
const NO_YEAR = "ไม่ระบุปี";
const YEARS = [
  ...new Set(DOWNLOAD_CATEGORIES.flatMap((c) => c.items.map((i) => i.year)).filter((y): y is number => y !== null)),
].sort((a, b) => b - a);

interface DropdownProps {
  label: string;
  icon: React.ReactNode;
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}

function Dropdown({ label, icon, options, value, onChange }: DropdownProps) {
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

/** `currentYear` (พ.ศ.) comes from the server so the prerendered page and the browser agree. */
export function DownloadsSection({ currentYear }: { currentYear: number }) {
  const [category, setCategory] = useState(ALL);
  // Start on the current year, or on the latest year with documents while the new year has none
  const [year, setYear] = useState(() => String(YEARS.find((y) => y <= currentYear) ?? ALL));
  const [draft, setDraft] = useState("");
  const [keyword, setKeyword] = useState("");
  const [newestFirst, setNewestFirst] = useState(true);

  const { title, total, groups } = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const source = category === ALL ? DOWNLOAD_CATEGORIES : DOWNLOAD_CATEGORIES.filter((c) => c.name === category);
    const items = source
      .flatMap((c) => c.items)
      .filter((i) => (year === ALL || String(i.year) === year) && (!q || i.title.toLowerCase().includes(q)));
    const map = new Map<number | null, DownloadItem[]>();
    for (const i of items) map.set(i.year, [...(map.get(i.year) ?? []), i]);
    const keys = [...map.keys()].sort((a, b) => {
      if (a === null) return 1; // items without a year always last
      if (b === null) return -1;
      return newestFirst ? b - a : a - b;
    });
    return {
      title: category === ALL ? "เอกสารทั้งหมด" : category,
      total: items.length,
      groups: keys.map((k) => ({ key: k, items: map.get(k)! })),
    };
  }, [category, year, keyword, newestFirst]);

  const selectCategory = (name: string) => {
    setCategory(name);
    // Most categories have nothing in the current year: show all their years instead of an empty list
    const items = DOWNLOAD_CATEGORIES.find((c) => c.name === name)?.items;
    if (items && !items.some((i) => String(i.year) === year)) setYear(ALL);
  };

  const categoryOptions = [
    { value: ALL, label: "ทั้งหมด" },
    ...DOWNLOAD_CATEGORIES.map((c) => ({ value: c.name, label: c.name })),
  ];
  const yearOptions = [{ value: ALL, label: "ทุกปี" }, ...YEARS.map((y) => ({ value: String(y), label: `พ.ศ. ${y}` }))];

  return (
    <section className={styles.section} aria-labelledby="downloads-heading">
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
            <h1 id="downloads-heading" className={styles.searchTitle}>
              ค้นหาเอกสารดาวน์โหลด
            </h1>
            <div className={styles.searchRow}>
              <Dropdown
                label={category === ALL ? "ทั้งหมด" : category}
                icon={<LayoutGrid size={18} aria-hidden="true" />}
                options={categoryOptions}
                value={category}
                onChange={selectCategory}
              />
              <Dropdown
                label={year === ALL ? "ปีที่ประกาศ" : `พ.ศ. ${year}`}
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
          <h2 className={styles.sidebarTitle}>ประเภทเอกสาร</h2>
          <nav className={styles.sidebarNav} aria-label="ประเภทเอกสาร">
            {categoryOptions.map((o) => (
              <button
                key={o.value}
                type="button"
                className={`${styles.sidebarLink} ${category === o.value ? styles.sidebarLinkActive : ""}`}
                aria-pressed={category === o.value}
                onClick={() => selectCategory(o.value)}
              >
                {o.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className={styles.listWrapper}>
          <div className={styles.listHeader}>
            <h2 className={styles.listTitle}>{title}</h2>
            <button type="button" className={styles.yearSort} onClick={() => setNewestFirst((v) => !v)}>
              <ListFilter size={16} aria-hidden="true" />
              ปีที่ประกาศ {newestFirst ? "↓" : "↑"}
              <span className="sr-only">{newestFirst ? " (ใหม่ไปเก่า)" : " (เก่าไปใหม่)"}</span>
            </button>
          </div>
          <p className={styles.listLabel} aria-live="polite">
            <span className={styles.listCount}>{total} </span>รายการ
          </p>

          {total === 0 ? (
            <div className={styles.emptyState}>
              <p>ไม่พบเอกสารที่ค้นหา{year !== ALL && ` ในปี พ.ศ. ${year}`}</p>
              {year !== ALL && (
                <button type="button" className={styles.allYearsBtn} onClick={() => setYear(ALL)}>
                  ค้นหาทุกปี
                </button>
              )}
            </div>
          ) : (
            <div className={styles.list}>
              {groups.map((g) => (
                <div key={g.key ?? NO_YEAR} className={styles.yearGroup}>
                  <div className={styles.yearHeading}>{g.key === null ? NO_YEAR : `พ.ศ. ${g.key}`}</div>
                  {g.items.map((item) => (
                    <div key={item.url} className={styles.item}>
                      <FileText size={18} className={styles.pdfIcon} aria-hidden="true" />
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className={styles.itemLink}>
                        {item.title}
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
