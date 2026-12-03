import Image from "next/image";
import Link from "next/link";
import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

export function Footer() {
  return (
    <footer id="contact" className="border-t-4 border-[#737300] bg-[#3e4414] text-[#f0efe1]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-1 shadow-sm">
                <Image
                  src="/images/council-seal.png"
                  alt="ตราสภาเภสัชกรรม"
                  width={44}
                  height={44}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="text-base font-semibold text-white">
                  {CONTACT_INFO.officeName}
                </div>
                <div className="text-xs text-[#dce2c1]">{CONTACT_INFO.officeNameEn}</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#dce2c1]/90">
              หน่วยงานรับรองมาตรฐานร้านยาคุณภาพภายใต้สภาเภสัชกรรม มุ่งมั่นพัฒนาร้านยาชุมชนให้ได้มาตรฐาน
              GPP และบริการเภสัชกรรมที่มีคุณภาพเพื่อความปลอดภัยของประชาชน
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              ติดต่อสำนักงานรับรองร้านยาคุณภาพ
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#f0efe1]/95">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c5c178]" />
                <span>
                  {CONTACT_INFO.addressLine1}
                  <br />
                  {CONTACT_INFO.addressLine2}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#c5c178]" />
                <a href="tel:025919992" className="hover:text-white">
                  โทร. {CONTACT_INFO.phone} • แฟกซ์ {CONTACT_INFO.fax}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#c5c178]" />
                <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-white">
                  {CONTACT_INFO.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#c5c178]" />
                <span>{CONTACT_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              ลิงก์ด่วน
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#dce2c1]">
              <li>
                <Link href="/about" className="hover:text-white">
                  เกี่ยวกับสำนักงานฯ และรายชื่อร้านยาคุณภาพ
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  สมัคร / ต่ออายุ / ติดตามสถานะ / ร้องเรียน
                </Link>
              </li>
              <li>
                <Link href="/announcements" className="hover:text-white">
                  ประกาศ กฎหมาย และคู่มือดาวน์โหลด
                </Link>
              </li>
              <li>
                <Link href="/conferences" className="hover:text-white">
                  การประชุมวิชาการและอบรม
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white">
                  ข่าวประชาสัมพันธ์และบทความ
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  ติดต่อสำนักงานฯ
                </Link>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.website}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-white"
                >
                  <Globe className="h-3.5 w-3.5" />
                  papc.pharmacycouncil.org
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#a7a365]/30 pt-6 text-xs text-[#dce2c1]/85 sm:flex-row">
          <div>© 2569 {CONTACT_INFO.officeName}. All rights reserved.</div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={CONTACT_INFO.privacyUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              นโยบายข้อมูลส่วนบุคคล
            </a>
            <a
              href={CONTACT_INFO.cookiesUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              นโยบายคุกกี้
            </a>
            <a
              href={CONTACT_INFO.dataSubjectRequestUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              แบบคำร้องขอใช้สิทธิเจ้าของข้อมูล
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
