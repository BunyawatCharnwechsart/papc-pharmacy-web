"use client";

import { useState } from "react";
import {
  FieldError,
  flushAndFocusInvalid,
  hintClass,
  labelClass,
  linkClass,
  PasswordField,
  primaryButtonClass,
  secondaryButtonClass,
  TextField,
} from "@/components/AuthUI";
import { CONTACT_INFO } from "@/data/mockData";

export type AccountValues = {
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  evidence: File | null;
  consent: boolean;
};
type Errors = Partial<Record<keyof AccountValues, string>>;

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_FILE = /\.(pdf|jpe?g|png)$/i;

function fileError(file: File | null): string | undefined {
  if (!file) return "กรุณาแนบหลักฐานแสดงความเป็นเจ้าของร้าน";
  if (!ALLOWED_FILE.test(file.name)) return "รองรับเฉพาะไฟล์ PDF, JPG หรือ PNG";
  if (file.size > MAX_FILE_SIZE) return "ไฟล์มีขนาดเกิน 5 MB กรุณาเลือกไฟล์ใหม่";
  return undefined;
}

function validate(v: AccountValues): Errors {
  const errors: Errors = {};
  if (!v.email.trim()) errors.email = "กรุณากรอกอีเมล";
  else if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  if (!v.phone.trim()) errors.phone = "กรุณากรอกเบอร์โทรศัพท์";
  else if (!/^(0|\+66)\d{8,9}$/.test(v.phone.replace(/[\s-]/g, ""))) {
    errors.phone = "กรุณากรอกเบอร์โทรศัพท์ 9-10 หลัก ขึ้นต้นด้วย 0";
  }
  if (!v.password) errors.password = "กรุณาตั้งรหัสผ่าน";
  else if (v.password.length < 8) errors.password = "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร";
  if (!v.confirmPassword) errors.confirmPassword = "กรุณายืนยันรหัสผ่าน";
  else if (v.confirmPassword !== v.password) errors.confirmPassword = "รหัสผ่านไม่ตรงกัน";
  errors.evidence = fileError(v.evidence);
  if (!v.consent) errors.consent = "กรุณาให้ความยินยอมก่อนส่งคำขอ";
  return errors;
}

// ข้อมูลสำหรับทดลอง (ลบพร้อมช่องเลือกด้านล่างเมื่อมีระบบจริง)
const demoFile = (name: string, size = 4) => () => new File([new Uint8Array(size)], name);
const DEMO_VALUES = {
  email: "demo@example.com",
  phone: "081-000-0000",
  password: "demo-1234",
  confirmPassword: "demo-1234",
  consent: true,
};
const DEMO_CASES: {
  label: string;
  patch?: Partial<Omit<AccountValues, "evidence">>;
  file?: () => File | null;
}[] = [
  { label: "ข้อมูลครบถูกต้อง (ส่งได้)" },
  { label: "อีเมลผิดรูปแบบ", patch: { email: "demo@example" } },
  { label: "เบอร์โทรศัพท์ไม่ครบ", patch: { phone: "0810" } },
  { label: "รหัสผ่านสั้นเกินไป", patch: { password: "demo", confirmPassword: "demo" } },
  { label: "รหัสผ่านไม่ตรงกัน", patch: { confirmPassword: "demo-5678" } },
  { label: "ไม่ได้แนบหลักฐาน", file: () => null },
  { label: "ไฟล์ผิดประเภท", file: demoFile("หลักฐานตัวอย่าง.txt") },
  { label: "ไฟล์เกิน 5 MB", file: demoFile("หลักฐานตัวอย่าง-ใหญ่.pdf", MAX_FILE_SIZE + 1) },
  { label: "ไม่ให้ความยินยอม PDPA", patch: { consent: false } },
];

