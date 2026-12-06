import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, MapPin, Tag, Users } from "lucide-react";
import styles from "./OfficeMeetingsSection.module.css";

// Layout ported 1:1 from https://pharmacy-web-olive.vercel.app/home (HomeMeetings); mockup data.
interface Meeting {
  day: string;
  month: string;
  title: string;
  place: string;
  dates: string;
  audiences: { label: string; active?: boolean }[];
  capacity: string;
  category: string;
  image: string;
}

const PLACE = "ห้อง Sapphire 204-206 ศูนย์การประชุม อิมแพ็ค ฟอรั่ม เมืองทองธานี จังหวัดนนทบุรี";

const MEETINGS: Meeting[] = [
  {
    day: "2",
    month: "พ.ค.",
    title: "สภาเภสัชกรรมเปิดอบรมหลักสูตรรอบรมระยะสั้นการบริบาลทางเภสัชกรรม(สาขาปฐมภูมิ) รุ่นที่ 5",
    place: PLACE,
    dates: "02 พ.ค. 2569 - 13 ก.ย. 2569",
    audiences: [{ label: "บุคคลทั่วไป" }, { label: "เภสัชกร", active: true }],
    capacity: "100 คน",
    category: "ราชวิทยาลัย",
    image: "/images/meetings/meeting-1.jpg",
  },
  {
    day: "1",
    month: "มี.ค.",
    title: "Pharmacy Research and Innovation Summit 2025: (PRIS2025) Synergizing for the better future",
    place: PLACE,
    dates: "02 มี.ค. 2569 - 13 มี.ค. 2569",
    audiences: [{ label: "เภสัชกร", active: true }],
    capacity: "100 คน",
    category: "ราชวิทยาลัย",
    image: "/images/meetings/meeting-2.jpg",
  },
  {
    day: "13",
    month: "ก.พ.",
    title: "การฝึกอบรม ประกาศนียบัตรวิชาชีพเภสัชกรรม (สาขาบริหารจัดการผลิตภัณฑ์สมุนไพร) รุ่นที่ 3",
    place: PLACE,
    dates: "02 พ.ค. 2569 - 13 ก.ย. 2569",
    audiences: [{ label: "บุคคลทั่วไป" }],
    capacity: "100 คน",
    category: "ราชวิทยาลัย",
    image: "/images/meetings/meeting-3.jpg",
  },
];

export function OfficeMeetingsSection() {
  return (
    <section className={styles.section} aria-labelledby="office-meetings-heading">
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 id="office-meetings-heading" className={styles.title}>
            การประชุมสำนักงานรับรองร้านยาคุณภาพ
          </h2>
          <Link href="/conferences" className={styles.viewAll}>
            ดูทั้งหมด <ChevronRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className={styles.meetingList}>
          {MEETINGS.map((m) => (
            <article key={m.title} className={styles.meetingCard}>
              <div className={styles.dateBox}>
                <span className={styles.dateDay}>{m.day}</span>
                <span className={styles.dateMonth}>{m.month}</span>
              </div>
              <div className={styles.meetingContent}>
                <h3 className={styles.meetingTitle}>{m.title}</h3>
                <div className={styles.meetingDetails}>
                  <div className={styles.detailRow}>
                    <span className={styles.detailIcon}>
                      <MapPin size={16} aria-hidden="true" />
                    </span>
                    <span>{m.place}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailIcon}>
                      <CalendarDays size={16} aria-hidden="true" />
                    </span>
                    <span>วันที่จัดประชุม : {m.dates}</span>
                  </div>
                  <div className={styles.detailRowFlex}>
                    <div className={styles.audiencesWrapper}>
                      <span className={styles.detailIcon}>
                        <Users size={16} aria-hidden="true" />
                      </span>
                      <span>ผู้เข้าร่วม :</span>
                      <div className={styles.badges}>
                        {m.audiences.map((a) => (
                          <span key={a.label} className={`${styles.badge} ${a.active ? styles.badgeActive : ""}`}>
                            {a.label}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span>จำนวน : {m.capacity}</span>
                  </div>
                  <div className={styles.detailRow}>
                    <span className={styles.detailIcon}>
                      <Tag size={16} aria-hidden="true" />
                    </span>
                    <span>หมวดหมู่ : {m.category}</span>
                  </div>
                </div>
              </div>
              <div className={styles.meetingImageWrapper}>
                <Image src={m.image} alt="" fill sizes="280px" className={styles.meetingImage} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
