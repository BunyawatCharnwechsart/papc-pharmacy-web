/** Mock ของการเข้าสู่ระบบ ใช้สาธิตเท่านั้น ลบทั้งไฟล์เมื่อมีระบบจริง (การตรวจรหัสผ่านต้องทำฝั่งเซิร์ฟเวอร์) */
import { normalizeLicenseNo } from "@/data/licenses";

/** ต้นแบบระบบประเมิน (คนละเว็บ ไม่ได้ใช้ session ร่วมกัน) ปุ่มเข้าสู่ระบบบน header และการเข้าสู่ระบบสำเร็จที่ /login ไปที่นี่ */
export const ASSESSMENT_SYSTEM_URL = "https://acc-pharm-redesign.vercel.app/login";

export type LoginResult = "success" | "pending" | "suspended" | "invalid";

const DEMO_PASSWORD = "demo-1234";

const ACCOUNTS: Record<string, LoginResult> = {
  "กท.90003/2568": "success",
  "กท.90001/2569": "pending",
  "กท.90002/2565": "suspended",
};

export const DEMO_LOGINS = [
  { username: "กท.90003/2568", password: DEMO_PASSWORD, hint: "เข้าสู่ระบบสำเร็จ" },
  { username: "กท.90001/2569", password: DEMO_PASSWORD, hint: "รอเจ้าหน้าที่ตรวจสอบ" },
  { username: "กท.90002/2565", password: DEMO_PASSWORD, hint: "ใบอนุญาตถูกยกเลิก" },
  { username: "กท.90003/2568", password: "wrong-1234", hint: "รหัสผ่านไม่ถูกต้อง" },
];

export function demoLogin(username: string, password: string): LoginResult {
  const licenseNo = normalizeLicenseNo(username);
  if (!licenseNo || password !== DEMO_PASSWORD) return "invalid";
  return ACCOUNTS[licenseNo] ?? "invalid";
}
