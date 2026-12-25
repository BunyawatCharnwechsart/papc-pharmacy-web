"use client";

/** ชิ้นส่วนที่หน้าเข้าสู่ระบบ สมัคร และลืมรหัสผ่านใช้ร่วมกัน */

import { useLayoutEffect, useState, type ComponentProps, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { AlertTriangle, CheckCircle2, Eye, EyeOff, Info } from "lucide-react";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";
const buttonBase = `inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition ${focusRing}`;

export const primaryButtonClass = `${buttonBase} bg-[#737300] text-white shadow-xs hover:bg-[#5a5a00] aria-disabled:cursor-wait aria-disabled:opacity-70`;
export const secondaryButtonClass = `${buttonBase} border border-[#737300] bg-white text-[#454500] hover:bg-[#f0f4e0]`;
export const linkClass = `inline-flex min-h-11 items-center gap-1.5 font-semibold text-[#737300] hover:underline ${focusRing}`;
export const labelClass = "mb-1.5 block text-sm font-medium text-[#374151]";
export const hintClass = "mt-1 text-xs text-[#6b7280]";

/** แสดง error ที่เพิ่งตั้งค่าก่อน แล้วค่อยย้ายโฟกัสไปช่องแรกที่ผิด (เรียกตอน submit เท่านั้น) */
export function flushAndFocusInvalid(form: HTMLFormElement, update: () => void) {
  flushSync(update);
  form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
}

export function AuthCard({
  title,
  description,
  wide,
  children,
}: {
  title: string;
  description: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto w-full px-3 py-10 sm:px-[30px] sm:py-14">
      <div
        className={`mx-auto w-full rounded-2xl border border-[#dce2c1] bg-white p-5 shadow-xs sm:p-8 ${
          wide ? "max-w-2xl" : "max-w-md"
        }`}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-[#737300]">
          ระบบร้านยาคุณภาพ
        </span>
        <h1 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">{title}</h1>
        <p className="mt-1.5 text-sm text-[#4b5563]">{description}</p>
        <p className="mt-3 rounded-lg bg-[#fffbeb] px-3 py-2 text-xs text-balance text-[#92400e]">
          หน้าตัวอย่าง (Demo) ยังไม่มีระบบจริง กรุณาอย่ากรอกข้อมูลหรือรหัสผ่านจริง
        </p>
        {children}
      </div>
    </section>
  );
}

const TONES = {
  success: { box: "border-[#a7a365] bg-[#f4f7ee] text-[#3e4414]", Icon: CheckCircle2 },
  info: { box: "border-[#dce2c1] bg-[#fbfdf0] text-[#3e4414]", Icon: Info },
  warning: { box: "border-[#d97706] bg-[#fffbeb] text-[#78350f]", Icon: AlertTriangle },
  error: { box: "border-[#fca5a5] bg-[#fef2f2] text-[#991b1b]", Icon: AlertTriangle },
};

export function Notice({ tone, children }: { tone: keyof typeof TONES; children: ReactNode }) {
  const { box, Icon } = TONES[tone];
  return (
    <div className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${box}`}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 wrap-anywhere">{children}</div>
    </div>
  );
}

/** กล่องรายการข้อมูลทดลอง กดแล้วเติมลงฟอร์ม */
export function DemoPicker({
  title,
  note,
  items,
}: {
  title: string;
  note: string;
  items: { value: string; hint: string; onPick: () => void }[];
}) {
  return (
    <div className="mt-6 rounded-xl border border-dashed border-[#a7a365] bg-[#fbfdf0] p-4">
      <p className="text-sm font-semibold text-[#3e4414]">{title}</p>
      <ul className="mt-2 space-y-2">
        {items.map(({ value, hint, onPick }) => (
          <li key={`${value} ${hint}`}>
            <button
              type="button"
              onClick={onPick}
              className={`flex min-h-11 w-full flex-wrap items-center justify-between gap-x-3 rounded-lg border border-[#dce2c1] bg-white px-3 py-2 text-left text-sm transition hover:bg-[#f0f4e0] ${focusRing}`}
            >
              <span className="font-mono font-semibold text-[#454500]">{value}</span>
              <span className="text-[#4b5563]">{hint}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-xs text-[#6b7280]">{note}</p>
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={`${id}-error`} className="mt-1 text-xs text-[#dc2626]">
      {message}
    </p>
  );
}

type TextFieldProps = ComponentProps<"input"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  /** ปุ่มที่วางทับด้านขวาของช่อง */
  adornment?: ReactNode;
};

export function TextField({ id, label, hint, error, adornment, ...props }: TextFieldProps) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          className={`min-h-11 w-full rounded-xl border px-3.5 py-2.5 text-base outline-none focus:ring-2 focus:ring-[#f0f4e0] sm:text-sm ${
            error ? "border-[#dc2626] focus:border-[#dc2626]" : "border-[#d1d5db] focus:border-[#737300]"
          } ${adornment ? "pr-12" : ""}`}
          {...props}
        />
        {adornment}
      </div>
      {hint && (
        <p id={`${id}-hint`} className={hintClass}>
          {hint}
        </p>
      )}
      <FieldError id={id} message={error} />
    </div>
  );
}

export function PasswordField({
  toggleName = "รหัสผ่าน",
  ...props
}: Omit<TextFieldProps, "type" | "adornment"> & { toggleName?: string }) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  // Next เก็บหน้าไว้ (ซ่อน) หลังเปลี่ยนหน้า จึงต้องกลับไปซ่อนรหัสผ่านเอง
  useLayoutEffect(() => () => setVisible(false), []);

  return (
    <TextField
      {...props}
      type={visible ? "text" : "password"}
      spellCheck={false}
      autoCapitalize="none"
      autoCorrect="off"
      adornment={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={`${visible ? "ซ่อน" : "แสดง"}${toggleName}`}
          aria-controls={props.id}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-xl text-[#6b7280] hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#737300]"
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </button>
      }
    />
  );
}
