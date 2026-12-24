"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogIn, LogOut, Menu, UserRound, X } from "lucide-react";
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

/** ปุ่มเข้าสู่ระบบ (Mockup: ไปหน้าตัวอย่าง ไม่มี Backend ในเว็บนี้) */
const LOGIN_URL = "/login";
const LOGIN_LABEL = "เข้าสู่ระบบร้านยาคุณภาพ";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** คำทักทายหลังเข้าสู่ระบบ (จำลอง) */
function UserBadge({ user }: { user: typeof DEMO_USER }) {
  return (
    <div className="flex min-w-0 items-center gap-3 rounded-full bg-white/20 py-1 pr-1 pl-5 sm:max-md:px-3 md:max-lg:pl-4">
      <div className="min-w-0 flex-1 text-right leading-tight text-white">
        <div className="truncate text-base font-medium">สวัสดี {user.name}</div>
        <div className="truncate text-[13px]">ขย.5 {user.licenseNo}
          <span className="sm:max-md:hidden"> (จำลอง)</span></div>
      </div>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full sm:max-md:hidden border-2 border-white bg-[#f0f4e0] text-[#737300]">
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
    <header className="sticky top-0 z-50 w-full sm:contents">
      {/* Top solid olive band (unchanged structure) */}
      <div ref={topBandRef} className="w-full bg-[#737300] text-white">
        <div className="flex w-full items-center justify-between gap-2.5 px-4 py-3 sm:gap-4 sm:px-[30px] sm:py-3.5 min-[1441px]:px-20!">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:gap-4"
          >
            {/* Transparent logo with a white outline on the lettering, so it reads on the olive band.
                Negative margins let it grow into the band padding without making the band taller. */}
            <Image
              src="/images/logo/quality-pharmacy-logo-outlined.png"
              alt="ตราร้านยาคุณภาพ สภาเภสัชกรรม"
              width={640}
              height={486}
              className="h-10 w-auto shrink-0 min-[375px]:-my-[5px] min-[375px]:h-[50px] sm:my-0! sm:h-[55px]! md:-my-2! md:h-[71px]!"
              priority
            />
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
          {user ? (
            <div className="hidden min-w-0 items-center gap-2 sm:flex lg:gap-4">
              <UserBadge user={user} />
              <button
                type="button"
                onClick={signOut}
                className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full py-2 lg:px-5 border border-white/60 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only lg:not-sr-only">ออกจากระบบ</span>
              </button>
            </div>
          ) : (
            <Link
              href={LOGIN_URL}
              className="hidden shrink-0 items-center whitespace-nowrap rounded-xl border-2 border-white px-5 py-2 text-base font-medium text-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1)] transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:inline-flex"
            >
              {LOGIN_LABEL}
            </Link>
          )}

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
        className="sticky top-0 z-50 hidden w-full border-b border-[#f3f4f6] bg-white px-[30px] sm:block min-[1441px]:px-20!"
      >
        <div className="flex w-full items-center justify-between gap-0 py-2 min-[1441px]:justify-start min-[1441px]:gap-2">
          {NAV_LINKS.map((item) => {
            const active = isActiveRoute(item);
            const itemClass = `relative inline-flex items-center gap-1 whitespace-nowrap px-[3.2px] py-[11.2px] text-[14px] leading-[1.5] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#737300] min-[1441px]:p-3 ${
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
          className="fixed inset-0 z-[1300] flex flex-col overflow-y-auto bg-[#737300] px-5 pt-3 pb-6 text-white sm:hidden"
        >
          <div className="flex items-center justify-between gap-3">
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
                className="h-10 w-auto shrink-0"
              />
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
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 border border-white/60 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <LogOut className="h-5 w-5" aria-hidden="true" />
                ออกจากระบบ
              </button>
            </div>
          ) : (
            <Link
              href={LOGIN_URL}
              onClick={() => setOpen(false)}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl border-2 border-white px-5 py-2.5 text-base font-medium text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <LogIn className="h-5 w-5" aria-hidden="true" />
              {LOGIN_LABEL}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
