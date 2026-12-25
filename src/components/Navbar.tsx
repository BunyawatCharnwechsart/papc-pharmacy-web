"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogIn, LogOut, Menu, UserRound, X } from "lucide-react";
import { ASSESSMENT_SYSTEM_URL } from "@/data/demoAccounts";
import { DEMO_USER, signOutDemo, useDemoUser } from "@/data/demoSession";
import { CONTACT_INFO } from "@/data/mockData";

interface NavItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavItem[] = [
  { label: "หน้าหลัก", href: "/" },
  { label: "งานบริการ", href: "/services" },
  { label: "ข่าวสาร", href: "/news" },
  { label: "ฝึกอบรม", href: "/training" },
  { label: "ดาวน์โหลด", href: "/announcements" },
  { label: "ติดต่อ", href: "/contact" },
  { label: "สมัครร้านยาคุณภาพ", href: "/register" },
];

const LOGIN_LABEL = "เข้าสู่ระบบร้านยาคุณภาพ";

/** ชื่อสำนักงานอยู่บรรทัดเดียวเสมอ: ปกติ 18px และย่อตามที่ว่างของแถว (@container) เมื่อจอแคบหรือผู้ใช้ตั้งตัวอักษรใหญ่
    8.1rem = โลโก้ + ช่องว่าง + ปุ่มเมนู, 12.9 = ความกว้างของชื่อต่อขนาดตัวอักษร (ถ้าเปลี่ยนชื่อหรือฟอนต์ต้องวัดใหม่) */
