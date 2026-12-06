"use client";

import { useMemo, useState } from "react";
import { FileText, ListFilter } from "lucide-react";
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

export function DocumentLibrarySection() {
  const [category, setCategory] = useState<CategoryFilter>(CATEGORIES[0]);
  const [newestFirst, setNewestFirst] = useState(true);

  const groups = useMemo(() => {
    const items = ANNOUNCEMENTS.filter((a) => category === "all" || a.category === category);
    const map = new Map<string, typeof items>();
    for (const a of items) map.set(a.date, [...(map.get(a.date) ?? []), a]);
    const keys = [...map.keys()].sort((a, b) => {
      if (isYear(a) && isYear(b)) return newestFirst ? +b - +a : +a - +b;
      if (isYear(a)) return -1;
      if (isYear(b)) return 1;
      return 0;
    });
    return { total: items.length, list: keys.map((k) => ({ key: k, items: map.get(k)! })) };
  }, [category, newestFirst]);

  return (
    <section className={styles.section} aria-labelledby="doc-library-heading">
      <h2 id="doc-library-heading" className="sr-only">
        ประกาศและเอกสาร
      </h2>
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
            <p className={styles.emptyState}>ยังไม่มีเอกสารในหมวดนี้</p>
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
