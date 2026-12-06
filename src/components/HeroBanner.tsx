"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

interface BannerSlide {
  id: string;
  src: string;
  alt: string;
  href?: string;
  external?: boolean;
  linkLabel?: string;
}

const SLIDES: BannerSlide[] = [
  {
    id: "banner-manual",
    src: "/images/banner/banner-1-manual.webp",
    alt: "คู่มือร้านยาคุณภาพ ทำได้…ง่ายนิดเดียว — เอกสารและประกาศสำนักงานรับรองร้านยาคุณภาพ",
    href: "/announcements",
    linkLabel: "เปิดหน้าประกาศและดาวน์โหลดคู่มือร้านยาคุณภาพ",
  },
  {
    id: "banner-quit-smoking",
    src: "/images/banner/banner-2-quit-smoking.webp",
    alt: "เภสัชอาสาพาเลิกบุหรี่ — ภาพกิจกรรมเครือข่ายร้านยาคุณภาพ สภาเภสัชกรรม",
  },
  {
    id: "banner-acc-pharm",
    src: "/images/banner/banner-3-acc-pharm.webp",
    alt: "ระบบประเมินร้านยาคุณภาพ (Acc-Pharm) สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม",
    href: "https://www.acc-pharm.com/",
    external: true,
    linkLabel: "เข้าสู่ระบบประเมินร้านยาคุณภาพ (Acc-Pharm)",
  },
];

const AUTOPLAY_MS = 2000;

const SLIDE_MS = 700;
const N = SLIDES.length;
// Track = [clone of last, ...slides, clone of first] so it can keep sliding left forever
const TRACK = [SLIDES[N - 1], ...SLIDES, SLIDES[0]];

export function HeroBanner() {
  // pos is the index in TRACK; real slides live at 1..N
  const [pos, setPos] = useState(1);
  const [animate, setAnimate] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;
  const current = (pos - 1 + N) % N;

  const prev = useCallback(() => {
    setAnimate(true);
    setPos((p) => (p <= 0 ? p : p - 1));
  }, []);

  const next = useCallback(() => {
    setAnimate(true);
    setPos((p) => (p >= N + 1 ? p : p + 1));
  }, []);

  // After sliding onto a clone, jump (without animation) to the matching real slide
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (pos === N + 1) {
      setAnimate(false);
      setPos(1);
    } else if (pos === 0) {
      setAnimate(false);
      setPos(N);
    }
  };

  // Re-enable animation on the frame after an instant jump
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(id);
  }, [animate]);

  useEffect(() => {
    if (paused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(next, AUTOPLAY_MS);
    return () => window.clearInterval(timer);
  }, [paused, next]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="แบนเนอร์ประชาสัมพันธ์สำนักงานรับรองร้านยาคุณภาพ"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setFocused(false);
        }
      }}
      className="relative w-full overflow-hidden bg-[#f4f7ee] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#737300]"
    >
      {/* Fixed aspect-ratio frame so height never jumps across slides (2.49:1 and 2:1) */}
      <div className="relative aspect-[2/1] max-h-[560px] w-full overflow-hidden">
        {/* Horizontal track: slides move to the left and loop seamlessly */}
        <div
          className="flex h-full w-full motion-reduce:!transition-none"
          style={{
            transform: `translateX(-${pos * 100}%)`,
            transition: animate ? `transform ${SLIDE_MS}ms ease-in-out` : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {TRACK.map((slide, tIdx) => {
            const isClone = tIdx === 0 || tIdx === N + 1;
            const idx = (tIdx - 1 + N) % N;
            const isActive = tIdx === pos;
            const img = (
              <Image
                src={slide.src}
                alt={isClone ? "" : slide.alt}
                fill
                sizes="100vw"
                priority={tIdx === 1}
                className="object-contain object-center"
              />
            );

            return (
              <div
                key={`${slide.id}-${tIdx}`}
                role={isClone ? undefined : "group"}
                aria-roledescription={isClone ? undefined : "slide"}
                aria-label={isClone ? undefined : `สไลด์ที่ ${idx + 1} จาก ${N}`}
                aria-hidden={isClone || !isActive}
                className="relative h-full w-full shrink-0"
              >
                {slide.href ? (
                  slide.external ? (
                    <a
                      href={slide.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isActive && !isClone ? 0 : -1}
                      aria-label={slide.linkLabel ?? slide.alt}
                      className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#737300]"
                    >
                      {img}
                    </a>
                  ) : (
                    <Link
                      href={slide.href}
                      tabIndex={isActive && !isClone ? 0 : -1}
                      aria-label={slide.linkLabel ?? slide.alt}
                      className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#737300]"
                    >
                      {img}
                    </Link>
                  )
                ) : (
                  <div className="relative h-full w-full">{img}</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Pagination dots */}
        <div
          className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 max-sm:bottom-2.5"
          role="group"
          aria-label="เลือกสไลด์แบนเนอร์"
        >
          {SLIDES.map((s, idx) => {
            const active = idx === current;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setAnimate(true);
                  setPos(idx + 1);
                }}
                aria-label={`ไปยังสไลด์ที่ ${idx + 1}: ${s.alt}`}
                aria-current={active ? "true" : undefined}
                className={`h-2.5 w-2.5 rounded-full border-2 border-[#737300] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] ${
                  active ? "scale-110 bg-[#737300]" : "bg-white/80 hover:bg-[#dce2c1]"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
