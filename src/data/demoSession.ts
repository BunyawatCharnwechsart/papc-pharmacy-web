"use client";

/** สถานะเข้าสู่ระบบจำลอง เก็บแค่เลขใบอนุญาตสมมติในแท็บนี้ ไม่ใช่การยืนยันตัวตนจริง ลบทั้งไฟล์เมื่อมีระบบจริง */
import { useSyncExternalStore } from "react";

const KEY = "papc-demo-session";
const EVENT = "papc-demo-session-change";

export const DEMO_USER = { name: "สมชาย ใจดี", licenseNo: "กท.90003/2568" };

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

export function useDemoUser() {
  const saved = useSyncExternalStore(subscribe, () => sessionStorage.getItem(KEY), () => null);
  return saved === DEMO_USER.licenseNo ? DEMO_USER : null;
}

export function signInDemo() {
  sessionStorage.setItem(KEY, DEMO_USER.licenseNo);
  window.dispatchEvent(new Event(EVENT));
}

export function signOutDemo() {
  sessionStorage.removeItem(KEY);
  window.dispatchEvent(new Event(EVENT));
}
