"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { LoaderCircle, Search } from "lucide-react";
import {
  DemoPicker,
  flushAndFocusInvalid,
  linkClass,
  Notice,
  primaryButtonClass,
  secondaryButtonClass,
  TextField,
} from "@/components/AuthUI";
import { DEMO_LICENSES, lookupLicense, type LicenseLookupResult } from "@/data/licenses";

export function RegisterLicenseStep({
  value,
  result,
  onChange,
  onResult,
  onContinue,
}: {
  value: string;
  result: LicenseLookupResult | null;
  onChange: (value: string) => void;
  onResult: (result: LicenseLookupResult | null) => void;
  onContinue: () => void;
}) {
  const [pending, setPending] = useState(false);
  const submitRef = useRef<HTMLButtonElement>(null);
  const busyRef = useRef(false); // กันกดตรวจสอบซ้ำ
  const lookupIdRef = useRef(0); // เพิ่มเมื่อค้นใหม่หรือแก้เลข ผลของรอบเก่าจะถูกทิ้ง

  const formatError =
    result?.kind !== "invalid_format"
      ? undefined
      : value.trim()
        ? "รูปแบบเลขที่ใบอนุญาตไม่ถูกต้อง ตัวอย่างที่ถูกต้อง: กท.12345/2569"
        : "กรุณากรอกเลขที่ใบอนุญาต";

  const change = (next: string) => {
    lookupIdRef.current += 1;
    busyRef.current = false;
    setPending(false);
    onChange(next);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busyRef.current) return;
    busyRef.current = true;
    const form = e.currentTarget;
    const lookupId = ++lookupIdRef.current;
    setPending(true);
    onResult(null);

    const next = await lookupLicense(value);
    if (lookupId !== lookupIdRef.current) return;

    busyRef.current = false;
    flushAndFocusInvalid(form, () => {
      setPending(false);
      onResult(next);
    });
  };

  return (
    <>
      <form method="post" noValidate onSubmit={handleSubmit} className="mt-4">
        <TextField
          id="register-license"
          label="เลขที่ใบอนุญาตขายยา"
          hint="ตัวย่อจังหวัด เลขที่ และปี พ.ศ. เช่น กท.12345/2569"
          autoComplete="off"
          spellCheck={false}
          value={value}
          error={formatError}
          onChange={(e) => change(e.target.value)}
        />
        <button
          ref={submitRef}
          type="submit"
          aria-disabled={pending}
          className={`${primaryButtonClass} mt-4 w-full sm:w-auto`}
        >
          {pending ? (
            <LoaderCircle className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            <Search className="h-4 w-4" aria-hidden="true" />
          )}
          {pending ? "กำลังตรวจสอบ..." : "ตรวจสอบ"}
        </button>

        <div role="status" className="mt-4 empty:mt-0">
          {pending && <p className="text-sm text-[#4b5563]">กำลังตรวจสอบข้อมูลกับ อย. (จำลอง)...</p>}

          {result?.kind === "invalid_format" && <p className="sr-only">{formatError}</p>}

          {result?.kind === "found" && (
            <Notice tone="success">
              <p>
                พบข้อมูลใบอนุญาต {result.license.licenseNo} ({result.license.shopName})
              </p>
              <button type="button" onClick={onContinue} className={`${primaryButtonClass} mt-3`}>
                ถัดไป: ดูข้อมูลร้าน
              </button>
            </Notice>
          )}

          {result?.kind === "cancelled" && (
            <Notice tone="error">
              <p>ใบอนุญาต {result.licenseNo} ถูกยกเลิกแล้ว จึงใช้สมัครไม่ได้</p>
              <Link href="/contact" className={linkClass}>
                ติดต่อสำนักงานฯ หากข้อมูลไม่ถูกต้อง
              </Link>
            </Notice>
          )}

          {result?.kind === "already_registered" && (
            <Notice tone="warning">
              <p>ใบอนุญาต {result.licenseNo} ลงทะเบียนในระบบแล้ว ไม่ต้องสมัครซ้ำ</p>
              <Link href="/login" className={linkClass}>
                ไปหน้าเข้าสู่ระบบ
              </Link>
            </Notice>
          )}

          {result?.kind === "service_error" && (
            <Notice tone="error">
              <p>ติดต่อระบบของ อย. ไม่ได้ชั่วคราว (จำลอง) จึงยังไม่ได้ตรวจสอบใบอนุญาตนี้</p>
              {/* ปุ่มนี้จะหายไประหว่างค้นใหม่ จึงย้ายโฟกัสไปปุ่มตรวจสอบก่อน */}
              <button
                type="submit"
                onClick={() => submitRef.current?.focus()}
                className={`${secondaryButtonClass} mt-3`}
              >
                ลองใหม่
              </button>
            </Notice>
          )}

          {result?.kind === "not_found" && (
            <Notice tone="warning">
              <p>ไม่พบใบอนุญาต {result.licenseNo} ในข้อมูลของ อย. (จำลอง)</p>
              <p>กรุณาตรวจสอบตัวย่อจังหวัด เลขที่ และปี พ.ศ. อีกครั้ง</p>
            </Notice>
          )}
        </div>
      </form>

      <DemoPicker
        title="เลขสำหรับทดลอง"
        note="เลขอื่นที่ถูกรูปแบบจะได้ผลว่าไม่พบข้อมูล"
        items={DEMO_LICENSES.map(({ licenseNo, hint }) => ({
          value: licenseNo,
          hint,
          onPick: () => change(licenseNo),
        }))}
      />
    </>
  );
}
