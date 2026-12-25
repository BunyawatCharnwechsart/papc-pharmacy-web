"use client";

import { useState, type ComponentProps } from "react";
import {
  FieldError,
  flushAndFocusInvalid,
  labelClass,
  primaryButtonClass,
  secondaryButtonClass,
  TextField,
} from "@/components/AuthUI";
import type { PharmacyLicense } from "@/data/licenses";
import { CHAIN_GROUP, SHOP_CHAINS, SHOP_GROUPS, SHOP_TYPES } from "@/data/shopOptions";

export type ShopValues = {
  units: string; // จำนวนคูหา
  area: string; // ตร.ม.
  openingHours: string;
  lineId: string;
  facebook: string;
  latLng: string;
  qualitySince: string; // พ.ศ. หรือ 0 ถ้าเป็นปีแรก
  narcoticLicenseNo: string;
  psychotropicLicenseNo: string;
  group: string;
  chain: string;
  types: string[];
  licenseeType: "person" | "company";
};
type Errors = Partial<Record<keyof ShopValues, string>>;

export const INITIAL_SHOP: ShopValues = {
  units: "",
  area: "",
  openingHours: "",
  lineId: "",
  facebook: "",
  latLng: "",
  qualitySince: "",
  narcoticLicenseNo: "",
  psychotropicLicenseNo: "",
  group: SHOP_GROUPS[0].value,
  chain: "",
  types: [],
  licenseeType: "person",
};

const DEMO_SHOP: Partial<ShopValues> = {
  units: "2",
  area: "48.5",
  latLng: "13.7563, 100.5018",
  qualitySince: "0",
};

const LICENSEE_TYPES = [
  { value: "person", label: "บุคคล" },
  { value: "company", label: "นิติบุคคล/บริษัท" },
] as const;

const NUMBER = /^\d+(\.\d+)?$/;
const LAT_LNG = /^(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)$/;

function validate(v: ShopValues): Errors {
  const errors: Errors = {};
  const positive = (value: string) => NUMBER.test(value.trim()) && Number(value) > 0;

  if (!v.units.trim()) errors.units = "กรุณากรอกจำนวนคูหา";
  else if (!positive(v.units)) errors.units = "กรุณากรอกเป็นตัวเลขที่มากกว่า 0";
  if (!v.area.trim()) errors.area = "กรุณากรอกพื้นที่ร้าน";
  else if (!positive(v.area)) errors.area = "กรุณากรอกเป็นตัวเลขที่มากกว่า 0";
  if (v.group === CHAIN_GROUP && !v.chain) errors.chain = "กรุณาเลือกเครือหรือสาขา";
  if (v.latLng.trim()) {
    const match = LAT_LNG.exec(v.latLng.trim());
    if (!match || Math.abs(Number(match[1])) > 90 || Math.abs(Number(match[2])) > 180) {
      errors.latLng = "กรุณากรอกเป็นองศาทศนิยม คั่นด้วยจุลภาค เช่น 13.7563, 100.5018";
    }
  }
  if (v.qualitySince.trim() && !/^(0|25\d{2})$/.test(v.qualitySince.trim())) {
    errors.qualitySince = "กรุณากรอกปี พ.ศ. 4 หลัก หรือ 0 ถ้าเป็นปีแรก";
  }
  return errors;
}

function SelectField({
  id,
  label,
  error,
  children,
  ...props
}: ComponentProps<"select"> & { id: string; label: string; error?: string }) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`min-h-11 w-full rounded-xl border bg-white px-3 py-2 text-base text-[#1f2937] outline-none focus:border-[#737300] focus:ring-2 focus:ring-[#a7a365] disabled:bg-[#f3f4f6] disabled:text-[#6b7280] sm:text-sm ${
          error ? "border-[#dc2626]" : "border-[#d1d5db]"
        }`}
        {...props}
      >
        {children}
      </select>
      <FieldError id={id} message={error} />
    </div>
  );
}

const choiceClass = "flex min-h-11 cursor-pointer items-center gap-3 text-sm text-[#374151]";
const choiceInputClass =
  "h-5 w-5 shrink-0 accent-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";
const groupHeadingClass = "text-base font-semibold text-[#1f2937]";

