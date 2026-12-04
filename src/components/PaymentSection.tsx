"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Info, Send } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

const AMOUNT_TYPES = ["ค่าธรรมเนียมใบคำขอ", "ค่าลงทะเบียนการประชุม", "อื่น ๆ"];
const PAYMENT_METHODS = ["โอนผ่านธนาคาร"];
const MAX_FILE_SIZE = 1024 * 1024; // 1 MB
const ALLOWED_FILE = /\.(jpe?g|png|pdf)$/i;

type Values = {
  payerName: string;
  shopName: string;
  amountType: string;
  refNo: string;
  paymentMethod: string;
  amount: string;
  phone: string;
  email: string;
  note: string;
};
type FieldKey = keyof Values | "file";
type Errors = Partial<Record<FieldKey, string>>;

const FIELD_ORDER: { key: FieldKey; label: string }[] = [
  { key: "payerName", label: "ชื่อผู้ชำระเงิน" },
  { key: "shopName", label: "ชื่อร้าน" },
  { key: "amountType", label: "ประเภทยอดที่ชำระ" },
  { key: "refNo", label: "หมายเลขอ้างอิง" },
  { key: "paymentMethod", label: "ชำระโดย" },
  { key: "amount", label: "จำนวนเงิน (บาท)" },
  { key: "file", label: "เอกสารใบชำระเงิน" },
  { key: "phone", label: "เบอร์โทรศัพท์" },
  { key: "email", label: "อีเมล" },
];

const INITIAL_VALUES: Values = {
  payerName: "",
  shopName: "",
  amountType: "",
  refNo: "",
  paymentMethod: PAYMENT_METHODS[0],
  amount: "",
  phone: "",
  email: "",
  note: "",
};

function parsePositiveSatang(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+(?:\.\d{1,2})?$/.test(trimmed)) return null;
  const [bahtPart, satangPart = ""] = trimmed.split(".");
  const baht = Number(bahtPart);
  const satang = Number(satangPart.padEnd(2, "0"));
  if (!Number.isSafeInteger(baht)) return null;
  const totalSatang = baht * 100 + satang;
  if (!Number.isSafeInteger(totalSatang) || totalSatang < 1) return null;
  return totalSatang;
}

function validateFile(file: File | null): string | undefined {
  if (!file) return "กรุณาแนบเอกสารใบชำระเงินตัวอย่าง";
  if (!ALLOWED_FILE.test(file.name)) return "รองรับเฉพาะไฟล์ .jpg, .png หรือ .pdf เท่านั้น";
  if (file.size > MAX_FILE_SIZE) return "ไฟล์มีขนาดเกิน 1 MB กรุณาเลือกไฟล์ใหม่";
  return undefined;
}

function validate(v: Values, file: File | null): Errors {
  const errors: Errors = {};
  if (!v.payerName.trim()) errors.payerName = "กรุณากรอกชื่อผู้ชำระเงิน";
  if (!v.shopName.trim()) errors.shopName = "กรุณากรอกชื่อร้าน";
  if (!v.amountType) errors.amountType = "กรุณาเลือกประเภทยอดที่ชำระ";
  if (!v.refNo.trim()) errors.refNo = "กรุณากรอกหมายเลขอ้างอิง";
  if (!v.paymentMethod) errors.paymentMethod = "กรุณาเลือกช่องทางการชำระ";
  if (parsePositiveSatang(v.amount) === null) {
    errors.amount = "กรุณากรอกจำนวนเงินตั้งแต่ 0.01 บาทขึ้นไป และทศนิยมไม่เกิน 2 ตำแหน่ง";
  }
  if (!v.phone.trim()) errors.phone = "กรุณากรอกเบอร์โทรศัพท์";
  if (!v.email.trim()) errors.email = "กรุณากรอกอีเมล";
  else if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = "รูปแบบอีเมลไม่ถูกต้อง";
  const fileError = validateFile(file);
  if (fileError) errors.file = fileError;
  return errors;
}

const inputClass = (error?: string) =>
  `w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f0f4e0] ${
    error ? "border-[#dc2626] focus:border-[#dc2626]" : "border-[#d1d5db] focus:border-[#737300]"
  }`;

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-[#374151]">
        {label}
        {required && (
          <span className="text-[#dc2626]" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-[#dc2626]">
          {error}
        </p>
      )}
    </div>
  );
}

