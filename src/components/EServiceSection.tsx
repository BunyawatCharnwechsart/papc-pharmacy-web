import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";
import styles from "./EServiceSection.module.css";

// Ported 1:1 from https://pharmacy-web-olive.vercel.app/home (E-Service).
// Links go to the Pharmacy Council e-service login (mockup — no backend here).
const ESERVICE_URL =
  "https://www.pharmacycouncil.org/index.php?option=com_plecenter_login&view=eservice";

const E_SERVICES = [
  { title: "คำขอสมาชิก", desc: "ขอสมัครสมาชิกสภาเภสัชกรรม", icon: "/images/eservice/member.png" },
  { title: "คำขอรหัสผ่าน", desc: "ขอรหัสผ่านสมาชิกสภาเภสัชกรรม", icon: "/images/eservice/password.png" },
  { title: "ต่อใบอนุญาต", desc: "ต่ออายุใบอนุญาตผู้ประกอบวิชาชีพเภสัชกรรม", icon: "/images/eservice/license.png" },
  { title: "ประกาศนียบัตร", desc: "คำขอประกาศนียบัตรวิชาชีพเภสัชกรรม", icon: "/images/eservice/certificate.png" },
];

export function EServiceSection() {
  return (
    <section className={styles.section} aria-labelledby="eservice-heading">
      <div className={styles.sectionCon}>
        <div className={styles.sectionHeader}>
          <h2 id="eservice-heading" className={styles.title}>
            E-Service
          </h2>
          <Link href="/services" className={styles.viewAll}>
            ดูทั้งหมด <MoveRight width={20} height={20} aria-hidden="true" />
          </Link>
        </div>
        <div className={styles.grid}>
          {E_SERVICES.map((s) => (
            <a
              key={s.title}
              href={ESERVICE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
            >
              <div className={styles.iconCircle}>
                <Image src={s.icon} alt="" width={40} height={40} className={styles.icon} />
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
