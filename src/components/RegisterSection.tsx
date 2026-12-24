"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Check } from "lucide-react";
import { AuthCard, Notice, primaryButtonClass, secondaryButtonClass } from "@/components/AuthUI";
import { RegisterAccountStep, type AccountValues } from "@/components/RegisterAccountStep";
import { RegisterLicenseStep } from "@/components/RegisterLicenseStep";
import type { LicenseLookupResult, PharmacyLicense } from "@/data/licenses";

const STEPS = [
  { label: "ใบอนุญาต", heading: "ตรวจสอบใบอนุญาต" },
  { label: "ข้อมูลร้าน", heading: "ยืนยันข้อมูลร้านยา" },
  { label: "ข้อมูลบัญชี", heading: "ข้อมูลบัญชีและหลักฐาน" },
  { label: "รอตรวจสอบ", heading: "รอเจ้าหน้าที่ตรวจสอบ" },
];

type Flow = {
  step: number; // 1-4
  licenseInput: string;
  lookup: LicenseLookupResult | null;
  account: AccountValues;
};

const INITIAL_FLOW: Flow = {
  step: 1,
  licenseInput: "",
  lookup: null,
  account: { email: "", phone: "", password: "", confirmPassword: "", evidence: null, consent: false },
};

const withoutPasswords = (flow: Flow): Flow => ({
  ...flow,
  account: { ...flow.account, password: "", confirmPassword: "" },
});

export function RegisterSection() {
  const [flow, setFlow] = useState(INITIAL_FLOW);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const { step, licenseInput, lookup, account } = flow;
  const license = lookup?.kind === "found" ? lookup.license : null;

  // Next เก็บหน้าไว้ (ซ่อน) หลังเปลี่ยนหน้า: ทิ้งรหัสผ่าน และถ้าส่งคำขอแล้วให้เริ่มใหม่
  useLayoutEffect(
    () => () => setFlow((f) => (f.step === STEPS.length ? INITIAL_FLOW : withoutPasswords(f))),
    []
  );

  const goTo = (next: number) => {
    flushSync(() => setFlow((f) => withoutPasswords({ ...f, step: next })));
    headingRef.current?.focus();
  };

  return (
    <AuthCard wide title="สมัครร้านยาคุณภาพ" description="สมัครบัญชีโดยเริ่มจากเลขที่ใบอนุญาตขายยาของร้าน">
      <ol aria-label="ขั้นตอนการสมัคร" className="mt-6 grid grid-cols-4 gap-1.5">
        {STEPS.map(({ label }, index) => {
          const done = index + 1 < step;
          const active = index + 1 === step;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              className={`border-t-4 pt-2 text-xs leading-snug ${
                active
                  ? "border-[#737300] font-semibold text-[#454500]"
                  : done
                    ? "border-[#a7a365] text-[#454500]"
                    : "border-[#e5e7eb] text-[#6b7280]"
              }`}
            >
              <span className="flex items-center gap-1">
                {index + 1}
                {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
              </span>
              {label}
              {done && <span className="sr-only"> (เสร็จแล้ว)</span>}
            </li>
          );
        })}
      </ol>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="mt-6 scroll-mt-28 text-lg font-bold text-[#1f2937] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
      >
        <span className="block text-sm font-medium text-[#6b7280]">
          ขั้นตอนที่ {step} จาก {STEPS.length}
        </span>{" "}
        {STEPS[step - 1].heading}
      </h2>

      {step === 1 && (
        <RegisterLicenseStep
          value={licenseInput}
          result={lookup}
          onChange={(value) => setFlow((f) => ({ ...f, licenseInput: value, lookup: null }))}
          onResult={(result) => setFlow((f) => ({ ...f, lookup: result }))}
          onContinue={() => goTo(2)}
        />
      )}
      {step === 2 && license && (
        <ShopStep license={license} onBack={() => goTo(1)} onConfirm={() => goTo(3)} />
      )}
      {step === 3 && (
        <RegisterAccountStep
          values={account}
          onChange={(patch) => setFlow((f) => ({ ...f, account: { ...f.account, ...patch } }))}
          onBack={() => goTo(2)}
          onSubmit={() => goTo(4)}
        />
      )}
      {step === 4 && license && <DoneStep license={license} email={account.email.trim()} />}
    </AuthCard>
  );
}

function ShopStep({
  license,
  onBack,
  onConfirm,
}: {
  license: PharmacyLicense;
  onBack: () => void;
  onConfirm: () => void;
}) {
  const rows = [
    ["ชื่อร้าน", license.shopName],
    ["เลขที่ใบอนุญาต", license.licenseNo],
    ["ประเภทใบอนุญาต", license.licenseType],
    ["สถานะ", license.status],
    ["ปีที่หมดอายุ", `พ.ศ. ${license.expiryYear}`],
    ["ที่อยู่", license.address],
    ["ผู้รับอนุญาต", license.licensee],
    ["ผู้ดำเนินกิจการ", license.operator],
    ["เภสัชกรผู้มีหน้าที่ปฏิบัติการ", license.pharmacist],
  ];

  return (
    <div className="mt-2">
      <p className="text-sm text-[#4b5563]">
        ข้อมูลจาก อย. (ข้อมูลจำลอง) แก้ไขในหน้านี้ไม่ได้ กรุณาตรวจสอบว่าเป็นร้านของท่าน
      </p>
      <dl className="mt-3 divide-y divide-[#dce2c1] rounded-xl border border-[#dce2c1] bg-[#fbfdf0] px-4 text-sm">
        {rows.map(([term, value]) => (
          <div key={term} className="grid gap-0.5 py-2.5 sm:grid-cols-[13rem_1fr] sm:gap-3">
            <dt className="text-[#6b7280]">{term}</dt>
            <dd className="font-medium text-[#1f2937]">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button type="button" onClick={onBack} className={secondaryButtonClass}>
          ย้อนกลับ
        </button>
        <button type="button" onClick={onConfirm} className={primaryButtonClass}>
          ยืนยันว่าเป็นร้านของฉัน
        </button>
      </div>
    </div>
  );
}

function DoneStep({ license, email }: { license: PharmacyLicense; email: string }) {
  return (
    <div className="mt-3 space-y-4">
      <Notice tone="success">
        <p className="font-semibold">
          จำลองการส่งคำขอของ {license.shopName} ({license.licenseNo}) เรียบร้อย
        </p>
        <p className="mt-1">
          ขั้นต่อไปคือรอเจ้าหน้าที่ตรวจสอบความเป็นเจ้าของร้าน แล้วแจ้งผลไปที่ {email}
        </p>
      </Notice>
      <Notice tone="warning">
        ระบบตัวอย่าง (Demo): ไม่มีการส่งข้อมูลหรือไฟล์ใด ๆ จริง จึงจะไม่มีเจ้าหน้าที่ติดต่อกลับ
      </Notice>
      <Link href="/" className={secondaryButtonClass}>
        กลับหน้าหลัก
      </Link>
    </div>
  );
}