const PHONE_NAME_SIZE = "whitespace-nowrap text-[min(1.125rem,calc((100cqw-8.1rem)/12.9))]";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** คำทักทายหลังเข้าสู่ระบบ (จำลอง) */
function UserBadge({ user }: { user: typeof DEMO_USER }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-full bg-white/20 py-1 pr-1 pl-5 min-[641px]:max-[1024px]:px-4">
      <div className="min-w-0 flex-1 text-right leading-tight text-white">
        <div className="truncate text-[0.875rem] font-medium min-[1025px]:text-base">สวัสดี {user.name}</div>
        <div className="truncate text-[0.8125rem]">
          ขย.5 {user.licenseNo}
          <span className="min-[641px]:max-[1024px]:hidden"> (จำลอง)</span>
        </div>
      </div>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-white bg-[#f0f4e0] text-[#737300] min-[641px]:max-[1024px]:hidden">
        <UserRound className="h-6 w-6" aria-hidden="true" />
      </span>
    </div>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const user = useDemoUser();
  const topBandRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef(false);

  const isActiveRoute = (item: NavItem) => {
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

  const signOut = () => {
    setOpen(false);
    signOutDemo();
    router.push("/login");
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-[0_8px_22px_#73730014]">
      {/* Sizes match web.pharmacycouncil.org; keep --header-height in globals.css in step. Olive band: 72px on phones, 67px from 641px, 96px from 1025px */}
      <div ref={topBandRef} className="w-full bg-[#737300] text-white">
        <div className="@container flex w-full items-center justify-between gap-2.5 px-4 py-3 min-[641px]:gap-4 min-[641px]:px-[30px] min-[641px]:py-[0.6rem] min-[1025px]:py-3 min-[1441px]:px-20">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[412px]:gap-3 min-[641px]:shrink-0"
          >
            {/* Transparent logo with a white outline on the lettering, so it reads on the olive band */}
            <Image
              src="/images/logo/quality-pharmacy-logo-outlined.png"
              alt="ตราร้านยาคุณภาพ สภาเภสัชกรรม"
              width={640}
              height={486}
              className="h-12 w-auto shrink-0 min-[1025px]:h-[4.5rem]"
              priority
            />
            <div className="min-w-0">
              <div
                className={`${PHONE_NAME_SIZE} leading-[1.5556] font-semibold text-white min-[641px]:text-[min(1.15rem,calc((100cqw-15.8rem)/12.9))] min-[1025px]:text-[1.5rem] min-[1025px]:leading-[2rem]`}
              >
                {CONTACT_INFO.officeNameShort}
              </div>
              <div className="truncate text-[clamp(10px,calc((100cqw-8.1rem)/19.5),0.75rem)] leading-[1.3333] text-white/90 min-[641px]:text-[0.72rem] min-[1025px]:text-[0.875rem] min-[1025px]:leading-[1.25rem]">
                {CONTACT_INFO.officeNameEn}
              </div>
            </div>
          </Link>

          {/* Login button: 37px tall from 641px, 45.6px from 1025px */}
          {user ? (
            <div className="hidden min-w-0 items-center gap-2 min-[641px]:flex min-[1025px]:gap-4">
              <UserBadge user={user} />
              <button
                type="button"
                onClick={signOut}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-white/60 py-2 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[1025px]:px-5"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only min-[1025px]:not-sr-only">ออกจากระบบ</span>
              </button>
            </div>
          ) : (
            <a
              href={ASSESSMENT_SYSTEM_URL}
              className="hidden shrink-0 items-center whitespace-nowrap rounded-xl border-2 border-white px-3 py-1.5 text-[0.82rem] leading-[1.6] font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[641px]:inline-flex min-[1025px]:px-5 min-[1025px]:py-2 min-[1025px]:text-[1rem]"
            >
              {LOGIN_LABEL}
            </a>
          )}

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-[641px]:hidden"
            aria-label={open ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            {open ? <X className="h-7 w-7" aria-hidden="true" /> : <Menu className="h-7 w-7" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* White menu bar, including its 1px border: 43.4px tall from 641px (items spread out),
          53px from 1025px (items packed left, 8px apart) */}
      <nav
        aria-label="เมนูหลัก"
        className="hidden w-full border-b border-[#f3f4f6] bg-white px-[30px] min-[641px]:block min-[1441px]:px-20"
      >
        <div className="flex w-full items-center justify-between min-[1025px]:justify-start min-[1025px]:gap-2">
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(item);
            const itemClass = `relative inline-flex items-center gap-1 whitespace-nowrap px-[0.2rem] py-[0.7rem] text-[0.875rem] leading-[1.25rem] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#737300] min-[1025px]:px-3 min-[1025px]:py-4 ${
              active
                ? "text-[#737300]"
                : "text-[#4b5563] hover:text-[#737300]"
            }`;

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
          className="fixed inset-0 z-[1300] flex flex-col overflow-y-auto bg-[#737300] px-4 pt-3 pb-6 text-white min-[641px]:hidden"
        >
          <div className="@container flex items-center justify-between gap-3">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Image
                src="/images/logo/quality-pharmacy-logo-outlined.png"
                alt="ตราร้านยาคุณภาพ สภาเภสัชกรรม"
                width={640}
                height={486}
                className="h-12 w-auto shrink-0"
              />
              <span className={`${PHONE_NAME_SIZE} font-semibold text-white`}>
                {CONTACT_INFO.officeNameShort}
              </span>
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={closeMenuAndRestoreFocus}
              aria-label="ปิดเมนู"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-7 w-7" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="เมนูมือถือ" className="mt-3 flex flex-col">
            {NAV_LINKS.map((item) => {
              const active = isActiveRoute(item);
              const linkClass = `flex items-center justify-between border-b border-white/45 py-[0.95rem] text-[1.2rem] text-white transition hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                active ? "font-semibold" : "font-medium"
              }`;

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

          {user ? (
            <div className="mt-6 flex flex-col gap-4">
              <UserBadge user={user} />
              <button
                type="button"
                onClick={signOut}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/60 px-5 py-2.5 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <LogOut className="h-5 w-5" aria-hidden="true" />
                ออกจากระบบ
              </button>
            </div>
          ) : (
            <a
              href={ASSESSMENT_SYSTEM_URL}
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-5 py-2.5 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <LogIn className="h-5 w-5" aria-hidden="true" />
              {LOGIN_LABEL}
            </a>
          )}
        </div>
      )}
    </header>
  );
}
