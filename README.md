# เว็บไซต์สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม

ต้นแบบ (mockup) ของเว็บใหม่ที่จะใช้แทน [papc.pharmacycouncil.org](https://papc.pharmacycouncil.org) มีเฉพาะส่วน frontend ยังไม่มี backend

**เว็บตัวอย่าง:** https://papc-pharmacy-web.vercel.app

> [!IMPORTANT]
> ทุกฟอร์มในเว็บนี้เป็นการจำลอง ไม่มีการส่งข้อมูล อัปโหลดไฟล์ หรือเข้าสู่ระบบจริง อย่ากรอกข้อมูลส่วนตัวหรือรหัสผ่านจริง

## เริ่มใช้งาน

ต้องมี Node.js 20.9 ขึ้นไป ไม่ต้องตั้งค่า environment variable

```bash
git clone https://github.com/BunyawatCharnwechsart/papc-pharmacy-web.git
cd papc-pharmacy-web
npm ci
npm run dev
```

เปิด http://localhost:3000

| คำสั่ง | ใช้ทำอะไร |
|---|---|
| `npm run dev` | เปิดเว็บสำหรับพัฒนา |
| `npm run lint` | ตรวจโค้ดด้วย ESLint |
| `npx tsc --noEmit` | ตรวจชนิดข้อมูล TypeScript |
| `npm run build` | สร้างเว็บสำหรับใช้งานจริง |
| `npm run start` | เปิดเว็บที่ build แล้ว |

## หน้าในเว็บ

| หน้า | เนื้อหา |
|---|---|
| `/` | แบนเนอร์ ข้อมูลสำนักงาน รายชื่อร้านยาคุณภาพ บริการ เอกสาร การประชุม และข่าว |
| `/about` | เกี่ยวกับสำนักงานและรายชื่อร้านยาคุณภาพ |
| `/services` | งานบริการ |
| `/news`, `/news/[id]` | ข่าวสารและบทความ |
| `/training` | หลักสูตรฝึกอบรม |
| `/conferences`, `/meetings/[id]` | ประชุมวิชาการและรายละเอียดการประชุม |
| `/announcements` | ดาวน์โหลดประกาศ ระเบียบ และแบบฟอร์ม |
| `/contact` | ช่องทางติดต่อ แผนที่ และฟอร์มติดต่อ (จำลอง) |
| `/payment` | แจ้งชำระเงิน (จำลอง) |
| `/register` | สมัครร้านยาคุณภาพ 4 ขั้นตอน (จำลอง) |
| `/login`, `/forgot-password` | เข้าสู่ระบบและลืมรหัสผ่าน (จำลอง) |

## ลองเข้าสู่ระบบและสมัคร

ใต้ฟอร์มใน `/login` และขั้นที่ 1 ของ `/register` มีรายการข้อมูลทดลอง กดเลือกแล้วระบบเติมให้

- **เข้าสู่ระบบสำเร็จ:** เลือก `กท.90003/2568` แล้วเว็บจะพาไป[ต้นแบบระบบประเมิน](https://acc-pharm-redesign.vercel.app/login)
- **สมัครได้ครบ 4 ขั้น:** เลือก `กท.90001/2569`
- **กรณีอื่น:** รอตรวจสอบ ใบอนุญาตถูกยกเลิก รหัสผ่านผิด ลงทะเบียนแล้ว และระบบ อย. ขัดข้อง

ปุ่ม "เข้าสู่ระบบร้านยาคุณภาพ" บน header ไปที่ต้นแบบระบบประเมินโดยตรง ไม่ผ่าน `/login` ระบบประเมินเป็นคนละเว็บและไม่ได้ใช้การเข้าสู่ระบบร่วมกัน จึงต้องเข้าสู่ระบบที่นั่นอีกครั้ง

## โครงสร้างโค้ด

ใช้ Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 และไอคอนจาก lucide-react

```text
src/app/          หน้าเว็บแต่ละ route, layout.tsx และ globals.css
src/components/   ส่วนประกอบของหน้า
src/data/         เนื้อหาและข้อมูลจำลอง
public/images/    รูปภาพ
public/data/      รายชื่อร้านยาคุณภาพ (JSON)
```

### อยากแก้เนื้อหา ดูที่ไหน

| เนื้อหา | ไฟล์ |
|---|---|
| ข้อมูลติดต่อ บริการ ข่าว และประชุมวิชาการ | `src/data/mockData.ts` |
| แบนเนอร์หน้าแรก | `src/components/HeroBanner.tsx` |
| ประวัติ วิสัยทัศน์ และพันธกิจในหน้าแรก | `src/components/SidebarTabsSection.tsx` |
| คณะกรรมการบริหารในหน้าแรก | `src/components/CommitteePanel.tsx` |
| คณะกรรมการและข้อมูลในหน้า `/about` | `src/data/mockData.ts` |
| เอกสารดาวน์โหลด | `src/data/downloads.ts` |
| กฎหมายและประกาศ | `src/data/laws.ts` |
| การประชุมของสำนักงาน | `src/data/meetings.ts` |
| หลักสูตรฝึกอบรม (เลือกจากประชุมวิชาการและการประชุมด้านบน) | `src/data/training.ts` |
| รายชื่อร้านยาคุณภาพในหน้าแรก (คัดลอกเมื่อ 6 ธ.ค. 2569) | `public/data/quality-pharmacies.json` |
| เมนูบน header | `src/components/Navbar.tsx` |
| ลิงก์ไประบบประเมิน | `ASSESSMENT_SYSTEM_URL` ใน `src/data/demoAccounts.ts` |
| สีและฟอนต์ | `src/app/globals.css` และ `src/app/layout.tsx` |

## สิ่งที่ต้องทำเมื่อต่อระบบจริง

- [ ] เปลี่ยน `lookupLicense` ใน `src/data/licenses.ts` ให้ค้นใบอนุญาตผ่าน API จริง และลบ `DEMO_LICENSES`
- [ ] ลบ `src/data/demoAccounts.ts` และ `src/data/demoSession.ts` แล้วใช้ระบบเข้าสู่ระบบที่ตรวจรหัสผ่านฝั่งเซิร์ฟเวอร์ โดยย้าย `ASSESSMENT_SYSTEM_URL` ออกมาก่อน
- [ ] ขอรายการกลุ่มร้านยา เครือ และประเภทร้านจริง มาแทนตัวอย่างใน `src/data/shopOptions.ts`
- [ ] ต่อฟอร์มสมัคร ลืมรหัสผ่าน ติดต่อ และแจ้งชำระเงินกับ backend
- [ ] ให้ผู้รับผิดชอบตรวจข้อความยินยอม PDPA ในหน้าสมัคร ซึ่งยังเป็นร่าง
- [ ] เปลี่ยนรายชื่อร้านยาคุณภาพจากไฟล์ที่คัดลอกไว้ เป็นข้อมูลล่าสุดจากระบบ
- [ ] ตัดสินใจว่าลิงก์สมัครใหม่ ต่ออายุ และติดตามสถานะ จะยังไป acc-pharm.com หรือเปลี่ยนไประบบใหม่

## การส่งงาน

1. แตก branch จาก `main` ล่าสุด
2. รัน `npm run lint`, `npx tsc --noEmit` และ `npm run build` ให้ผ่าน
3. เปิด pull request เข้า `main` แล้วดูผลบนเว็บตัวอย่างที่ Vercel สร้างให้

เมื่อ merge แล้ว Vercel จะอัปเดตเว็บตัวอย่างหลักให้อัตโนมัติ

ก่อนแก้โค้ด Next.js ให้อ่าน [AGENTS.md](AGENTS.md) เพราะเวอร์ชันนี้มีบางอย่างต่างจากรุ่นก่อน

## เอกสารอื่น

- [DESIGN.md](DESIGN.md): สี ฟอนต์ ขนาด และรูปแบบของแต่ละส่วน
- [CONTENT-PARITY.md](CONTENT-PARITY.md): ตารางเทียบเนื้อหากับเว็บเก่า (ตรวจเมื่อ 4 ธ.ค. 2569)
- [PLAN.md](PLAN.md) และ [PRESENTATION.md](PRESENTATION.md): แผนงานและคู่มือนำเสนอรอบ 7 ธ.ค. 2569 บางส่วนไม่ตรงกับเว็บปัจจุบันแล้ว
