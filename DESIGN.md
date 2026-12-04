# Design System — สำนักงานรับรองร้านยาคุณภาพ (PAPC)

> อ้างอิงทิศทางภาพลักษณ์และสัดส่วนจาก `https://pharmacy-web-olive.vercel.app/home`, ส่วน Sidebar Tabs 4 แท็บจาก `https://the-office-of-community-pharmacy-ac.vercel.app/`, โครงสร้าง Navbar/Footer จากสภาเภสัชกรรม (`pharmacycouncil.org`) และข้อมูลทางการจาก `https://papc.pharmacycouncil.org/`

---

## 1. ชุดสีหลัก (Color Palette)

| บทบาท | โค้ดสี | การใช้งาน |
|---|---|---|
| **Primary Olive (สีเขียวหลักของโปรเจกต์)** | `#737300` / `#7a7a1f` | แถบ Navbar ด้านบน (`#737300`), แถบขีดล่างเมนูที่เลือก, ปุ่มหลัก (Primary CTA), ไอคอนโซเชียลวงกลมและแถบ Copyright ล่างสุดของ Footer (`#7a7a1f`) |
| **Primary Hover / Dark** | `#5a5a00` | สถานะ Hover ของปุ่มหลักและไอคอนโซเชียล |
| **Deep Olive Text** | `#454500` / `#4b5320` / `#3e4414` | ข้อความบน Badge อ่อน, ป้าย CPE, หัวข้อรองในกล่องข้อมูล |
| **Card Title & Accent Olive** | `#797a2e` / `#8a9040` / `#a7a365` | หัวข้อการ์ดบริการ (`#797a2e`), ป้ายหมวดหมู่ข่าว (`#8a9040`), เส้นคั่นแถวประชุมวิชาการ (`#a7a365`) |
| **Sidebar Active Gradient** | `linear-gradient(90deg, #72721b 0%, #c5c58c 100%)` | ปุ่มแท็บที่เลือกใน SidebarTabsSection |
| **Service Icon Gradient** | `linear-gradient(219deg, #f2f1e4, #cdcaa5)` | วงกลมไอคอนขนาด `83×83px` มุมขวาบนของการ์ดบริการ |
| **Border / Soft Tint** | `#c9cc9c` / `#cdcaa5` / `#dce2c1` | ขอบบน Footer (`#c9cc9c`), เส้นขอบปุ่มรอง, กรอบตาราง |
| **Section Surfaces** | `#ffffff` / `#f9f9f6` / `#f7f7f0` / `#f5f5f5` | พื้นหลังหน้าเว็บ (`#fff`), พื้นหลังโซนบริการ (`#f9f9f6`), พื้นหลังโซนข่าวพร้อมคลื่น SVG (`#f7f7f0`), พื้นหลัง Footer (`#f5f5f5`) |
| **Neutral Text** | `#111827` / `#1f2937` / `#1e293b` / `#4b5563` / `#6b7280` | หัวข้อหลัก / เนื้อหา / คำอธิบายรอง |

กำหนดค่า CSS token ไว้ใน `src/app/globals.css` (`--color-olive-600: #737300` เป็นสีหลัก)

---

## 2. ฟอนต์และสเกลตัวอักษร (Typography & Size Tokens)

- **ฟอนต์หลักภาษาไทย & หัวข้อ:** `Kanit` (`--font-kanit`, weights `300–800`)
- **ฟอนต์เสริมภาษาอังกฤษ / ตัวเลข:** `Geist` (`--font-geist-sans`) และ `Geist Mono` (`--font-geist-mono` สำหรับเลข ขย.5 / เลขใบรับรอง / เลขที่ประกาศ)
- **Container มาตรฐานทุก Section (แทน `max-w-7xl`):**
  `mx-auto w-full px-3 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5`
- **Section Heading (`h2`):** `text-xl font-bold leading-normal text-[#1f2937] sm:text-[2.1rem]` (โซนข่าวใช้ `sm:text-[2.2rem] text-[#111827]`) ไม่มี eyebrow / subtitle / เส้นขีดใต้หัวข้อ พร้อมลิงก์ `"ดูทั้งหมด →"` ชิดขวา (ยกเว้นโซนบริการหลัก 4 การ์ดที่ไม่มีปุ่ม `"ดูทั้งหมด"`)

---

## 3. โครงสร้างหน้าและองค์ประกอบหลัก

