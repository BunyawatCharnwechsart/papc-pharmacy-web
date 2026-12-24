"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import { ArrowLeft } from "lucide-react";
import {
  AuthCard,
  flushAndFocusInvalid,
  linkClass,
  Notice,
  primaryButtonClass,
  TextField,
} from "@/components/AuthUI";

export function ForgotPasswordSection() {
  const [account, setAccount] = useState("");
  const [error, setError] = useState<string>();
  const [submitted, setSubmitted] = useState(false);

  // Next เก็บหน้าไว้ (ซ่อน) หลังเปลี่ยนหน้า: ไม่ให้ข้อความเก่าค้างตอนกลับมา
  useLayoutEffect(
    () => () => {
      setError(undefined);
      setSubmitted(false);
    },
    []
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = account.trim() ? undefined : "กรุณากรอกเลขที่ใบอนุญาต ขย.5 หรือชื่อผู้ใช้";
    flushAndFocusInvalid(e.currentTarget, () => {
      setError(next);
      setSubmitted(!next);
    });
  };

  return (
    <AuthCard title="ลืมรหัสผ่าน" description="กรอกข้อมูลบัญชีเพื่อขอลิงก์ตั้งรหัสผ่านใหม่">
      <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
        <TextField
          id="forgot-account"
          label="เลขที่ใบอนุญาต ขย.5 หรือชื่อผู้ใช้"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          value={account}
          error={error}
          onChange={(e) => {
            setAccount(e.target.value);
            setError(undefined);
            setSubmitted(false);
          }}
        />
        <button type="submit" className={`${primaryButtonClass} w-full`}>
          ขอลิงก์ตั้งรหัสผ่านใหม่
        </button>
      </form>

      <div role="status">
        {submitted && (
          <div className="mt-4">
            <Notice tone="info">
              <p>หากมีบัญชี ระบบจะส่งลิงก์ตั้งรหัสผ่านใหม่ไปยังอีเมลที่ลงทะเบียนไว้</p>
              <p className="mt-1 font-semibold">
                ระบบตัวอย่าง (Demo): ไม่มีการส่งอีเมลหรือข้อมูลใด ๆ จริง
              </p>
            </Notice>
          </div>
        )}
      </div>

      <p className="mt-4 flex justify-center text-sm">
        <Link href="/login" className={linkClass}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          กลับไปหน้าเข้าสู่ระบบ
        </Link>
      </p>
    </AuthCard>
  );
}
