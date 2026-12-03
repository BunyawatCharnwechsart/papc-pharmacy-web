"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { HERO_STATS } from "@/data/mockData";

const SLIDES = [
  {
    id: "s1",
    badge: "สำนักงานรับรองร้านยาคุณภาพ สภาเภสัชกรรม (สรร.)",
    title: "ร้านยาคุณภาพ",
    subtitle: "ยกระดับมาตรฐานบริการเภสัชกรรมชุมชน",
    slogan:
      "มากกว่าการมีเภสัชกรอยู่ประจำร้าน — ผ่านเกณฑ์มาตรฐาน GPP 5 หมวด 40 ข้อ และงานพัฒนาคุณภาพเพื่อความปลอดภัยของประชาชน",
    primaryCta: { label: "สมัคร / ต่ออายุร้านยาคุณภาพ", href: "/services" },
    secondaryCta: { label: "ตรวจสอบรายชื่อร้านยาคุณภาพ", href: "/about" },
    bg: "from-[#f4f7ee] via-[#dce2c1] to-[#c5c178]",
  },
  {
    id: "s2",
    badge: "กิจกรรมประจำปี พ.ศ. 2569",
    title: "QUALITY PHARMACY",
    subtitle: "วันร้านยาคุณภาพ QUALITY PHARMACY DAY 2026",
    slogan:
      "ร่วมแลกเปลี่ยนเรียนรู้มาตรฐานร้านยาคุณภาพ แนวทาง GPP และการเชื่อมโยงร้านยาชุมชนเข้าสู่ระบบหลักประกันสุขภาพแห่งชาติ",
    primaryCta: { label: "ดูรายละเอียดการประชุมวิชาการ", href: "/conferences" },
    secondaryCta: { label: "อ่านข่าวประชาสัมพันธ์", href: "/news" },
    bg: "from-[#fbfdf0] via-[#e7ebd1] to-[#cdcaa5]",
  },
  {
    id: "s3",
    badge: "ประกาศสภาเภสัชกรรม พ.ศ. 2569",
    title: "ประกาศรับรองล่าสุด",
    subtitle: "ประกาศสภาเภสัชกรรม ที่ 91–92/2569 และมาตรฐาน ที่ 47/2569",
    slogan:
      "ตรวจสอบประกาศรายชื่อร้านยาที่ผ่านการรับรองและต่ออายุ ระเบียบการเพิกถอน หลักเกณฑ์การประเมิน และแบบฟอร์ม ขย.10–13 ในหน้าเดียว",
    primaryCta: { label: "ดูประกาศและเอกสารทั้งหมด", href: "/announcements" },
    secondaryCta: { label: "ติดตามสถานะคำขอ", href: "/services" },
    bg: "from-[#f0f4e0] via-[#dce2c1] to-[#b8b77a]",
  },
];

export function HeroBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCurrent((c) => (c + 1) % SLIDES.length);
  const slide = SLIDES[current];

  return (
    <section id="home" className="w-full bg-white">
      {/* Fixed-height Banner Carousel — prevents layout jump across slides */}
      <div className="relative h-[420px] w-full overflow-hidden bg-[#2d4a3e] sm:h-[430px] lg:h-[460px]">
        <div
          className={`relative flex h-full w-full items-center bg-gradient-to-br ${slide.bg} transition-all duration-500`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(212,219,150,0.75) 0%, rgba(212,219,150,0.35) 45%, rgba(115,115,0,0.08) 100%)",
            }}
          />
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#737300]/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#3e4414]/10 blur-2xl" />

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 px-6 pb-8 pt-4 sm:px-10 lg:grid-cols-12 lg:px-14">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full border border-[#737300]/30 bg-white/75 px-3.5 py-1 text-xs font-semibold text-[#454500] backdrop-blur-xs sm:text-sm">
                {slide.badge}
              </span>

              <h1 className="mt-3 line-clamp-1 text-3xl font-extrabold leading-tight tracking-tight text-[#3e4414] drop-shadow-[0_1px_1px_rgba(255,255,255,0.4)] sm:text-5xl lg:text-6xl">
                {slide.title}
              </h1>

              <p className="mt-2 line-clamp-1 text-lg font-bold text-[#3e4414] sm:text-2xl lg:text-3xl">
                {slide.subtitle}
              </p>

              <p className="mt-2.5 line-clamp-2 max-w-2xl text-sm font-medium leading-relaxed text-[#3e4414]/85 sm:text-base lg:text-lg">
                {slide.slogan}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={slide.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#737300] px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#5a5a00] sm:text-base"
                >
                  {slide.primaryCta.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href={slide.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-[#737300] bg-white/80 px-6 py-3 text-sm font-semibold text-[#454500] backdrop-blur-xs transition hover:bg-white sm:text-base"
                >
                  <Search className="h-4 w-4" />
                  {slide.secondaryCta.label}
                </Link>
              </div>
            </div>

            <div className="hidden justify-end lg:col-span-4 lg:flex">
              <div className="flex flex-col items-center rounded-3xl border border-[#737300]/20 bg-white/85 p-6 shadow-xl backdrop-blur-sm">
                <Image
                  src="/images/council-papc-logo.png"
                  alt="ตราสภาเภสัชกรรมและตราร้านยาคุณภาพ"
                  width={260}
                  height={130}
                  className="h-auto w-60 object-contain"
                  priority
                />
                <div className="mt-3 text-center text-xs font-semibold text-[#454500]">
                  ตราสัญลักษณ์รับรองร้านยาคุณภาพ สภาเภสัชกรรม
                </div>
              </div>
            </div>
          </div>

          {/* Left / Right Arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label="สไลด์ก่อนหน้า"
            className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#737300]/30 bg-white/80 text-[#3e4414] shadow-sm transition hover:bg-[#737300] hover:text-white md:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="สไลด์ถัดไป"
            className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#737300]/30 bg-white/80 text-[#3e4414] shadow-sm transition hover:bg-[#737300] hover:text-white md:inline-flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Pagination Dots */}
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrent(idx)}
                aria-label={`ไปยังสไลด์ที่ ${idx + 1}`}
                className={`h-2.5 w-2.5 rounded-full border-2 border-[#737300] transition ${
                  idx === current ? "scale-110 bg-[#737300]" : "bg-transparent"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Olive Key Stats Strip */}
      <div className="border-b border-[#dce2c1] bg-[#fbfdf0]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[#dce2c1] sm:divide-y-0 lg:grid-cols-4">
          {HERO_STATS.map((stat) => (
            <div key={stat.label} className="px-5 py-5 sm:px-6">
              <div className="text-2xl font-bold text-[#737300] sm:text-3xl">{stat.value}</div>
              <div className="mt-0.5 text-sm font-semibold text-[#1f2937]">{stat.label}</div>
              <div className="mt-0.5 text-xs text-[#6b7280]">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
