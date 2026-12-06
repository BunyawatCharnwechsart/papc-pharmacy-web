/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { QualityPharmacyPanel } from "./QualityPharmacyPanel";
import styles from "./SidebarTabsSection.module.css";

type TabId = "history" | "vision" | "committee" | "pharmacies" | "location";

interface MenuItem {
  id: TabId;
  label: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "history", label: "ประวัติความเป็นมา" },
  { id: "vision", label: "วิสัยทัศน์และพันธกิจ" },
  { id: "committee", label: "คณะกรรมการบริหาร" },
  { id: "pharmacies", label: "รายชื่อร้านยาคุณภาพ" },
  { id: "location", label: "ติดต่อและสถานที่ตั้ง" },
];

const HISTORY_TIMELINE = [
  {
    year: "พ.ศ. 2545",
    title: "จุดเริ่มต้นแห่งการเปลี่ยนแปลง",
    description:
      "สภาเภสัชกรรมเล็งเห็นความสำคัญของการยกระดับมาตรฐานร้านยาในประเทศไทย จึงได้ริเริ่มแนวคิด ร้านยาคุณภาพ เพื่อสร้างเกณฑ์มาตรฐานการบริการทางเภสัชกรรมที่ดี (GPP: Good Pharmacy Practice)",
  },
  {
    year: "พ.ศ. 2546 - 2547",
    title: "การพัฒนาเกณฑ์มาตรฐานและโครงการนำร่อง",
    description:
      "จัดทำเกณฑ์การตรวจประเมินร้านยาคุณภาพครั้งแรก โดยเน้น 5 องค์ประกอบหลัก: สถานที่, อุปกรณ์, บุคลากร, การบริหารจัดการยา และการบริการทางเภสัชกรรม เริ่มโครงการนำร่องรับรองร้านยาคุณภาพชุดแรกในเขตกรุงเทพฯ และปริมณฑล",
  },
  {
    year: "พ.ศ. 2548 - 2555",
    title: "การขยายตัวสู่ระดับประเทศ",
    description:
      "สภาเภสัชกรรมร่วมมือกับเครือข่ายเภสัชกรชุมชนและสำนักงานสาธารณสุขจังหวัด (สสจ.) ทั่วประเทศ เพื่อผลักดันให้ร้านยาเข้าสู่ระบบการรับรองมากขึ้นมีการจัดตั้งคณะทำงานเพื่อดูแลการตรวจประเมินโดยเฉพาะ",
  },
  {
    year: "พ.ศ. 2556",
    title: "การจัดตั้งสำนักงานรับรองร้านยาคุณภาพ (สรอ.)",
    description:
      "เพื่อความยั่งยืนและความเป็นมืออาชีพ สภาเภสัชกรรมจึงได้จัดตั้ง สำนักงานรับรองร้านยาคุณภาพ (สรอ.) ขึ้นเป็นหน่วยงานหลักในการกำกับดูแล ตรวจประเมิน และออกใบรับรองร้านยาคุณภาพอย่างเป็นทางการ",
  },
  {
    year: "พ.ศ. 2557 - 2565",
    title: "ยุคแห่งการเชื่อมโยงระบบสุขภาพ",
    description:
      "ร้านยาคุณภาพเริ่มเข้าไปมีบทบาทในระบบหลักประกันสุขภาพแห่งชาติ (สปสช.) เช่น โครงการรับยาใกล้บ้าน และการดูแลโรคเบื้องต้น สรอ. พัฒนาระบบการตรวจประเมินสู่รูปแบบดิจิทัล เพื่อความรวดเร็วและโปร่งใส",
  },
  {
    year: "พ.ศ. 2566 - ปัจจุบัน",
    title: "ก้าวสู่มาตรฐานสากลและการบริบาลเต็มรูปแบบ",
    description:
      "ปรับปรุงเกณฑ์มาตรฐานให้สอดคล้องกับประกาศกระทรวงสาธารณสุขเรื่องวิธีปฏิบัติทางเภสัชกรรมชุมชน (GPP) มุ่งเน้นการรับรองร้านยาที่ไม่เพียงแต่ขายยา แต่เป็น ศูนย์รวมการดูแลสุขภาพในชุมชน (Community Health Center)",
  },
];

