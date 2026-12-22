/* eslint-disable @next/next/no-img-element */
"use client";

import { Fragment, useRef, useState } from "react";
import { X } from "lucide-react";
import styles from "./CommitteePanel.module.css";

// คณะผู้บริหารสำนักงานรับรองคุณภาพร้านยา — names from the office's executive chart (2026-12-06).
// Pharmacy Council order 48/2568 appoints a newer team; this list stays until the office
// confirms the current one.
interface Executive {
  image: string;
  name: string;
  position?: string;
  /** Without a bio the dialog says the information is being collected */
  bio?: string;
}

const LEADERS: Executive[] = [
  {
    image: "/images/committee/exec-1.jpg",
    name: "ภญ.เพ็ญทิพา แก้วเกตุทอง",
    position: "ผู้อำนวยการสำนักงานรับรองคุณภาพร้านยา",
  },
  {
    image: "/images/committee/exec-2.jpg",
    name: "ดร.ภญ.สุรางคณา พึ่งรุ่ง",
    position: "รองผู้อำนวยการสำนักงานรับรองคุณภาพร้านยา",
  },
];

const EXECUTIVES: Executive[] = [
  { image: "/images/committee/exec-3.jpg", name: "ภก.วิศิษฐ์ ประวีณวงศ์วุฒิ" },
  { image: "/images/committee/exec-4.jpg", name: "รศ.(พิเศษ) ภก.กิตติ พิทักษ์นิตินันท์" },
  {
    image: "/images/committee/exec-5.jpg",
    name: "รศ.ภญ.สุณี เลิศสินอุดม",
    bio: `วุฒิการศึกษา
1. เภสัชศาสตรบัณฑิต จุฬาลงกรณ์มหาวิทยาลัย
2. ประกาศนียบัตรวิชาชีพ สาขาเภสัชบำบัด มหาวิทยาลัยขอนแก่น
3. หนังสืออนุมัติแสดงความรู้ความสามารถในการประกอบวิชาชีพเภสัชกรรม สาขาเภสัชบำบัด วิทยาลัยเภสัชบำบัดแห่งประเทศไทย สภาเภสัชกรรม

ตำแหน่งงานปัจจุบัน
1. เลขาธิการสภาเภสัชกรรม วาระที่ 11 (พ.ศ. 2568–2570)
2. กรรมการรับรองร้านยาคุณภาพ สภาเภสัชกรรม
3. กรรมการและเลขานุการ คณะกรรมการราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย
4. รองประธานมูลนิธิเภสัชกรรมชุมชน

ประสบการณ์และผลงาน
1. อาจารย์สาขาวิชาเภสัชกรรมคลินิก และผู้จัดการร้านยา คณะเภสัชศาสตร์ มหาวิทยาลัยขอนแก่น (เกษียณอายุราชการ พ.ศ. 2569)
2. เหรัญญิกสภาเภสัชกรรม วาระที่ 10
3. ริเริ่มงาน Ambulatory care ในประเทศไทย งาน Family Pharmacist และโครงการรับยาใกล้บ้านเภสัชกรใกล้ใจในจังหวัดขอนแก่น
4. พัฒนาหลักสูตรและเป็นอาจารย์ผู้ฝึกอบรมระยะสั้นการบริบาลทางเภสัชกรรมของสภาเภสัชกรรม
5. ริเริ่มและเขียนมาตรฐานบริการดูแลอาการเจ็บป่วยเล็กน้อยในร้านยา
6. ริเริ่มบริการเภสัชกรรมทางไกล และพัฒนาแพลตฟอร์ม Telehealth Thailand`,
  },
  { image: "/images/committee/exec-6.jpg", name: "ภญ.ภัทรอนงค์ จองศิริเลิศ" },
  {
    image: "/images/committee/exec-7.jpg",
    name: "ภญ.วรนัดดา ศรีสุพรรณ",
    bio: `ตำแหน่งงานปัจจุบัน
1. กรรมการและเลขานุการ คณะกรรมการรับรองร้านยาคุณภาพ
2. อุปนายกสมาคมเภสัชกรโรงพยาบาลศูนย์โรงพยาบาลทั่วไป (พ.ศ. 2569)

ประสบการณ์และผลงาน
1. เภสัชกรเชี่ยวชาญ (ด้านเภสัชกรรม) กองบริหารการสาธารณสุข สำนักงานปลัดกระทรวงสาธารณสุข (เกษียณอายุราชการ ปีงบประมาณ พ.ศ. 2567)
2. งานวิจัย "การจัดทำตัวชี้วัดเพื่อการพัฒนางานบริหารเวชภัณฑ์ (ยา) สำหรับโรงพยาบาลสังกัดสำนักงานปลัดกระทรวงสาธารณสุข" (พ.ศ. 2567)
3. งานวิจัย "การประเมินค่าตอบแทนเภสัชกรของกระทรวงสาธารณสุข" (พ.ศ. 2563)`,
  },
  { image: "/images/committee/exec-8.jpg", name: "ภก.ประสาท ลิ่มดุลย์" },
  { image: "/images/committee/exec-9.jpg", name: "ภก.วราวุธ เสริมสินสิริ" },
  {
    image: "/images/committee/exec-10.jpg",
    name: "ดร.ภญ.ยุพิน ลาวัณย์ประเสริฐ",
    bio: `ตำแหน่งงานปัจจุบัน
1. อาจารย์ประจำ หมวดวิชาเภสัชศาสตร์สังคมและบริหารจัดการเภสัชกิจ วิทยาลัยเภสัชศาสตร์ มหาวิทยาลัยรังสิต
2. กรรมการรับรองร้านยาคุณภาพ สภาเภสัชกรรม
3. รองประธานกรรมการ มูลนิธิสำนักงานคณะกรรมการอาหารและยา

ประสบการณ์และผลงาน
1. ผู้ทรงคุณวุฒิด้านความปลอดภัยและประสิทธิผลของผลิตภัณฑ์และการใช้ผลิตภัณฑ์ด้านสาธารณสุข สำนักงานคณะกรรมการอาหารและยา (พ.ศ. 2556)
2. กรรมการจัดทำพจนานุกรมศัพท์เภสัชศาสตร์ สำนักงานราชบัณฑิตยสภา (พ.ศ. 2558)`,
  },
];

