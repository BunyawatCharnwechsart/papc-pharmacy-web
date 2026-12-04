"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

const AUTOPLAY_MS = 6000;

export function HeroBanner() {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = hovered || focused;

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % SLIDES.length);
  }, []);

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
      <div className="relative aspect-[2/1] max-h-[560px] w-full">
        {SLIDES.map((slide, idx) => {
          const isActive = idx === current;
          const img = (
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              sizes="100vw"
              priority={idx === 0}
              className="object-contain object-center"
            />
          );

          return (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`สไลด์ที่ ${idx + 1} จาก ${SLIDES.length}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
              }`}
            >
              {slide.href ? (
                slide.external ? (
                  <a
                    href={slide.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    aria-label={slide.linkLabel ?? slide.alt}
                    className="relative block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#737300]"
                  >
                    {img}
                  </a>
                ) : (
                  <Link
                    href={slide.href}
                    tabIndex={isActive ? 0 : -1}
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

        {/* Prev / Next arrows — hidden on <=640px per reference */}
        <button
          type="button"
          onClick={prev}
          aria-label="สไลด์ก่อนหน้า"
          className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-xs transition hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="สไลด์ถัดไป"
          className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-xs transition hover:bg-black/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>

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
                onClick={() => setCurrent(idx)}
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