export function RegisterShopStep({
  license,
  values,
  onChange,
  onBack,
  onConfirm,
}: {
  license: PharmacyLicense;
  values: ShopValues;
  onChange: (patch: Partial<ShopValues>) => void;
  onBack: () => void;
  onConfirm: () => void;
}) {
  const [errors, setErrors] = useState<Errors>({});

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

  const set = (patch: Partial<ShopValues>) => {
    onChange(patch);
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch) as (keyof ShopValues)[]) delete next[key];
      return next;
    });
  };

  /** ค่าและ error ของช่องข้อความหนึ่งช่อง */
  const text = (key: Exclude<keyof ShopValues, "types" | "licenseeType">) => ({
    id: `register-${key}`,
    autoComplete: "off",
    value: values[key],
    error: errors[key],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => set({ [key]: e.target.value }),
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = validate(values);
    if (Object.keys(next).length === 0) return onConfirm();
    flushAndFocusInvalid(e.currentTarget, () => setErrors(next));
  };

  return (
    <form method="post" noValidate onSubmit={handleSubmit} className="mt-2">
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

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <h3 className={groupHeadingClass}>ข้อมูลที่ต้องกรอก</h3>
        <button type="button" onClick={() => set(DEMO_SHOP)} className={secondaryButtonClass}>
          เติมข้อมูลทดลอง
        </button>
      </div>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <TextField label="จำนวนคูหา" inputMode="decimal" {...text("units")} />
        <TextField label="พื้นที่ร้าน (ตร.ม.)" inputMode="decimal" {...text("area")} />
        <SelectField
          id="register-group"
          label="กลุ่มร้านยา"
          value={values.group}
          onChange={(e) => set({ group: e.target.value, chain: "" })}
        >
          {SHOP_GROUPS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
        <SelectField
          id="register-chain"
          label="เครือหรือสาขา (เฉพาะร้านที่มีสาขา)"
          value={values.chain}
          error={errors.chain}
          disabled={values.group !== CHAIN_GROUP}
          onChange={(e) => set({ chain: e.target.value })}
        >
          <option value="">เลือกเครือหรือสาขา</option>
          {SHOP_CHAINS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>
      </div>
      <fieldset className="mt-4">
        <legend className={labelClass}>ประเภทผู้รับอนุญาต</legend>
        <div className="flex flex-wrap gap-x-6">
          {LICENSEE_TYPES.map(({ value, label }) => (
            <label key={value} className={choiceClass}>
              <input
                type="radio"
                name="register-licensee-type"
                value={value}
                checked={values.licenseeType === value}
                onChange={() => set({ licenseeType: value })}
                className={choiceInputClass}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <h3 className={`mt-6 ${groupHeadingClass}`}>ข้อมูลเพิ่มเติม (ไม่บังคับ)</h3>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <TextField label="เวลาทำการร้าน" required={false} {...text("openingHours")} />
        <TextField label="Line ID" required={false} spellCheck={false} {...text("lineId")} />
        <TextField label="Facebook" required={false} spellCheck={false} {...text("facebook")} />
        <TextField
          label="ละติจูด, ลองจิจูด"
          hint="องศาทศนิยม เช่น 13.7563, 100.5018"
          required={false}
          {...text("latLng")}
        />
        <TextField
          label="เป็นร้านยาคุณภาพตั้งแต่ปี พ.ศ."
          hint="ถ้าลงทะเบียนปีแรกให้ใส่ 0"
          inputMode="numeric"
          required={false}
          {...text("qualitySince")}
        />
        <TextField
          label="เลขที่ใบอนุญาตยาเสพติดให้โทษประเภท 3"
          required={false}
          {...text("narcoticLicenseNo")}
        />
        <TextField
          label="เลขที่ใบอนุญาตวัตถุออกฤทธิ์ต่อจิตประสาท"
          required={false}
          {...text("psychotropicLicenseNo")}
        />
      </div>
      <fieldset className="mt-4">
        <legend className={labelClass}>ประเภทร้านยา (เลือกได้หลายข้อ)</legend>
        <div className="grid sm:grid-cols-3">
          {SHOP_TYPES.map((type) => (
            <label key={type} className={choiceClass}>
              <input
                type="checkbox"
                checked={values.types.includes(type)}
                onChange={(e) =>
                  set({
                    types: e.target.checked
                      ? [...values.types, type]
                      : values.types.filter((item) => item !== type),
                  })
                }
                className={choiceInputClass}
              />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-between">
        <button type="button" onClick={onBack} className={secondaryButtonClass}>
          ย้อนกลับ
        </button>
        <button type="submit" className={primaryButtonClass}>
          ยืนยันว่าเป็นร้านของฉัน
        </button>
      </div>
    </form>
  );
}
