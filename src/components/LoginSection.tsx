"use client";

import Link from "next/link";
import { useLayoutEffect, useState } from "react";
import {
  AuthCard,
  DemoPicker,
  flushAndFocusInvalid,
  linkClass,
  Notice,
  PasswordField,
  primaryButtonClass,
  secondaryButtonClass,
  TextField,
} from "@/components/AuthUI";
import { ASSESSMENT_SYSTEM_URL, DEMO_LOGINS, demoLogin, type LoginResult } from "@/data/demoAccounts";
import { signInDemo, signOutDemo, useDemoUser } from "@/data/demoSession";

type Errors = { username?: string; password?: string };

type Failure = Exclude<LoginResult, "success">;

const FAILURES: Record<Failure, { tone: "warning" | "error"; message: string }> = {
  pending: {
    tone: "warning",
    message: "บัญชีนี้รอเจ้าหน้าที่ตรวจสอบความเป็นเจ้าของร้าน จึงยังเข้าใช้งานไม่ได้",
  },
  suspended: { tone: "error", message: "ใบอนุญาตของร้านนี้ถูกยกเลิกแล้ว จึงเข้าใช้งานไม่ได้" },
  invalid: { tone: "error", message: "เลขที่ใบอนุญาต ชื่อผู้ใช้ หรือรหัสผ่านไม่ถูกต้อง" },
};

export function LoginSection() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Failure | null>(null);
  const user = useDemoUser();

  // Next เก็บหน้าไว้ (ซ่อน) หลังเปลี่ยนหน้า: ไม่เก็บรหัสผ่านและข้อความเก่าค้างไว้
  useLayoutEffect(
    () => () => {
      setPassword("");
      setErrors({});
      setResult(null);
    },
    []
  );

  const edit = (field: keyof Errors, setValue: (value: string) => void, value: string) => {
    setValue(value);
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setResult(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Errors = {
      username: username.trim() ? undefined : "กรุณากรอกเลขที่ใบอนุญาต ขย.5 หรือชื่อผู้ใช้",
      password: password ? undefined : "กรุณากรอกรหัสผ่าน",
    };
    const outcome = next.username || next.password ? null : demoLogin(username, password);
    if (outcome === "success") {
      setPassword(""); // กดย้อนกลับจากเว็บปลายทางแล้วต้องไม่เหลือรหัสผ่านในช่อง
      signInDemo();
      window.location.assign(ASSESSMENT_SYSTEM_URL);
      return;
    }
    flushAndFocusInvalid(e.currentTarget, () => {
      setErrors(next);
      setResult(outcome);
    });
  };

  if (user) {
    return (
      <AuthCard title="เข้าสู่ระบบแล้ว" description={`สวัสดี ${user.name} (${user.licenseNo})`}>
        <div className="mt-6 flex flex-col gap-3">
          <a href={ASSESSMENT_SYSTEM_URL} className={primaryButtonClass}>
            ไปที่ระบบประเมินร้านยาคุณภาพ
          </a>
          <Link href="/" className={secondaryButtonClass}>
            ไปหน้าหลัก
          </Link>
          <button type="button" onClick={signOutDemo} className={secondaryButtonClass}>
            ออกจากระบบ
          </button>
        </div>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="เข้าสู่ระบบ" description="สำหรับร้านยาที่มีบัญชีในระบบร้านยาคุณภาพ">
      <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 space-y-4">
        <TextField
          id="login-username"
          label="เลขที่ใบอนุญาต ขย.5 หรือชื่อผู้ใช้"
          autoComplete="username"
          autoCapitalize="none"
          spellCheck={false}
          value={username}
          error={errors.username}
          onChange={(e) => edit("username", setUsername, e.target.value)}
        />
        <div>
          <PasswordField
            id="login-password"
            label="รหัสผ่าน"
            autoComplete="current-password"
            value={password}
            error={errors.password}
            onChange={(e) => edit("password", setPassword, e.target.value)}
          />
          <div className="flex justify-end text-sm">
            <Link href="/forgot-password" className={linkClass}>
              ลืมรหัสผ่าน?
            </Link>
          </div>
        </div>
        <button type="submit" className={`${primaryButtonClass} w-full`}>
          เข้าสู่ระบบ
        </button>
      </form>

      <div role="status">
        {result && (
          <div className="mt-4">
            <Notice tone={FAILURES[result].tone}>
              <p className="font-semibold">{FAILURES[result].message}</p>
              <p className="mt-1 text-xs">ผลจำลองจากข้อมูลทดลอง ยังไม่ได้เข้าสู่ระบบจริง และไม่มีการส่งข้อมูลใด ๆ</p>
            </Notice>
          </div>
        )}
      </div>

      <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 text-sm text-[#4b5563]">
        ยังไม่มีบัญชี?
        <Link href="/register" className={linkClass}>
          สมัครร้านยาคุณภาพ
        </Link>
      </p>

      <DemoPicker
        title="บัญชีสำหรับทดลอง"
        note="กดเพื่อเติมเลขและรหัสผ่าน แล้วกด “เข้าสู่ระบบ” ข้อมูลอื่นจะได้ผลว่าไม่ถูกต้อง"
        items={DEMO_LOGINS.map((demo) => ({
          value: demo.username,
          hint: demo.hint,
          onPick: () => {
            setUsername(demo.username);
            setPassword(demo.password);
            setErrors({});
            setResult(null);
          },
        }))}
      />
    </AuthCard>
  );
}
