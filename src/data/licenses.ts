/**
 * Mock ของการค้นใบอนุญาตขายยาจาก อย. ข้อมูลทั้งหมดสมมติขึ้น ไม่มีการเรียกบริการภายนอก
 * เมื่อมี API จริง: เปลี่ยนเนื้อใน lookupLicense และลบ DEMO_LICENSES (กับกล่องเลขทดลองในหน้าสมัคร)
 */

export type PharmacyLicense = {
  licenseNo: string;
  licenseType: "ขย.1";
  status: "คงอยู่" | "ยกเลิก";
  expiryYear: number; // พ.ศ.
  shopName: string;
  address: string;
  licensee: string; // ผู้รับอนุญาต
  operator: string; // ผู้ดำเนินกิจการ
  pharmacist: string;
  phone: string;
  openingHours: string;
};

export type LicenseLookupResult =
  | { kind: "found"; license: PharmacyLicense }
  | { kind: "not_found"; licenseNo: string }
  | { kind: "cancelled"; licenseNo: string }
  | { kind: "already_registered"; licenseNo: string }
  | { kind: "service_error" }
  | { kind: "invalid_format" };

export const DEMO_LICENSES: { licenseNo: string; hint: string; result: LicenseLookupResult }[] = [
  {
    licenseNo: "กท.90001/2569",
    hint: "พบข้อมูล สถานะคงอยู่",
    result: {
      kind: "found",
      license: {
        licenseNo: "กท.90001/2569",
        licenseType: "ขย.1",
        status: "คงอยู่",
        expiryYear: 2569,
        shopName: "ร้านยาตัวอย่าง",
        address: "99/9 ถนนตัวอย่าง แขวงทดสอบ เขตสมมติ กรุงเทพมหานคร 10000",
        licensee: "นายตัวอย่าง ทดสอบ",
        operator: "นางสาวสมมติ ตัวอย่าง",
        pharmacist: "ภญ.ทดลอง ตัวอย่าง",
        phone: "02-000-0000",
        openingHours: "09:00–20:00 น.",
      },
    },
  },
  {
    licenseNo: "กท.90002/2565",
    hint: "ใบอนุญาตถูกยกเลิก",
    result: { kind: "cancelled", licenseNo: "กท.90002/2565" },
  },
  {
    licenseNo: "กท.90003/2568",
    hint: "ลงทะเบียนในระบบแล้ว",
    result: { kind: "already_registered", licenseNo: "กท.90003/2568" },
  },
  {
    licenseNo: "กท.90004/2569",
    hint: "ระบบ อย. ขัดข้องชั่วคราว",
    result: { kind: "service_error" },
  },
];

// [ขย.1 | ขย.5] ตัวย่อจังหวัด 2 ตัว [.] เลขที่ 1-5 หลัก / ปี พ.ศ. 4 หลัก
const LICENSE_PATTERN = /^(?:ขย\.?\s*[15]\s*)?([ก-ฮ]{2})\s*\.?\s*(\d{1,5})\s*\/\s*(25\d{2})$/;

/** คืนเลขในรูปมาตรฐาน เช่น "กท.90001/2569" หรือ null ถ้ารูปแบบไม่ถูกต้อง */
export function normalizeLicenseNo(input: string): string | null {
  const match = LICENSE_PATTERN.exec(input.trim());
  return match ? `${match[1]}.${match[2]}/${match[3]}` : null;
}

export async function lookupLicense(input: string): Promise<LicenseLookupResult> {
  const licenseNo = normalizeLicenseNo(input);
  if (!licenseNo) return { kind: "invalid_format" };

  await new Promise((resolve) => setTimeout(resolve, 900)); // จำลองเวลารอ อย.

  const demo = DEMO_LICENSES.find((item) => item.licenseNo === licenseNo);
  return demo?.result ?? { kind: "not_found", licenseNo };
}
