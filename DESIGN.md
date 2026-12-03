# Design System — สำนักงานรับรองร้านยาคุณภาพ (PAPC)

> อ้างอิงทิศทางภาพลักษณ์จาก `https://pharmacy-web-olive.vercel.app/home` และข้อมูลทางการจาก `https://papc.pharmacycouncil.org/`

---

## 1. ชุดสีหลัก (Color Palette)

| บทบาท | โค้ดสี | การใช้งาน |
|---|---|---|
| **Primary Olive (สีเขียวหลักของโปรเจกต์)** | `#737300` | แถบ Navbar ด้านบน, ปุ่มหลัก (Primary CTA), แท็บ/เมนูที่เลือก, ไอคอนเน้น, จุด Pagination Banner |
| **Primary Hover / Dark** | `#5a5a00` | สถานะ Hover ของปุ่มหลัก |
| **Deep Olive Text** | `#454500` / `#3e4414` | หัวข้อบน Banner, ข้อความบน Badge อ่อน, พื้นหลัง Footer (`#3e4414`) |
| **Accent / Divider Olive** | `#a7a365` / `#8a9040` | เส้นคั่นหัวข้อแต่ละ Section (`border-b border-[#a7a365]`), ไอคอนรอง |
| **Border / Soft Tint** | `#cdcaa5` / `#dce2c1` | เส้นขอบการ์ด, เส้นแบ่งตาราง, เส้นขอบปุ่มรอง |
| **Soft Background** | `#f0f4e0` / `#f4f7ee` / `#fbfdf0` | พื้นหลังเมนู Active, พื้นหลัง Section สลับสี, พื้นหลังการ์ดอ่อน |
| **Neutral Text** | `#1f2937` / `#4b5563` / `#6b7280` | หัวข้อหลัก / เนื้อหา / คำอธิบายรอง |
| **Surface** | `#ffffff` / `#f9fafb` | พื้นหลังหน้าเว็บและการ์ด |

กำหนดค่า CSS token ไว้ใน `src/app/globals.css` (`--color-olive-600: #737300` เป็นสีหลัก)

---

## 2. ฟอนต์ (Typography)

- **ฟอนต์หลักภาษาไทย & หัวข้อ:** `Kanit` (`--font-kanit`, weights `300–800`)
- **ฟอนต์เสริมภาษาอังกฤษ / ตัวเลข:** `Geist` (`--font-geist-sans`) และ `Geist Mono` (`--font-geist-mono` สำหรับเลข ขย.5 / เลขใบรับรอง / เลขที่ประกาศ)

---

## 3. โครงสร้างหน้าและองค์ประกอบหลัก

- **Navbar 2 ชั้น:**
  - แถบบนพื้นหลัง `#737300`: โลโก้และชื่อ **สำนักงานรับรองร้านยาคุณภาพ** (`public/images/papc-logo.png`) + ปุ่มขอบขาว `เข้าสู่ระบบ`
  - แถบล่างพื้นหลังขาว: เมนูนำทาง 7 หน้า (`/`, `/about`, `/services`, `/announcements`, `/conferences`, `/news`, `/contact`) ไฮไลต์หน้าปัจจุบันด้วยพื้น `#f0f4e0` ตัวอักษร `#737300`
- **Hero Banner:**
  - สไลด์ 3 หน้าแบบ **Fixed Height** (`h-[420px] sm:h-[430px] lg:h-[460px]`) ไม่กระโดดเมื่อสลับสไลด์
  - Overlay โทนเขียวมะกอกอ่อน + หัวข้อ `#3e4414` + จุดบอกตำแหน่ง `#737300` + การ์ดตราคู่ `public/images/council-papc-logo.png`
- **Section Header:** เส้นคั่นล่างสี `#a7a365` พร้อมป้ายหมวดหมู่สี `#737300`
- **Footer:** พื้นหลัง `#3e4414` ขอบบน `4px solid #737300` พร้อมตราสภาเภสัชกรรม (`public/images/council-seal.png`) และลิงก์ PDPA ครบถ้วน
