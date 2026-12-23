"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NewsCard } from "@/components/NewsCard";
import type { NewsItem } from "@/data/mockData";

const AUTOPLAY_MS = 5000;
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";
const ARROW = `inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#cbc7b9] bg-white text-[#454500] transition hover:border-[#737300] ${FOCUS}`;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One large news card at a time; slides to the left by itself and loops. */
export function NewsCarousel({ items, label, arrows = false }: { items: NewsItem[]; label: string; arrows?: boolean }) {
  const count = items.length;
  // The track is [...items, copy of the first], so it can keep sliding left; pos === count is the copy
  const [{ pos, animate }, setTrack] = useState({ pos: 0, animate: true });
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const step = (d: 1 | -1) => {
    if (reducedMotion()) return setTrack({ pos: ((pos % count) + d + count) % count, animate: false });
    if (d > 0 ? pos < count : pos > 0) return setTrack({ pos: pos + d, animate: true });
    // At an end: jump to the matching card without animation, then slide on the next frame
    const from = d > 0 ? 0 : count;
    setTrack({ pos: from, animate: false });
    requestAnimationFrame(() => requestAnimationFrame(() => setTrack({ pos: from + d, animate: true })));
  };

  // The timer restarts on every render, so a click gets its full time
  useEffect(() => {
    if (hovered || focused || reducedMotion()) return;
    const timer = window.setTimeout(() => step(1), AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  });

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      // Mouse only: a tap would otherwise leave it "hovered" and stop the show
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus only: clicking a control should not stop the show
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      <div className="overflow-hidden rounded-3xl">
        <div
          className={`flex gap-6 motion-reduce:transition-none ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
          style={{ transform: `translateX(calc((100% + 1.5rem) * -${pos}))` }}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && pos === count) setTrack({ pos: 0, animate: false });
          }}
        >
          {[...items, items[0]].map((news, i) => (
            <div key={i} inert={i !== pos} className="w-full shrink-0">
              <NewsCard news={news} featured />
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-1 sm:gap-3">
        {arrows && (
          <button type="button" aria-label="ข่าวก่อนหน้า" onClick={() => step(-1)} className={ARROW}>
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
        <div role="group" aria-label={`เลือก${label}`} className="flex">
          {items.map((news, i) => {
            const active = i === pos % count;
            return (
              <button
                key={news.id}
                type="button"
                aria-label={`แสดง${label}ที่ ${i + 1}`}
                aria-pressed={active}
                onClick={() => setTrack({ pos: i, animate: true })}
                className={`flex min-h-11 min-w-9 cursor-pointer items-center justify-center rounded-lg max-[359px]:min-w-7 ${FOCUS}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2.5 rounded-full transition-all ${active ? "w-6 bg-[#737300]" : "w-2.5 bg-[#a5a08c]"}`}
                />
              </button>
            );
          })}
        </div>
        {arrows && (
          <button type="button" aria-label="ข่าวถัดไป" onClick={() => step(1)} className={ARROW}>
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}
