import Link from "next/link";
import { ArrowRight, ClipboardCheck, FilePlus2, MessageSquareWarning, RefreshCw } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";
import styles from "./EServiceSection.module.css";

// Layout follows the E-Service section of https://web.pharmacycouncil.org/.
// Services of the Office of Pharmacy Accreditation (mockup — links go to the real systems).
const E_SERVICES = [
  {
    title: "สมัครใหม่",
    desc: "ยื่นคำขอรับรองร้านยาคุณภาพผ่านระบบ Acc‑Pharm",
    Icon: FilePlus2,
    href: CONTACT_INFO.accPharmUrl,
  },
  {
    title: "ต่ออายุร้านยาคุณภาพ",
    desc: "ยื่นคำขอต่ออายุการรับรองก่อนใบรับรองหมดอายุ",
    Icon: RefreshCw,
    href: CONTACT_INFO.accPharmUrl,
  },
  {
    title: "ติดตามสถานะการรับรอง",
    desc: "ตรวจสอบความคืบหน้าคำขอ นัดหมายตรวจ และผลการพิจารณา",
    Icon: ClipboardCheck,
    href: CONTACT_INFO.accPharmUrl,
  },
  {
    title: "รับเรื่องร้องเรียนร้านยาคุณภาพ",
    desc: "แจ้งข้อร้องเรียนเกี่ยวกับการให้บริการของร้านยาคุณภาพ",
    Icon: MessageSquareWarning,
    href: "https://papc.pharmacycouncil.org/index.php?option=complaint&subpage=complaint",
  },
];

export function EServiceSection() {
  return (
    <section className={styles.section} aria-labelledby="eservice-heading">
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id="eservice-heading" className={styles.heading}>
            E-Service
          </h2>
          <Link href="/services" className={styles.viewAll}>
            ดูทั้งหมด
            <span className="sr-only"> E-Service</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className={styles.list}>
          {E_SERVICES.map((s) => (
            <li key={s.title}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.card}>
                <span className={styles.iconCircle}>
                  <s.Icon className={styles.icon} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <h3 className={styles.cardTitle}>{s.title}</h3>
                <p className={styles.cardDesc}>{s.desc}</p>
                <span className="sr-only"> (เปิดในแท็บใหม่)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