const COMMITTEE_MEMBERS = [
  {
    image: "/images/committee/member1.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "คำอธิบาย",
  },
  {
    image: "/images/committee/member2.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "รองประธาน",
  },
  {
    image: "/images/committee/member3.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member4.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member5.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member6.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member7.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member8.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member9.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member10.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member11.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member12.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member13.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
];

function HistoryPanel() {
  return (
    <>
      <h2 className={styles.mainHeading}>
        “ยกระดับมาตรฐานร้านยา เพื่อสุขภาวะที่ดีของประชาชน”
      </h2>
      <p className={styles.subText}>
        สำนักงานรับรองร้านยาคุณภาพ ก่อตั้งขึ้นโดย สภาเภสัชกรรม
        เพื่อขับเคลื่อนโครงการส่งเสริมมาตรฐานร้านยาให้เป็นที่พึ่งด้านสุขภาพของชุมชนอย่างแท้จริง
        โดยเริ่มจากการเล็งเห็นความสำคัญของบทบาทเภสัชกรชุมชนในการคัดกรองโรคและจ่ายยาอย่างสมเหตุผล
        โครงการ &quot;ร้านยาคุณภาพ&quot;
        ถูกริเริ่มเพื่อสร้างระบบการตรวจประเมินและรับรองวิทยฐานะให้แก่ร้านยาที่ผ่านเกณฑ์มาตรฐานระดับสูง
        ทั้งในด้าน สถานที่ อุปกรณ์ การบริหารจัดการ และการให้บริการทางเภสัชกรรม
        เพื่อให้ประชาชนมั่นใจได้ว่าจะได้รับบริการที่ปลอดภัยและมีมาตรฐานเดียวกันทั่วประเทศ
      </p>
      <div className={styles.timeline}>
        {HISTORY_TIMELINE.map((item) => (
          <div key={item.year} className={styles.timelineItem}>
            <div className={styles.yearBox}>
              <span className={styles.yearText}>{item.year}</span>
              <span className={styles.titleText}>{item.title}</span>
            </div>
            <p className={styles.timelineDesc}>{item.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}

function VisionMissionPanel() {
  return (
    <div className={styles.vmWrapper}>
      <div className={styles.vmCard}>
        <div className={styles.vmContentSide}>
          <div className={styles.vmIconBox}>
            <img
              src="/images/visionmission/Iconvisionmission1.png"
              alt="ไอคอนวิสัยทัศน์"
            />
          </div>
          <h3 className={styles.vmCardTitle}>วิสัยทัศน์</h3>
          <p className={styles.vmCardDesc}>
            เป็นองค์กรหลักในการรับรองมาตรฐานร้านยา
            เพื่อส่งเสริมให้ประชาชนเข้าถึงบริการเภสัชกรรมที่มีคุณภาพ ปลอดภัย
            และยั่งยืน
          </p>
        </div>
        <div className={styles.vmImageSide}>
          <img
            src="/images/visionmission/visionmission1.png"
            alt="ภาพประกอบวิสัยทัศน์สำนักงานรับรองร้านยาคุณภาพ"
            className={styles.vmCardImage}
          />
          <div className={styles.vmImageFade} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.vmCard}>
        <div className={styles.vmContentSide}>
          <div className={styles.vmIconBox}>
            <img
              src="/images/visionmission/Iconvisionmission2.png"
              alt="ไอคอนพันธกิจ"
            />
          </div>
          <h3 className={styles.vmCardTitle}>พันธกิจ</h3>
          <p className={styles.vmCardDesc}>
            ตรวจประเมิน รับรอง และพัฒนาศักยภาพเภสัชกรชุมชน
          </p>
        </div>
        <div className={styles.vmImageSide}>
          <img
            src="/images/visionmission/visionmission2.png"
            alt="ภาพประกอบพันธกิจสำนักงานรับรองร้านยาคุณภาพ"
            className={styles.vmCardImage}
          />
          <div className={styles.vmImageFade} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.vmCard}>
        <div className={styles.vmContentSide}>
          <div className={styles.vmIconBox}>
            <img
              src="/images/visionmission/Iconvisionmission3.png"
              alt="ไอคอนเป้าหมาย"
            />
          </div>
          <h3 className={styles.vmCardTitle}>เป้าหมาย</h3>
          <div className={styles.vmGoalList}>
            <p>1. ร้านยาทั่วไทยได้มาตรฐานเดียวกัน</p>
            <p>2. ประชาชนใช้ยาอย่างปลอดภัยและสมเหตุผล</p>
            <p>3. ลดความแออัดในโรงพยาบาลด้วยเครือข่ายร้านยา</p>
          </div>
        </div>
        <div className={styles.vmImageSide}>
          <img
            src="/images/visionmission/visionmission3.png"
            alt="ภาพประกอบเป้าหมายสำนักงานรับรองร้านยาคุณภาพ"
            className={styles.vmCardImage}
          />
          <div className={styles.vmImageFade} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function CommitteePanel() {
  const chairman = COMMITTEE_MEMBERS[0];
  const members = COMMITTEE_MEMBERS.slice(1);

  return (
    <div className={styles.commSection}>
      <div className={styles.commHeader}>
        <h2>
          &quot;พัฒนาศักยภาพเภสัชกรไทยอย่างยั่งยืน
          <br />
          เพื่อความปลอดภัยด้านยาและสุขภาพของประชาชน&quot;
        </h2>
        <p>
          คณะกรรมการการศึกษาเภสัชศาสตร์บริหารงานโดยทีมสหวิชาชีพ
          เพื่อบูรณาการความรู้และประสบการณ์ในทุกด้าน
        </p>
      </div>

      <div className={styles.commChairmanRow}>
        <div className={`${styles.commCard} ${styles.commChairmanCard}`}>
          <div className={styles.commPhotoArea}>
            <img
              src={chairman.image}
              alt={`${chairman.name} - ประธานคณะกรรมการ`}
              className={styles.commMemberPhoto}
            />
          </div>
          <div className={styles.commNameArea}>
            <span className={styles.commMemberName}>{chairman.name}</span>
            <span className={styles.commMemberRole}>{chairman.role}</span>
            <span className={styles.commMemberPosition}>
              {chairman.position}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.commMembersRow}>
        {members.map((member, index) => (
          <div key={member.image} className={styles.commCard}>
            <div className={styles.commPhotoArea}>
              <img
                src={member.image}
                alt={`${member.name} - กรรมการลำดับที่ ${index + 2}`}
                className={styles.commMemberPhoto}
              />
            </div>
            <div className={styles.commNameArea}>
              <span className={styles.commMemberName}>{member.name}</span>
              <span className={styles.commMemberRole}>{member.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MapPinSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LocationPanel() {
  return (
    <div className={styles.locSection}>
      <div className={styles.locContainer}>
        <div className={styles.locLeftColumn}>
          <img
            src="/images/location/location1.png"
            alt="เภสัชกรให้คำปรึกษาในร้านยาคุณภาพ"
            className={styles.locMainImage}
          />
          <div className={styles.locLeftText}>
            <h3>&quot;เหนือกว่าการจ่ายยา คือการบริบาลด้วยคุณภาพ&quot;</h3>
            <p>
              เราไม่ได้มองแค่ &apos;ยา&apos; แต่เรามองไปที่ &apos;คน&apos;
              เป้าหมายของเราคือการสร้างเครือข่ายร้านยาที่เป็นเสาหลักด่านแรกของระบบสาธารณสุขไทย
            </p>
          </div>
        </div>

        <div className={styles.locRightColumn}>
          <h2 className={styles.locRightTitle}>สำนักงานรับรองร้านยาคุณภาพ</h2>
          <div className={styles.locContactList}>
            <div className={styles.locContactItem}>
              <div className={styles.locContactIcon}>
                <MapPinSvg />
              </div>
              <div>
                <h4>ที่อยู่สำนักงานรับรองร้านยาคุณภาพ</h4>
                <p>
                  88/19 อาคารมหิตลาธิเบศร ชั้น 8 กระทรวงสาธารณสุข
                  <br />
                  ถ. ติวานนท์ อำเภอเมืองนนทบุรี นนทบุรี 11000
                </p>
              </div>
            </div>

            <div className={styles.locContactItem}>
              <div className={styles.locContactIcon}>
                <PhoneSvg />
              </div>
              <div>
                <h4>โทรศัพท์</h4>
                <p>02-591-9992 ต่อ 6 02-591-9996</p>
              </div>
            </div>

            <div className={styles.locContactItem}>
              <div className={styles.locContactIcon}>
                <MailSvg />
              </div>
              <div>
                <h4>อีเมล</h4>
                <p>papc@pharmacycouncil.org</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SidebarTabsSection() {
  const [activeTab, setActiveTab] = useState<TabId>("history");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % MENU_ITEMS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + MENU_ITEMS.length) % MENU_ITEMS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = MENU_ITEMS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextItem = MENU_ITEMS[nextIndex];
      setActiveTab(nextItem.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      className={styles.historySection}
      aria-label="ข้อมูลสำนักงานรับรองร้านยาคุณภาพ"
    >
      <div className={styles.historyMenu}>
        <h3>
          &quot;ยกระดับร้านยาของคุณ...
          <br />
          สู่มาตรฐานคุณภาพที่ประชาชนไว้วางใจ&quot;
        </h3>
        <div
          role="tablist"
          aria-label="หัวข้อข้อมูลสำนักงานรับรองร้านยาคุณภาพ"
          aria-orientation="vertical"
          className={styles.menuList}
        >
          {MENU_ITEMS.map((item, index) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`sidebar-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`sidebar-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`${styles.menuItem} ${isActive ? styles.active : ""}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.historyContent}>
        {MENU_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`sidebar-panel-${item.id}`}
              aria-labelledby={`sidebar-tab-${item.id}`}
              hidden={!isActive}
            >
              {isActive && item.id === "history" && <HistoryPanel />}
              {isActive && item.id === "vision" && <VisionMissionPanel />}
              {isActive && item.id === "committee" && <CommitteePanel />}
              {isActive && item.id === "pharmacies" && <QualityPharmacyPanel />}
              {isActive && item.id === "location" && <LocationPanel />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