export function PaymentSection() {
  const [values, setValues] = useState<Values>(INITIAL_VALUES);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitAttempt, setSubmitAttempt] = useState(0);

  const successHeadingRef = useRef<HTMLHeadingElement>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const focusFormOnResetRef = useRef(false);
  const focusErrorSummaryRef = useRef(false);

  const errorItems = FIELD_ORDER.filter(({ key }) => Boolean(errors[key])).map(({ key, label }) => ({
    key,
    label,
    message: errors[key] as string,
  }));

  useEffect(() => {
    if (submitted) {
      successHeadingRef.current?.focus();
    } else if (focusFormOnResetRef.current) {
      focusFormOnResetRef.current = false;
      firstFieldRef.current?.focus();
    }
  }, [submitted]);

  useEffect(() => {
    if (submitAttempt > 0 && focusErrorSummaryRef.current) {
      focusErrorSummaryRef.current = false;
      errorSummaryRef.current?.focus();
    }
  }, [submitAttempt]);

  const setField =
    (name: keyof Values) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [name]: e.target.value }));
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = e.target.files?.[0] ?? null;
    setFile(next);
    setErrors((prev) => ({ ...prev, file: next ? validateFile(next) : undefined }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values, file);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      focusErrorSummaryRef.current = false;
      setSubmitted(true);
    } else {
      focusErrorSummaryRef.current = true;
      setSubmitAttempt((n) => n + 1);
    }
  };

  const reset = () => {
    focusFormOnResetRef.current = true;
    focusErrorSummaryRef.current = false;
    setValues(INITIAL_VALUES);
    setFile(null);
    setErrors({});
    setSubmitAttempt(0);
    setSubmitted(false);
  };

  const focusField = (id: FieldKey) => {
    const el = document.getElementById(id);
    if (el instanceof HTMLElement) {
      el.focus();
    }
  };

  const fieldA11y = (name: FieldKey, isRequired = true) => ({
    required: isRequired,
    "aria-required": isRequired ? true : undefined,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return (
    <section className="mx-auto w-full px-3 py-14 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
      <div className="mb-6 border-b border-[#a7a365] pb-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#737300]">
          แจ้งชำระเงิน (Mockup)
        </span>
        <h1 className="mt-1 text-2xl font-bold text-[#1f2937] sm:text-3xl">
          แจ้งชำระเงินค่าธรรมเนียมและค่าลงทะเบียน
        </h1>
        <p className="mt-1.5 text-sm text-[#4b5563] sm:text-base">
          หน้าตัวอย่างแบบฟอร์มแจ้งชำระเงินสำหรับสาธิตการใช้งานฝั่งหน้าจอ (Frontend Mockup)
        </p>
      </div>

      {/* Prominent mockup / no-transmission warning BEFORE any form entry */}
      <div
        role="note"
        aria-label="คำเตือนโหมดตัวอย่าง"
        className="mb-8 flex flex-col gap-3 rounded-2xl border-2 border-[#d97706] bg-[#fffbeb] p-5 text-[#78350f] sm:flex-row sm:items-start"
      >
        <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-[#b45309]" aria-hidden="true" />
        <div className="space-y-1.5 text-sm leading-relaxed">
          <p className="font-bold text-[#92400e]">
            คำเตือน: หน้านี้เป็นแบบฟอร์มจำลอง (Mockup) ไม่มีการส่งข้อมูลหรืออัปโหลดไฟล์ไปยังสำนักงานฯ
          </p>
          <p>
            กรุณา<strong>อย่ากรอกข้อมูลส่วนตัวจริง อย่ากรอกข้อมูลทางการเงินจริง และอย่าแนบสลิปโอนเงินจริง</strong>{" "}
            หากต้องการแจ้งชำระเงินอย่างเป็นทางการ กรุณาไปที่ระบบแจ้งชำระเงินของสำนักงานรับรองร้านยาคุณภาพโดยตรง
          </p>
          <div className="pt-1">
            <a
              href={CONTACT_INFO.paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#92400e] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#78350f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#92400e]"
            >
              ไปที่หน้าแจ้งชำระเงินจริงของสำนักงานฯ (papc.pharmacycouncil.org)
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-[#dce2c1] bg-[#fbfdf0] p-6 shadow-xs">
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#3e4414]">
              <Info className="h-5 w-5 text-[#737300]" aria-hidden="true" />
              ข้อควรทราบ (สำหรับทดสอบแบบฟอร์ม)
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm text-[#374151]">
              <li>ใช้ข้อมูลสมมติและไฟล์ภาพ/PDF ตัวอย่างขนาดไม่เกิน 1 MB (.jpg, .png หรือ .pdf)</li>
              <li>จำนวนเงินต้องมากกว่า 0 บาท (ตั้งแต่ 0.01 บาทขึ้นไป ทศนิยมไม่เกิน 2 ตำแหน่ง)</li>
              <li>แบบฟอร์มนี้ตรวจสอบข้อมูลในเบราว์เซอร์เท่านั้น ไม่มีการส่งหรือจัดเก็บข้อมูลจริง</li>
              <li>หากต้องการแจ้งชำระเงินจริงหรือสอบถามเพิ่มเติม โทร. {CONTACT_INFO.phone}</li>
            </ul>
            <a
              href={CONTACT_INFO.paymentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#737300] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
            >
              เปิดระบบแจ้งชำระเงินทางการ (เว็บเดิม)
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="rounded-2xl border border-[#dce2c1] bg-white p-6 shadow-xs sm:p-8 lg:col-span-8">
          <h2 className="text-lg font-bold text-[#1f2937]">
            แบบฟอร์มจำลองสำหรับทดสอบแจ้งชำระเงิน
          </h2>
          <p className="mt-1 text-sm text-[#6b7280]">
            ช่องที่มีเครื่องหมาย * จำเป็นต้องกรอก (ใช้ข้อมูลตัวอย่างเท่านั้น)
          </p>

          {submitted ? (
            <div
              role="status"
              className="mt-6 rounded-xl border border-[#a7a365] bg-[#f4f7ee] p-6 text-center"
            >
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#737300]" aria-hidden="true" />
              <h3
                ref={successHeadingRef}
                tabIndex={-1}
                className="mt-3 text-lg font-bold text-[#3e4414] outline-none focus-visible:ring-2 focus-visible:ring-[#737300]"
              >
                ทดสอบแบบฟอร์มสำเร็จ ไม่มีการส่งข้อมูล
              </h3>
              <p className="mt-2 text-sm text-[#4b5563]">
                นี่เป็นการจำลองการทำงานฝั่งหน้าจอเท่านั้น ข้อมูลสำหรับหมายเลขอ้างอิงตัวอย่าง{" "}
                <span className="font-mono font-semibold text-[#737300]">{values.refNo}</span>{" "}
                และไฟล์ที่เลือก<strong>ไม่ได้ถูกส่งหรือบันทึกไปยังสำนักงานฯ</strong>
              </p>
              <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={reset}
                  className="rounded-xl bg-[#737300] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#5a5a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                >
                  ทดลองกรอกแบบฟอร์มอีกครั้ง
                </button>
                <a
                  href={CONTACT_INFO.paymentUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#737300] bg-white px-4 py-2 text-sm font-semibold text-[#454500] transition hover:bg-[#f0f4e0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                >
                  แจ้งชำระเงินจริงที่เว็บสำนักงานฯ
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {errorItems.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="rounded-xl border border-[#fca5a5] bg-[#fef2f2] p-4 text-sm text-[#991b1b] outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]"
                >
                  <p className="font-semibold">
                    พบข้อมูลไม่ครบถ้วนหรือไม่ถูกต้อง {errorItems.length} รายการ กรุณาตรวจสอบ:
                  </p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {errorItems.map((item) => (
                      <li key={item.key}>
                        <a
                          href={`#${item.key}`}
                          onClick={(e) => {
                            e.preventDefault();
                            focusField(item.key);
                          }}
                          className="underline hover:text-[#7f1d1d] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#dc2626]"
                        >
                          {item.label}: {item.message}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="payerName" label="ชื่อผู้ชำระเงิน" required error={errors.payerName}>
                  <input
                    ref={firstFieldRef}
                    id="payerName"
                    type="text"
                    value={values.payerName}
                    onChange={setField("payerName")}
                    placeholder="เช่น ผู้ทดสอบ ระบบ"
                    className={inputClass(errors.payerName)}
                    {...fieldA11y("payerName")}
                  />
                </Field>
                <Field id="shopName" label="ชื่อร้าน" required error={errors.shopName}>
                  <input
                    id="shopName"
                    type="text"
                    value={values.shopName}
                    onChange={setField("shopName")}
                    placeholder="เช่น ร้านยาตัวอย่าง"
                    className={inputClass(errors.shopName)}
                    {...fieldA11y("shopName")}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="amountType" label="ประเภทยอดที่ชำระ" required error={errors.amountType}>
                  <select
                    id="amountType"
                    value={values.amountType}
                    onChange={setField("amountType")}
                    className={`${inputClass(errors.amountType)} bg-white`}
                    {...fieldA11y("amountType")}
                  >
                    <option value="">เลือกประเภทยอดที่ชำระ</option>
                    {AMOUNT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="refNo" label="หมายเลขอ้างอิง" required error={errors.refNo}>
                  <input
                    id="refNo"
                    type="text"
                    value={values.refNo}
                    onChange={setField("refNo")}
                    placeholder="เช่น DEMO-2569-0001"
                    className={inputClass(errors.refNo)}
                    {...fieldA11y("refNo")}
                  />
                </Field>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="paymentMethod" label="ชำระโดย" required error={errors.paymentMethod}>
                  <select
                    id="paymentMethod"
                    value={values.paymentMethod}
                    onChange={setField("paymentMethod")}
                    className={`${inputClass(errors.paymentMethod)} bg-white`}
                    {...fieldA11y("paymentMethod")}
                  >
                    {PAYMENT_METHODS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field id="amount" label="จำนวนเงิน (บาท)" required error={errors.amount}>
                  <input
                    id="amount"
                    type="text"
                    inputMode="decimal"
                    value={values.amount}
                    onChange={setField("amount")}
                    placeholder="0.00"
                    className={inputClass(errors.amount)}
                    {...fieldA11y("amount")}
                  />
                </Field>
              </div>

              <Field id="file" label="เอกสารใบชำระเงิน (ไฟล์ตัวอย่าง)" required error={errors.file}>
                <input
                  id="file"
                  type="file"
                  accept=".jpg,.jpeg,.png,.pdf"
                  onChange={handleFile}
                  className={`${inputClass(errors.file)} file:mr-3 file:rounded-lg file:border-0 file:bg-[#f0f4e0] file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-[#454500]`}
                  {...fieldA11y("file")}
                />
                <p className="mt-1 text-xs text-[#6b7280]">
                  ใช้ไฟล์ตัวอย่าง .jpg, .png, .pdf ขนาดไม่เกิน 1 MB (ห้ามแนบสลิปจริง)
                </p>
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="phone" label="เบอร์โทรศัพท์" required error={errors.phone}>
                  <input
                    id="phone"
                    type="tel"
                    value={values.phone}
                    onChange={setField("phone")}
                    placeholder="เช่น 080-000-0000"
                    className={inputClass(errors.phone)}
                    {...fieldA11y("phone")}
                  />
                </Field>
                <Field id="email" label="อีเมล" required error={errors.email}>
                  <input
                    id="email"
                    type="email"
                    value={values.email}
                    onChange={setField("email")}
                    placeholder="demo@example.com"
                    className={inputClass(errors.email)}
                    {...fieldA11y("email")}
                  />
                </Field>
              </div>

              <Field id="note" label="หมายเหตุ">
                <textarea
                  id="note"
                  rows={3}
                  value={values.note}
                  onChange={setField("note")}
                  placeholder="ข้อมูลตัวอย่างเพิ่มเติม (ถ้ามี)"
                  className={inputClass()}
                />
              </Field>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-[#737300] px-6 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#5a5a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                ทดสอบส่งแบบฟอร์ม (Mockup)
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
