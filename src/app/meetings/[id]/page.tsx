import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, ChevronLeft, MapPin, Tag, Users } from "lucide-react";
import { MEETINGS } from "@/data/meetings";
import styles from "./page.module.css";

export function generateStaticParams() {
  return MEETINGS.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const m = MEETINGS.find((x) => x.id === id);
  return { title: m ? `${m.title} | สำนักงานรับรองร้านยาคุณภาพ` : "ไม่พบการประชุม" };
}

export default async function MeetingDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const m = MEETINGS.find((x) => x.id === id);
  if (!m) notFound();

  return (
    <article className={styles.page}>
      <div className={styles.container}>
        <Link href="/" className={styles.back}>
          <ChevronLeft size={18} aria-hidden="true" />
          กลับหน้าหลัก
        </Link>

        <p className={styles.eyebrow}>การประชุมสำนักงานรับรองร้านยาคุณภาพ</p>
        <h1 className={styles.title}>{m.title}</h1>

        <div className={styles.layout}>
          <div className={styles.imageWrap}>
            <Image src={m.image} alt={m.title} fill sizes="(max-width: 768px) 100vw, 560px" className={styles.image} priority />
          </div>

          <dl className={styles.info}>
            <div className={styles.row}>
              <dt>
                <MapPin size={18} aria-hidden="true" /> สถานที่
              </dt>
              <dd>{m.place}</dd>
            </div>
            <div className={styles.row}>
              <dt>
                <CalendarDays size={18} aria-hidden="true" /> วันที่จัดประชุม
              </dt>
              <dd>{m.dates}</dd>
            </div>
            <div className={styles.row}>
              <dt>
                <Users size={18} aria-hidden="true" /> ผู้เข้าร่วม
              </dt>
              <dd className={styles.badges}>
                {m.audiences.map((a) => (
                  <span key={a.label} className={`${styles.badge} ${a.active ? styles.badgeActive : ""}`}>
                    {a.label}
                  </span>
                ))}
              </dd>
            </div>
            <div className={styles.row}>
              <dt>
                <Users size={18} aria-hidden="true" /> จำนวน
              </dt>
              <dd>{m.capacity}</dd>
            </div>
            <div className={styles.row}>
              <dt>
                <Tag size={18} aria-hidden="true" /> หมวดหมู่
              </dt>
              <dd>{m.category}</dd>
            </div>
          </dl>
        </div>

        <section className={styles.body} aria-labelledby="meeting-desc">
          <h2 id="meeting-desc" className={styles.bodyTitle}>
            รายละเอียด
          </h2>
          {m.description.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
      </div>
    </article>
  );
}
