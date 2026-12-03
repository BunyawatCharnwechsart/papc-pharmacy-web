"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Globe, LogIn, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "หน้าหลัก", href: "/" },
  { label: "เกี่ยวกับเรา", href: "/about" },
  { label: "งานบริการ", href: "/services" },
  { label: "ประกาศและกฎหมาย", href: "/announcements" },
  { label: "ประชุมวิชาการ", href: "/conferences" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ติดต่อเรา", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Olive Brand Banner */}
      <div className="bg-[#737300] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-3 sm:gap-3.5">
            <div className="flex h-11 w-14 shrink-0 items-center justify-center rounded-xl bg-white px-1.5 py-1 shadow-sm sm:h-12 sm:w-16">
              <Image
                src="/images/papc-logo.png"
                alt="ตราร้านยาคุณภาพ สำนักงานรับรองร้านยาคุณภาพ"
                width={64}
                height={44}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="text-base font-semibold tracking-wide text-white sm:text-xl">
                สำนักงานรับรองร้านยาคุณภาพ
              </div>
              <div className="hidden text-xs text-white/90 sm:block">
                The Office of Pharmacy Accreditation (P.A.)
              </div>
            </div>
          </Link>

          <div className="hidden items-center gap-4 lg:flex">
            <div className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm font-medium text-white/95">
              <Globe className="h-4 w-4 opacity-85" />
              <span>TH</span>
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white bg-transparent px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-white hover:text-[#737300]"
            >
              <LogIn className="h-4 w-4" />
              เข้าสู่ระบบ
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-lg border border-white/40 p-2 text-white hover:bg-white/15 lg:hidden"
            aria-label="เปิดหรือปิดเมนู"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Bottom White Navigation Strip */}
      <div className="hidden border-b border-[#e5e7eb] bg-white lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 py-2" aria-label="เมนูหลัก">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#f0f4e0] font-semibold text-[#737300]"
                      : "text-[#374151] hover:bg-[#f0f4e0] hover:text-[#737300]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/about"
            className="text-xs font-medium text-[#737300] underline-offset-4 hover:underline"
          >
            ตรวจสอบรายชื่อร้านยาคุณภาพ →
          </Link>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-b border-[#dce2c1] bg-white px-4 py-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="เมนูมือถือ">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-[#f0f4e0] font-semibold text-[#737300]"
                      : "text-[#374151] hover:bg-[#f0f4e0] hover:text-[#737300]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/services"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#737300] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#5a5a00]"
            >
              <LogIn className="h-4 w-4" />
              เข้าสู่ระบบร้านยา / ผู้ตรวจประเมิน
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
