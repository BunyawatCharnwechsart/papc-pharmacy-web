"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FeaturedNewsCard } from "@/components/NewsCard";
import type { NewsItem } from "@/data/mockData";

const AUTOPLAY_MS = 5000;
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";
const ARROW = `absolute top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#737300] bg-white text-[#737300] transition hover:bg-[#737300] hover:text-white max-[640px]:hidden ${FOCUS}`;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One large news card at a time; slides to the left by itself and loops. */
export function NewsCarousel({ items, label }: { items: NewsItem[]; label: string }) {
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
      <div className="relative">
        <div className="overflow-hidden min-[641px]:rounded-[2rem] min-[641px]:shadow-[0_12px_28px_#7373001a]">
          <div
            className={`flex gap-6 motion-reduce:transition-none ${animate ? "transition-transform duration-700 ease-in-out" : ""}`}
            style={{ transform: `translateX(calc((100% + 1.5rem) * -${pos}))` }}
            onTransitionEnd={(e) => {
              if (e.target === e.currentTarget && pos === count) setTrack({ pos: 0, animate: false });
            }}
          >
            {[...items, items[0]].map((news, i) => (
              <div key={i} inert={i !== pos} className="w-full shrink-0">
                <FeaturedNewsCard news={news} />
              </div>
            ))}
          </div>
        </div>
        <button type="button" aria-label={`${label}ก่อนหน้า`} onClick={() => step(-1)} className={`${ARROW} -left-5`}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" aria-label={`${label}ถัดไป`} onClick={() => step(1)} className={`${ARROW} -right-5`}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="mt-2 flex items-center justify-between min-[641px]:mt-6 min-[641px]:justify-center">
        <div role="group" aria-label={`เลือก${label}`} className="flex gap-1">
          {items.map((news, i) => {
            const active = i === pos % count;
            return (
              <button
                key={news.id}
                type="button"
                aria-label={`ไป${label}ที่ ${i + 1}`}
                aria-pressed={active}
                onClick={() => setTrack({ pos: i, animate: true })}
                className={`flex h-6 min-w-6 cursor-pointer items-center justify-center rounded-lg ${FOCUS}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 rounded-full transition-all ${active ? "w-5 bg-[#737300] min-[641px]:w-7" : "w-2 bg-[#a5a9b0]"}`}
                />
              </button>
            );
          })}
        </div>
        <Link
          href={`/news/${items[pos % count].id}`}
          aria-label={`อ่านเพิ่มเติม: ${items[pos % count].title}`}
          className={`rounded py-1 text-[0.9rem] font-semibold text-[#737300] min-[641px]:hidden ${FOCUS}`}
        >
          อ่านเพิ่มเติม →
        </Link>
      </div>
    </div>
  );
}