function ExecutiveCard({
  person,
  onOpen,
  leader = false,
}: {
  person: Executive;
  onOpen: (person: Executive) => void;
  leader?: boolean;
}) {
  return (
    <article className={`${styles.card} ${leader ? styles.leaderCard : ""}`}>
      <img src={person.image} alt={person.name} className={styles.photo} />
      <div className={styles.cardBody}>
        <h3 className={styles.name}>
          {person.name.split(" ").map((part) => (
            <Fragment key={part}>
              <span className={styles.namePart}>{part}</span>{" "}
            </Fragment>
          ))}
        </h3>
        {person.position && <p className={styles.position}>{person.position}</p>}
        <button
          type="button"
          className={styles.bioButton}
          aria-label={`ดูประวัติ ${person.name}`}
          aria-haspopup="dialog"
          onClick={() => onOpen(person)}
        >
          ดูประวัติ
        </button>
      </div>
    </article>
  );
}

export function CommitteePanel() {
  // Native <dialog>: the browser handles Esc, the focus trap and returning focus to the button
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [selected, setSelected] = useState<Executive>(LEADERS[0]);

  const openBio = (person: Executive) => {
    setSelected(person);
    dialogRef.current?.showModal();
    closeRef.current?.focus(); // otherwise Chrome focuses the scrolling text area
  };

  return (
    <div>
      <h2 className={styles.heading}>คณะผู้บริหารสำนักงานรับรองคุณภาพร้านยา</h2>
      <p className={styles.subtitle}>The Office of Community Pharmacy Accreditation (Thailand)</p>

      <div className={styles.leaders}>
        {LEADERS.map((person) => (
          <ExecutiveCard key={person.name} person={person} onOpen={openBio} leader />
        ))}
      </div>
      <div className={styles.grid}>
        {EXECUTIVES.map((person) => (
          <ExecutiveCard key={person.name} person={person} onOpen={openBio} />
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-labelledby="committee-bio-name"
        onClick={(e) => {
          // The content fills the dialog box, so a click on the dialog itself is on the backdrop
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
      >
        <div className={styles.dialogLayout}>
          <div className={styles.dialogPhotoSide}>
            <img src={selected.image} alt={selected.name} className={styles.dialogPhoto} />
          </div>
          <div className={styles.dialogContent}>
            <h2 id="committee-bio-name" className={styles.dialogName}>{selected.name}</h2>
            {selected.position && <p className={styles.dialogPosition}>{selected.position}</p>}
            <h3 className={styles.dialogBioHeading}>ประวัติส่วนตัว</h3>
            <p className={styles.dialogBio}>{selected.bio ?? "อยู่ระหว่างรวบรวมข้อมูลประวัติ"}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className={styles.dialogClose}
            aria-label="ปิดหน้าต่าง"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </div>
  );
}
