"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

const NAV_LINKS = [
  { label: "หน้าหลัก", href: "/" },
  { label: "การบริการ", href: "/services" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ดาวน์โหลด", href: "/announcements" },
  { label: "ติดต่อ", href: "/contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActiveRoute = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 w-full lg:contents">
      {/* Top solid olive band */}
      <div className="w-full bg-[#737300] text-white">
        <div className="flex w-full items-center justify-between gap-2.5 px-4 py-3 sm:gap-4 sm:px-[30px] sm:py-3.5 min-[1441px]:px-16">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-4"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-sm sm:h-14 sm:w-14 sm:p-1.5">
              <Image
                src="/images/papc-logo.png"
                alt="ตราร้านยาคุณภาพ สำนักงานรับรองร้านยาคุณภาพ"
                width={56}
                height={56}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="min-w-0 leading-snug">
              <div className="text-[15px] font-semibold tracking-wide text-white sm:text-[18.4px] min-[1441px]:text-2xl">
                {CONTACT_INFO.officeNameShort}
              </div>
              <div className="text-[10.9px] leading-tight text-white/90 sm:text-[11.5px] min-[1441px]:text-sm">
                {CONTACT_INFO.officeNameEn}
              </div>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex shrink-0 items-center justify-center rounded-lg border border-white/40 p-2 text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white lg:hidden"
            aria-label="เปิดหรือปิดเมนู"
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Desktop white menu bar (sticky at top on scroll) */}
      <nav
        aria-label="เมนูหลัก"
        className="sticky top-0 z-50 hidden w-full border-b border-[#e5e7eb] bg-white shadow-sm lg:block"
      >
        <div className="flex w-full items-center justify-between px-4 sm:px-[30px] min-[1441px]:px-16">
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex-1 py-5 text-center text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#737300] ${
                  active
                    ? "text-[#737300]"
                    : "text-[#4b5563] hover:text-[#737300]"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1/2 h-1 w-4/5 -translate-x-1/2 rounded-full bg-[#737300]"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile vertical menu list (<lg) */}
      {open && (
        <nav
          id="mobile-nav-menu"
          aria-label="เมนูมือถือ"
          className="border-b border-[#c9cc9c] bg-white px-4 py-3 shadow-lg lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isActiveRoute(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center rounded-lg border-l-4 px-3 py-2.5 text-base font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] ${
                      active
                        ? "border-[#737300] bg-[#f0f4e0] font-semibold text-[#737300]"
                        : "border-transparent text-[#374151] hover:bg-[#f0f4e0]/60 hover:text-[#737300]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
