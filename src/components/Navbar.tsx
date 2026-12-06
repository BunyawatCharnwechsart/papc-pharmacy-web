"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ExternalLink, LogIn, Menu, X } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

const NAV_LINKS: NavItem[] = [
  { label: "หน้าหลัก", href: "/" },
  { label: "การบริการ", href: "/services" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ดาวน์โหลด", href: "/announcements" },
  { label: "ติดต่อ", href: "/contact" },
  { label: "สมัคร", href: "https://www.acc-pharm.com/", external: true },
];

/** ปุ่มเข้าสู่ระบบ (Mockup: ลิงก์ไประบบ acc-pharm ของจริง ไม่มี Backend ในเว็บนี้) */
const LOGIN_URL = "https://www.acc-pharm.com/";
const LOGIN_LABEL = "เข้าสู่ระบบเภสัชกร";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const topBandRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  const isActiveRoute = (item: NavItem) => {
    if (item.external) return false;
    return item.href === "/"
      ? pathname === "/"
      : pathname === item.href || pathname.startsWith(`${item.href}/`);
  };

  useEffect(() => {
    if (!open) return;

    const dialogEl = dialogRef.current;
    const targets = new Set<HTMLElement>();
    if (topBandRef.current) targets.add(topBandRef.current);
    document.querySelectorAll<HTMLElement>("main, footer").forEach((el) => {
      if (!dialogEl || (!dialogEl.contains(el) && !el.contains(dialogEl))) {
        targets.add(el);
      }
    });

    const saved = Array.from(targets).map((el) => ({
      el,
      inert: el.inert,
      ariaHidden: el.getAttribute("aria-hidden"),
    }));

    saved.forEach(({ el }) => {
      el.inert = true;
      el.setAttribute("aria-hidden", "true");
    });

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        restoreFocusRef.current = true;
        setOpen(false);
        return;
      }

      if (e.key === "Tab" && dialogEl) {
        const focusables = Array.from(
          dialogEl.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !dialogEl.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !dialogEl.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      saved.forEach(({ el, inert, ariaHidden }) => {
        el.inert = inert;
        if (ariaHidden === null) {
          el.removeAttribute("aria-hidden");
        } else {
          el.setAttribute("aria-hidden", ariaHidden);
        }
      });
      if (restoreFocusRef.current) {
        restoreFocusRef.current = false;
        toggleBtnRef.current?.focus();
      }
    };
  }, [open]);

  const closeMenuAndRestoreFocus = () => {
    restoreFocusRef.current = true;
    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full sm:contents">
      {/* Top solid olive band (unchanged structure) */}
      <div ref={topBandRef} className="w-full bg-[#737300] text-white">
        <div className="flex w-full items-center justify-between gap-2.5 px-4 py-3 sm:gap-4 sm:px-[30px] sm:py-3.5 min-[1441px]:px-16!">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-4"
          >
            <div className="flex h-[55px] w-[55px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm">
              <Image
                src="/images/logo/pharmacy-council-seal.png"
                alt="ตราสภาเภสัชกรรม สำนักงานรับรองร้านยาคุณภาพ"
                width={55}
                height={55}
                className="h-[55px] w-[55px] object-contain p-1"
                priority
              />
            </div>
            <div className="min-w-0 leading-snug">
              <div className="text-[16px] font-semibold tracking-wide text-white sm:text-[18.4px] min-[1441px]:text-2xl!">
                {CONTACT_INFO.officeNameShort}
              </div>
              <div className="text-[10.9px] leading-tight text-white/90 sm:text-[11.5px] min-[1441px]:text-sm!">
                {CONTACT_INFO.officeNameEn}
              </div>
            </div>
          </Link>

          {/* Login button — size per pharmacy-web-olive reference (44px tall, 2px white border, radius 12px) */}
          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center whitespace-nowrap rounded-xl border-2 border-white px-5 py-2 text-base font-medium text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
          >
            {LOGIN_LABEL}
            <span className="sr-only"> (เปิดในแท็บใหม่)</span>
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/40 text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:hidden"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Desktop/Tablet white menu bar matching reference CSS rules per breakpoint:
          641–1440px: px-[30px], justify-between gap-0, item padding 11.2px 3.2px (bar 60.4px)
          >=1441px:   px-16 (64px), justify-start gap-2 (8px), item padding 12px (bar 62px) */}
      <nav
        aria-label="เมนูหลัก"
        className="sticky top-0 z-50 hidden w-full border-b border-[#f3f4f6] bg-white px-[30px] sm:block min-[1441px]:px-16"
      >
        <div className="flex w-full items-center justify-between gap-0 py-2 min-[1441px]:justify-start min-[1441px]:gap-2">
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(item);
            const itemClass = `relative inline-flex items-center gap-1 whitespace-nowrap px-[3.2px] py-[11.2px] text-[14px] leading-[1.5] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#737300] min-[1441px]:p-3 ${
              active
                ? "text-[#737300]"
                : "text-[#4b5563] hover:text-[#737300]"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={itemClass}
                >
                  <span>{item.label}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  <span className="sr-only"> (เปิดในแท็บใหม่)</span>
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={itemClass}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-1 rounded-t bg-[#737300]"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Mobile full-screen overlay menu matching reference (<=640px) with focus trap & inert background */}
      {open && (
        <div
          ref={dialogRef}
          id="mobile-nav-menu"
          role="dialog"
          aria-modal="true"
          aria-label="เมนูนำทางมือถือ"
          className="fixed inset-0 z-[1300] flex flex-col overflow-y-auto bg-[#737300] px-5 pt-3 pb-6 text-white sm:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white">
                <Image
                  src="/images/logo/pharmacy-council-seal.png"
                  alt="ตราสภาเภสัชกรรม"
                  width={40}
                  height={40}
                  className="h-10 w-10 object-contain p-1"
                />
              </div>
              <span className="truncate text-base font-semibold text-white">
                {CONTACT_INFO.officeNameShort}
              </span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenuAndRestoreFocus}
              aria-label="ปิดเมนู"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="เมนูมือถือ" className="mt-3 flex flex-col">
            {NAV_LINKS.map((item) => {
              const active = isActiveRoute(item);
              const linkClass = `flex items-center justify-between border-b border-white/45 py-[15.2px] text-[1.2rem] text-white transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                active ? "font-semibold" : "font-medium"
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setOpen(false)}
                    className={linkClass}
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 opacity-90" aria-hidden="true" />
                    <span className="sr-only"> (เปิดในแท็บใหม่)</span>
                  </a>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={linkClass}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <a
            href={LOGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-5 py-2.5 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <LogIn className="h-5 w-5" aria-hidden="true" />
            {LOGIN_LABEL}
            <span className="sr-only"> (เปิดในแท็บใหม่)</span>
          </a>
        </div>
      )}
    </header>
  );
}