export function RegisterAccountStep({
  values,
  onChange,
  onBack,
  onSubmit,
}: {
  values: AccountValues;
  onChange: (patch: Partial<AccountValues>) => void;
  onBack: () => void;
  onSubmit: () => void;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [demoCase, setDemoCase] = useState("");

  const fillDemo = (index: string) => {
    const { patch, file = demoFile("หลักฐานตัวอย่าง.pdf") } = DEMO_CASES[Number(index)];
    setDemoCase(index);
    onChange({ ...DEMO_VALUES, evidence: file(), ...patch });
    setErrors({});
  };

  const set = <K extends keyof AccountValues>(key: K, value: AccountValues[K]) => {
    setDemoCase(""); // แก้เองแล้ว จึงไม่ตรงกับกรณีที่เลือกไว้
    onChange({ [key]: value });
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(values);
    if (Object.values(next).every((message) => !message)) return onSubmit();
    flushAndFocusInvalid(e.currentTarget, () => setErrors(next));
  };

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="mt-4 space-y-4">
      <div className="rounded-xl border border-dashed border-[#a7a365] bg-[#fbfdf0] p-4">
        <label htmlFor="register-demo-case" className="mb-1.5 block text-sm font-semibold text-[#3e4414]">
          ข้อมูลสำหรับทดลอง
        </label>
        <select
          id="register-demo-case"
          value={demoCase}
          aria-describedby="register-demo-case-hint"
          onChange={(e) => fillDemo(e.target.value)}
          className="min-h-11 w-full rounded-xl border border-[#d1d5db] bg-white px-3 py-2 text-base text-[#1f2937] outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#a7a365] sm:text-sm"
        >
          <option value="" disabled>
            เลือกกรณีที่ต้องการทดสอบ
          </option>
          {DEMO_CASES.map(({ label }, index) => (
            <option key={label} value={index}>
              {label}
            </option>
          ))}
        </select>
        <p id="register-demo-case-hint" className={hintClass}>
          ระบบจะเติมทุกช่องให้ แล้วกด “ส่งคำขอสมัคร” เพื่อดูผล
        </p>
      </div>
      <p className="text-sm text-[#4b5563]">กรุณากรอกให้ครบทุกช่อง</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="register-email"
          label="อีเมล"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(e) => set("email", e.target.value)}
        />
        <TextField
          id="register-phone"
          label="เบอร์โทรศัพท์"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(e) => set("phone", e.target.value)}
        />
        <PasswordField
          id="register-password"
          label="รหัสผ่าน"
          hint="อย่างน้อย 8 ตัวอักษร"
          autoComplete="new-password"
          value={values.password}
          error={errors.password}
          onChange={(e) => set("password", e.target.value)}
        />
        <PasswordField
          id="register-confirm-password"
          label="ยืนยันรหัสผ่าน"
          toggleName="รหัสผ่านที่ยืนยัน"
          autoComplete="new-password"
          value={values.confirmPassword}
          error={errors.confirmPassword}
          onChange={(e) => set("confirmPassword", e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="register-evidence" className={labelClass}>
          หลักฐานแสดงความเป็นเจ้าของร้าน
        </label>
        {/* ช่องไฟล์จริงซ้อนโปร่งใสอยู่ด้านบน เพื่อให้ข้อความเป็นภาษาไทยและยังเห็นชื่อไฟล์เมื่อย้อนกลับมา */}
        <div
          className={`relative flex min-h-11 items-center gap-3 rounded-xl border px-2 py-1.5 text-sm focus-within:ring-2 focus-within:ring-[#737300] ${
            errors.evidence ? "border-[#dc2626]" : "border-[#d1d5db]"
          }`}
        >
          <span
            aria-hidden="true"
            className="shrink-0 rounded-lg bg-[#f0f4e0] px-3 py-1.5 font-medium text-[#454500]"
          >
            เลือกไฟล์
          </span>
          <span id="register-evidence-name" className="min-w-0 truncate text-[#4b5563]">
            {values.evidence?.name ?? "ยังไม่ได้เลือกไฟล์"}
          </span>
          <input
            id="register-evidence"
            type="file"
            required
            onClick={(e) => {
              e.currentTarget.value = ""; // ให้เลือกไฟล์เดิมซ้ำได้หลังใช้ข้อมูลทดลอง
            }}
            accept=".pdf,.jpg,.jpeg,.png"
            aria-invalid={errors.evidence ? true : undefined}
            aria-describedby={`register-evidence-name register-evidence-hint${
              errors.evidence ? " register-evidence-error" : ""
            }`}
            onChange={(e) => {
              const file = e.target.files?.[0] ?? null;
              set("evidence", file);
              if (file) setErrors((prev) => ({ ...prev, evidence: fileError(file) }));
            }}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </div>
        <p id="register-evidence-hint" className={hintClass}>
          เช่น สำเนาใบอนุญาตขายยา ไฟล์ PDF, JPG หรือ PNG ไม่เกิน 5 MB (ตัวอย่างนี้ไม่มีการอัปโหลด)
        </p>
        <FieldError id="register-evidence" message={errors.evidence} />
      </div>

      <div>
        <label
          htmlFor="register-consent"
          className="flex min-h-11 cursor-pointer items-start gap-3 py-1 text-sm text-[#374151]"
        >
          <input
            id="register-consent"
            type="checkbox"
            required
            checked={values.consent}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "register-consent-error" : undefined}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
          />
          <span>
            ข้าพเจ้ายินยอมให้สำนักงานฯ เก็บรวบรวมและใช้ข้อมูลส่วนบุคคล เพื่อการสมัครและตรวจสอบความเป็นเจ้าของร้าน
            ตาม พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล (PDPA)
          </span>
        </label>
        <FieldError id="register-consent" message={errors.consent} />
        <a
          href={CONTACT_INFO.privacyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} ml-8 text-sm`}
        >
          อ่านประกาศความเป็นส่วนตัว
          <span className="sr-only"> (เปิดในแท็บใหม่)</span>
        </a>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button type="button" onClick={onBack} className={secondaryButtonClass}>
          ย้อนกลับ
        </button>
        <button type="submit" className={primaryButtonClass}>
          ส่งคำขอสมัคร
        </button>
      </div>
    </form>
  );
}
