import { ClipboardCheck, FilePlus2, MessageSquareWarning, RefreshCw } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";
import styles from "./EServiceSection.module.css";

// Layout ported 1:1 from https://pharmacy-web-olive.vercel.app/home (E-Service).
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
      <div className={styles.sectionCon}>
        <div className={styles.sectionHeader}>
          <h2 id="eservice-heading" className={styles.title}>
            E-Service
          </h2>
        </div>
        <div className={styles.grid}>
          {E_SERVICES.map((s) => (
            <a
              key={s.title}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.iconCircle}>
                <s.Icon className={styles.icon} strokeWidth={1.8} color="#737300" aria-hidden="true" />
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
              <span className="sr-only"> (เปิดในแท็บใหม่)</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