- **Navbar 2 ชั้น (แถบบนโครงสร้างเดิม + แถบเมนูขาวอ้างอิง `pharmacy-web-olive`):**
  - แถบบนพื้นหลัง `#737300` แบบ full-bleed (`px-4 sm:px-[30px] min-[1441px]:px-16`): ตราสภาเภสัชกรรมจากต้นฉบับ (`public/images/logo/pharmacy-council-seal.png`, `55×55px`, `padding: 4px`, `object-fit: contain`) ในกรอบวงกลมสีขาวเพื่อให้เห็นชัดบนพื้นมะกอก (และใช้เป็น favicon/app icon ที่ `src/app/icon.png` และ `src/app/favicon.ico`) + ชื่อ **สำนักงานรับรองร้านยาคุณภาพ** (`16px / 18.4px / 24px`) และชื่อภาษาอังกฤษ (`10.9px / 11.5px / 14px`) + ปุ่มเมนูมือถือบน `<=640px`
  - แถบล่างพื้นหลังขาว (`sticky top-0` บน `>=640px`, ขอบล่าง `#f3f4f6`, สูง `60.4px` ที่ `1440px` และ `62px` ที่ `1920px`, `px-[30px] min-[1441px]:px-16`): ใช้กฎ CSS เดียวกับต้นฉบับ `pharmacy-web-olive` ทุก breakpoint (`641–1440px`: `justify-between gap-0`, item `11.2px 3.2px`; `>=1441px`: `justify-start gap-2` (`8px`), item `12px`), ไอเท็ม `14px/500` สี `#4b5563` ครบ **6 รายการตามลำดับ** ได้แก่ `หน้าหลัก` (`/`), `การบริการ` (`/services`), `ข่าวสาร` (`/news`), `ดาวน์โหลด` (`/announcements`), `ติดต่อ` (`/contact`), และ `สมัคร` (`https://www.acc-pharm.com/` เปิดแท็บใหม่ `target="_blank" rel="noopener noreferrer"` พร้อมไอคอนและข้อความ `sr-only` สำหรับ a11y) ไฮไลต์หน้าปัจจุบันด้วยสี `#737300` และแถบขีดล่าง `h-1 rounded-t bg-[#737300]`
  - **Decision 2026-12-04 (thinker):** nav follows reference breakpoint rules — `641–1440px` `space-between`, `≥1441px` left-aligned `gap 8px`; supersedes the brief's `'left-aligned'` wording.
  - เมนูมือถือ (`<=640px`): overlay เต็มจอสี `#737300` (`fixed inset-0 z-[1300]`) พร้อม focus trap (`Tab` / `Shift+Tab` วนภายใน dialog), ตั้ง `inert` บนพื้นหลังขณะเปิด, ปุ่มปิด, รองรับปุ่ม `Escape` พร้อมคืนโฟกัส, `aria-expanded` / `aria-current` และปิดอัตโนมัติเมื่อแตะลิงก์
- **Hero Banner (ภาพสไลด์ 3 หน้าจากเว็บไซต์เดิม):**
  - สไลด์ภาพ 3 ใบใน `public/images/banner/` ภายในกรอบอัตราส่วนคงที่ (`aspect-[2/1] max-h-[560px]`) เพื่อไม่ให้สูง-เตี้ยกระโดดในทุกหน้าจอ (`375 / 768 / 1440px`) ไม่มีข้อความซ้อนทับภาพ
  - รองรับ Autoplay (หยุดเมื่อ hover/focus และเคารพ `prefers-reduced-motion`), ปุ่มก่อนหน้า/ถัดไป, จุด Pagination และปุ่มลูกศรคีย์บอร์ด (`ArrowLeft` / `ArrowRight`)
  - สไลด์ 1 ลิงก์ไป `/announcements` และสไลด์ 3 ลิงก์ไป `https://www.acc-pharm.com/`
- **SidebarTabsSection (4 แท็บข้อมูลสำนักงานฯ ถัดจาก HeroBanner):**
  - ถอดแบบ 1:1 จาก `the-office-of-community-pharmacy-ac.vercel.app` ด้วย CSS Module (`src/components/SidebarTabsSection.module.css`)
  - 4 แท็บแบบ WAI-ARIA (`role="tablist"` / `role="tab"` / `role="tabpanel"` + คีย์บอร์ดลูกศร): `ประวัติความเป็นมา` (Timeline พ.ศ. 2545–ปัจจุบัน), `วิสัยทัศน์และพันธกิจ` (การ์ด 3 ใบพร้อมภาพและ fade overlay), `คณะกรรมการบริหาร` (ประธาน 1 + กรรมการ 12 บนพื้นหลัง `bgcom.png`), และ `ติดต่อและสถานที่ตั้ง` (ภาพซ้าย + การ์ดติดต่อ gradient มะกอกขวา)
- **บริการหลัก 4 การ์ด (`ServiceCardsSection`):**
  - Desktop (`>=640px`): 4 การ์ดขนาดเดียวกับ E-Service อ้างอิง `min-h-[240px] p-8 rounded-[20px]`, ไม่มีขอบ, เงาอ่อน `0 10px 30px rgba(0,0,0,0.03)`, hover ยกขึ้น `-8px`, วงกลมไอคอน `83×83px` มุมขวาบน, หัวข้อ `24px` สี `#797a2e`, คำอธิบาย `13px` สูงสุด 3 บรรทัด, คลิกทั้งการ์ดเพื่อเปิด Modal รายละเอียดและทดลองค้นหาสถานะคำขอ — **ไม่มีปุ่ม "ดูทั้งหมด"**
  - Mobile (`<=640px`): แถบเลื่อนแนวนอน `scroll-snap-type: x mandatory` (`role="region" tabIndex={0}`), การ์ดขนาด `110px` พื้น `#f4f5f2` ขอบโค้ง `15px` `gap: 10px` ไอคอนวงกลม `56×56px` หัวข้อ `13px` ตรงกับ `PopularServices` อ้างอิง
