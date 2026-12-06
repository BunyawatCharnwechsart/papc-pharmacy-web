// Law documents ported from https://pharmacy-web-olive.vercel.app/laws (scraped 2026-12-06).
// "ประกาศสภาเภสัชกรรม" is empty on the reference, so it is filled with this office's
// Pharmacy Council announcements from ANNOUNCEMENTS (see LAW_CATEGORIES below).
import { ANNOUNCEMENTS } from "./mockData";

export interface LawItem {
  year: number;
  title: string;
  url: string;
}

export interface LawCategory {
  name: string;
  items: LawItem[];
}

const REFERENCE_LAWS: LawCategory[] = [
  {
    name: "พระราชบัญญัติวิชาชีพเภสัชกรรม",
    items: [
      { year: 2558, title: "พระราชบัญญัติวิชาชีพเภสัชกรรม (ฉบับที่ 2) พ.ศ.2558", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817537161________________________________________2______2558.PDF" },
      { year: 2537, title: "เล่มรวมกฎหมายวิชาชีพเภสัชกรรม", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817460670_file_8356__________new.pdf" },
      { year: 2537, title: "พระราชบัญญัติวิชาชีพเภสัชกรรม พ.ศ.2537", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817576129___________________________________2537.pdf" },
      { year: 2537, title: "พระราชบัญญัติวิชาชีพเภสัชกรรม พ.ศ.2537 และฉบับที่แก้ไขเพิ่มเติม", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817503484___________________________________2537_________________________.pdf" },
    ],
  },
  {
    name: "ข้อบังคับสภาเภสัชกรรม",
    items: [
      { year: 2567, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการกำหนดอำนาจหน้าที่ของผู้ดำรงตำแหน่งอื่น พ.ศ. 2567", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818348952_____________________________________________________________________________2567.pdf" },
      { year: 2567, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยราชวิทยาลัยเภสัชกรรมแห่งประเทศไทย พ.ศ. 2567", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818245254_____________________________________________________________________2567_.pdf" },
      { year: 2567, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการจัดการศึกษาภายใต้ระบบคลัง หน่วยกิตของหลักสูตรการฝึกอบรมเป็นผู้มีความรู้ความชำนาญในการประกอบวิชาชีพเภสัชกรรม พ.ศ. 2567", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818275188____________________________________________2567.pdf" },
      { year: 2567, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการจัดตั้งศูนย์พัฒนาการบริการทางวิชาชีพเภสัชกรรม พ.ศ. 2567", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818297852____________________________________________________________________________________2567__.pdf" },
      { year: 2567, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการเลือก และการเลือกตั้งกรรมการ พ.ศ. 2567", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818321360___________________________________________________________________2567.pdf" },
      { year: 2566, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยโรคซึ่งต้องห้ามมิให้เป็นสมาชิกสภาเภสัชกรรม พ.ศ. 2566", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818374185______________________________________________________________________________2566.PDF" },
      { year: 2565, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยคุณสมบัติของผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2565", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818397867__________________________________________________________________________2565.PDF" },
      { year: 2564, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการกำหนดค่าขึ้นทะเบียน ค่าบำรุงและค่าธรรมเนียมอื่น ๆ พ.ศ. 2564 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818435948________________________________________________________________________________________25.pdf" },
      { year: 2564, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยบัตรประจำตัวผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2564", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818464605_________________________________________________________________________2564.pdf" },
      { year: 2563, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์ว่าด้วยการสืบสวนหรือสอบสวนในกรณีที่มีการกล่าวหา หรือกล่าวโทษผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2563 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818489026______2563_update.pdf" },
      { year: 2563, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์การพักใช้ใบอนุญาตหรือเพิกถอนใบอนุญาต ผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2563", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818575650______2563.PDF" },
      { year: 2562, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการประชุมคณะกรรมการ คณะอนุกรรมการ และคณะที่ปรึกษา พ.ศ. 2562 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818602084__2562_update.pdf" },
      { year: 2562, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการรับรองร้านยาคุณภาพ พ.ศ. 2562", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818627055_2562.PDF" },
      { year: 2561, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยตราของสภาเภสัชกรรม พ.ศ. 2561", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818689228_______2561.pdf" },
      { year: 2561, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยข้อจำกัดและเงื่อนไขในการประกอบวิชาชีพเภสัชกรรม พ.ศ. 2561 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818709543______2561_update.pdf" },
      { year: 2560, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์การสอบความรู้เพื่อขอขึ้นทะเบียนและรับใบอนุญาต เป็นผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2560 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818734733______2560_update.pdf" },
      { year: 2559, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์ วิธีการ การศึกษาต่อเนื่องทางเภสัชศาสตร์ สำหรับผู้ประกอบวิชาชีพเภสัชกรรมที่ได้รับใบอนุญาตก่อนวันที่พระราชบัญญัติวิชาชีพเภสัชกรรม (ฉบับที่ 2) พ.ศ. 2558 มีผลบังคับใช้ พ.ศ. 2559 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818760290______2559_update.pdf" },
      { year: 2559, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการจัดการศึกษาต่อเนื่องแก่ผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2559", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818792256______2559.PDF" },
      { year: 2558, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์ วิธีการและเงื่อนไขการขึ้นทะเบียนการออกใบอนุญาต การต่ออายุใบอนุญาต การออกใบแทนใบอนุญาต แบบและประเภทใบอนุญาต ของผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2558 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818852076______2558_update.pdf" },
      { year: 2556, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการรับรองปริญญา ประกาศนียบัตรในวิชาเภสัชศาสตร์ หรือวุฒิบัตรในวิชาชีพเภสัชกรรมของสถาบันต่าง ๆ เพื่อประโยชน์ในการสมัครเป็นสมาชิก พ.ศ. 2556 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818880871______2556_update.pdf" },
      { year: 2553, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการเพิกถอนการรับรองปริญญาของสถาบันการศึกษาทางเภสัชศาสตร์ พ.ศ. 2553", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818903921______2553.pdf" },
      { year: 2546, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์การออกหนังสืออนุมัติและวุฒิบัตรแสดงความรู้ ความชำนาญในการประกอบวิชาชีพเภสัชกรรมสาขาต่าง ๆ พ.ศ. 2546", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818926225______2546.pdf" },
      { year: 2543, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการจัดตั้ง การรับรองวิทยฐานะ การดำเนินการ และการเลิกสถาบันที่ทำการฝึกอบรมเป็นผู้ชำนาญการในสาขาต่าง ๆ ของวิชาชีพเภสัชกรรม พ.ศ. 2543", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818946723______2543.PDF" },
      { year: 2543, title: "อบังคับสภาเภสัชกรรม ว่าด้วยการรับรองหลักสูตรการฝึกอบรมเป็นผู้ชำนาญการในสาขาต่าง ๆ ของวิชาชีพเภสัชกรรม ของสถาบันที่ทำการฝึกอบรมเป็นผู้ชำนาญการในสาขาต่าง ๆ ของวิชาชีพเภสัชกรรม พ.ศ. 2543", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818973382_______________________2543.pdf" },
      { year: 2538, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยจรรยาบรรณแห่งวิชาชีพเภสัชกรรม พ.ศ. 2538 update", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818998477______2538_update.pdf" },
      { year: 2538, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการแต่งตั้งที่ปรึกษาและการกำหนดอำนาจหน้าที่ของผู้ดำรงตำแหน่งที่ปรึกษา พ.ศ. 2538", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782819023198______________________________2538.pdf" },
      { year: 2538, title: "ข้อบังคับสภาเภสัชกรรม ว่าด้วยการเป็นสมาชิกสภาเภสัชกรรม พ.ศ. 2538", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782819043804________________2538.pdf" },
    ],
  },
  {
    name: "กฎกระทรวง",
    items: [
      { year: 2559, title: "กฎกระทรวง กำหนดค่าธรรมเนียมสำหรับผู้ประกอบวิชาชีพเภสัชกรรม (ฉบับที่ 2) พ.ศ. 2559", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817789487_____________________________________________________________________2_______2559.pdf" },
      { year: 2557, title: "กฎกระทรวง กำหนดค่าธรรมเนียมสำหรับผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2557 ฉบับแก้ไขเพิ่มเติม", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817698709__________________________________________________________________2557.pdf" },
      { year: 2557, title: "กฎกระทรวง กำหนดแบบบัตรพนักงานเจ้าหน้าที่ พ.ศ. 2557", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817855398________________________________________________2557.pdf" },
      { year: 2557, title: "กฎกระทรวง กำหนดค่าธรรมเนียมสำหรับผู้ประกอบวิชาชีพเภสัชกรรม พ.ศ. 2557", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817825448__________________________________________________________________2557.pdf" },
    ],
  },
  {
    name: "ประกาศสภาเภสัชกรรม",
    items: [
    ],
  },
  {
    name: "กฎหมายอื่นที่เกี่ยวข้อง",
    items: [
      { year: 2566, title: "รวมพระราชบัญญัติที่อยู่ในความรับผิดชอบของสำนักงานคณะกรรมการอาหารและยา", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817918672_______________________________________________________________________.pdf" },
      { year: 2564, title: "ประมวลกฎหมายยาเสพติด", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817953258_____________________.PDF" },
      { year: 2522, title: "พระราชบัญญัติเครื่องมือแพทย์ พ.ศ. 2551 และฉบับที่แก้ไขเพิ่มเติม", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782817985086___________________________________2551_________________________.pdf" },
      { year: 2522, title: "พระราชบัญญัติอาหาร พ.ศ. 2522 และฉบับที่แก้ไขเพิ่มเติม", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818007036_________________________2522_________________________.pdf" },
      { year: 2510, title: "พระราชบัญญัติยา พ.ศ.2510 และฉบับที่แก้ไขเพิ่มเติม", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818030496______________________2510_________________________.pdf" },
    ],
  },
  {
    name: "คำสั่งสภาเภสัชกรรม",
    items: [
    ],
  },
  {
    name: "ระเบียบสภาเภสัชกรรม",
    items: [
      { year: 2567, title: "ระเบียบสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์การยื่นคำขอผ่านสื่ออิเล็กทรอนิกส์ และการออกใบเสร็จรับเงินอิเล็กทรอนิกส์ของสภาเภสัชกรรม พ.ศ. 2567", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818148952_____________________________________________________________________.pdf" },
      { year: 2560, title: "ระเบียบสภาเภสัชกรรม ว่าด้วยหลักเกณฑ์ในการพิจารณาเกี่ยวกับการคืนใบอนุญาตประกอบวิชาชีพเภสัชกรรมในกรณีที่ถูกเพิกถอนใบอนุญาตประกอบวิชาชีพเภสัชกรรม พ.ศ.2560", url: "https://bvirrbphqdzrtreqdrmf.supabase.co/storage/v1/object/public/uploads/laws/1782818102214______2560.pdf" },
    ],
  },
];

const OFFICE_ANNOUNCEMENTS: LawItem[] = ANNOUNCEMENTS.filter(
  (a) => a.title.startsWith("ประกาศสภาเภสัชกรรม") && /^\d{4}$/.test(a.date)
).map((a) => ({ year: Number(a.date), title: a.title, url: a.url }));

export const LAW_CATEGORIES: LawCategory[] = REFERENCE_LAWS.map((c) =>
  c.name === "ประกาศสภาเภสัชกรรม" && c.items.length === 0 ? { ...c, items: OFFICE_ANNOUNCEMENTS } : c
);
