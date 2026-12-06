"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import styles from "./HighlightSection.module.css";

// Ported 1:1 from https://the-office-of-community-pharmacy-ac.vercel.app/ (HighlightSection)
const HIGHLIGHTS = [
  { id: 1, src: "/images/highlight/highlight1.png", title: "มาตรฐานการสอบ", desc: "โปร่งใส ตรวจสอบได้" },
  { id: 2, src: "/images/highlight/highlight2.png", title: "ระบบที่ทันสมัย", desc: "รองรับการสอบยุคใหม่" },
  { id: 3, src: "/images/highlight/highlight3.png", title: "ความยุติธรรม", desc: "ประเมินอย่างเท่าเทียม" },
  { id: 4, src: "/images/highlight/highlight4.png", title: "คุณภาพวิชาชีพ", desc: "ยกระดับเภสัชกรไทย" },
];
// Doubled so there is always a card on each side of the centre (same as reference)
const SLIDES = [...HIGHLIGHTS, ...HIGHLIGHTS];
const AUTOPLAY_MS = 4000;

function positionClass(idx: number, current: number) {
  const offset = (idx - current + SLIDES.length) % SLIDES.length;
  if (offset === 0) return styles.slideCenter;
  if (offset === 1) return styles.slideRight1;
  if (offset === SLIDES.length - 1) return styles.slideLeft1;
  if (offset > 1 && offset <= SLIDES.length / 2) return styles.slideHiddenRight;
  return styles.slideHiddenLeft;
}

export function HighlightSection() {
  const [current, setCurrent] = useState(2);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c === SLIDES.length - 1 ? 0 : c + 1));
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [next, paused]);

  const activeDot = current % HIGHLIGHTS.length;

  return (
    <section className={styles.collegesSection} aria-labelledby="highlight-heading">
      <div className={styles.collegesHeader}>
        <p className={styles.subtitle}>Highlight สำนักงานรับรองร้านยาคุณภาพ</p>
        <h2 id="highlight-heading" className={styles.mainTitle}>
          &quot;ยกระดับวิชาชีพเภสัชกรรม
          <br />
          สู่บริการสุขภาพระดับมาตรฐาน&quot;
        </h2>
        <p className={styles.description}>
          เรามุ่งมั่นขับเคลื่อนร้านยาไทยให้เป็น &apos;ร้านยาคุณภาพ&apos;
          <br />
          เพื่อให้ทุกการคำปรึกษาและการจ่ายยา ถูกต้อง ปลอดภัย
        </p>
      </div>

      <div
        className={styles.carouselContainer}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
        }}
      >
        <div className={styles.carouselTrack} aria-roledescription="carousel" aria-label="ภาพไฮไลต์">
          {SLIDES.map((slide, idx) => {
            const isCenter = idx === current;
            return (
              <div
                key={`${slide.id}-${idx}`}
                className={`${styles.cardSlide} ${positionClass(idx, current)}`}
                onClick={() => setCurrent(idx)}
                aria-hidden={!isCenter}
              >
                <div className={styles.imageWrapper}>
                  <Image
                    src={slide.src}
                    alt={`${slide.title} — ${slide.desc}`}
                    fill
                    className={styles.cardImage}
                    sizes="(max-width: 768px) 100vw, 800px"
                    quality={75}
                    priority={isCenter}
                  />
                </div>
                <div className={styles.imageOverlay} />
              </div>
            );
          })}
        </div>

        <div className={styles.pagination} role="group" aria-label="เลือกภาพไฮไลต์">
          {HIGHLIGHTS.map((h, i) => (
            <button
              key={h.id}
              type="button"
              className={`${styles.dot} ${i === activeDot ? styles.activeDot : ""}`}
              aria-label={`ไปยังภาพที่ ${i + 1}: ${h.title}`}
              aria-current={i === activeDot ? "true" : undefined}
              onClick={() => setCurrent((c) => c + (i - (c % HIGHLIGHTS.length)))}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