- **ประกาศและเอกสารดาวน์โหลด (`AnnouncementsSection`):**
  - หัวข้อ + ลิงก์ `ดูทั้งหมด →` (บนหน้าแรก), ช่องค้นหาสูง `48px` (`h-12`) + ตัวกรองหมวดหมู่ + กล่องรายการ `rounded-[20px]` เงาอ่อน
- **การประชุมวิชาการ (`ConferencesSection`):**
  - Desktop (`>=640px`): รูปแบบแถวแนวนอนมีคอลัมน์วันที่ซ้าย (`text-5xl` / `text-2xl`), รายละเอียดตรงกลาง (`15.2px`) พร้อมป้ายหน่วยกิต CPE และภาพประกอบขวา (`220×150px` / `280×180px` มุมโค้ง `16px`) คั่นแต่ละแถวด้วยเส้นล่างสี `#a7a365`
  - Mobile (`<=640px`): แถบเลื่อนแนวนอน `scroll-snap-type: x mandatory` (`role="region" tabIndex={0}`), การ์ดกว้าง `88%` (`~308.9px` ที่ `375px`) `gap: 12px` พื้น `#f9fafb` ขอบโค้ง `20px` แบ่งกริด `118px 1fr` พร้อมกล่องวันที่และป้าย CPE ซ้อนบนภาพด้านซ้ายตรงกับ `HomeMeetings` อ้างอิง
- **ข่าวสารและกิจกรรมล่าสุด (`NewsSection`):**
  - Desktop (`>=640px`): พื้นหลัง `#f7f7f0` (`pt-16 pb-24`) พร้อมคลื่น SVG โทนมะกอกอ่อนด้านล่าง, 6 การ์ด (3 คอลัมน์บน Desktop) โค้ง `20px` ไม่มีขอบ, ภาพปกสูง `220px` + ป้ายหมวดหมู่สี `#8a9040` มุมขวาบน, เนื้อหา `px-6 pt-6 pb-8` หัวข้อ `1.15rem` clamp 2 บรรทัด, คำอธิบาย `0.95rem` clamp 2 บรรทัด
  - Mobile (`<=640px`): พื้นหลังขาว `pt-2 pb-5`, แถบเลื่อนแนวนอน `scroll-snap-type: x mandatory` (`role="region" tabIndex={0}`), การ์ดกว้าง `46%` (`~154.1px` ที่ `375px`) `gap: 12px` ขอบโค้ง `16px` ภาพปกสูง `108px` ป้ายหมวดหมู่มุมซ้ายล่าง ตรงกับ `HomeNewsSection` อ้างอิง
- **Footer (พอร์ต 1:1 จาก `the-office-of-community-pharmacy-ac.vercel.app` ด้วย `Footer.module.css`):**
  - พื้นหลัง `#f5f5f5`, ฟอนต์ `IBM Plex Sans Thai` (โหลดผ่าน `next/font/google` และ scope เฉพาะ Footer), ตัวอักษร `#333` ขนาด `14px`, คอนเทนเนอร์ `flex justify-between gap-[60px] px-[80px] py-[40px]` (บน `<=768px` เปลี่ยนเป็น `flex-direction: column; gap: 30px; padding: 30px 20px`)
  - ฝั่งซ้าย (`flex: 1.2`): หัวข้อ `ติดต่อสภาเภสัชกรรม` (`18px`), ที่อยู่และเบอร์ติดต่อสภาเภสัชกรรม, หัวข้อย่อย `ช่องทางการติดต่อสภาเภสัชกรรม` และไอคอนวงกลม `36×36px` สี `#7a7a1f` ครบ 8 ช่องทางที่เชื่อมลิงก์จริง (`CONTACT_INFO.councilChannels`) พร้อม `aria-label`
  - ฝั่งขวา (`flex: 1`): `หมายเลขทางโทรศัพท์` (2 คอลัมน์ กด 1–4 และ กด 5–7, 0) และ `บริการอื่น ๆ` (`คำถามที่พบบ่อย`, `งานการศึกษา` → `pharmacycouncil.org`; `มุมดาวน์โหลด` → `/announcements`)
  - แถบล่างสุด: พื้น `#7a7a1f` ตัวอักษรขาว `13px` จัดกลาง แสดงลิงก์ พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (`CONTACT_INFO.privacyUrl`) และ `© 2012-2026`
  - เส้นทางที่ไม่ได้อยู่ใน Footer คงเข้าถึงได้จาก UI: `/conferences` (ลิงก์ `ดูทั้งหมด →` บนหน้าแรก), `/about` และ `/payment` (ลิงก์ตรงในหน้า `/contact`)
