// Mockup meetings for the home page and /meetings/[id] detail pages.
export interface Meeting {
  id: string;
  day: string;
  month: string;
  /** Buddhist era (พ.ศ.) */
  year: string;
  title: string;
  place: string;
  dates: string;
  audiences: { label: string; active?: boolean }[];
  capacity: string;
  category: string;
  image: string;
  description: string[];
}

const PLACE = "ห้อง Sapphire 204-206 ศูนย์การประชุม อิมแพ็ค ฟอรั่ม เมืองทองธานี จังหวัดนนทบุรี";

export const MEETINGS: Meeting[] = [
  {
    id: "primary-care-5",
    day: "2",
    month: "พ.ค.",
    year: "2569",
    title: "สภาเภสัชกรรมเปิดอบรมหลักสูตรรอบรมระยะสั้นการบริบาลทางเภสัชกรรม(สาขาปฐมภูมิ) รุ่นที่ 5",
    place: PLACE,
    dates: "02 พ.ค. 2569 - 13 ก.ย. 2569",
    audiences: [{ label: "บุคคลทั่วไป" }, { label: "เภสัชกร", active: true }],
    capacity: "100 คน",
    category: "ราชวิทยาลัย",
    image: "/images/meetings/meeting-1.jpg",
    description: ["หลักสูตรระยะสั้นสำหรับเภสัชกรที่ปฏิบัติงานในระบบบริการปฐมภูมิ เน้นการบริบาลทางเภสัชกรรม การติดตามการใช้ยาในผู้ป่วยโรคเรื้อรัง และการทำงานร่วมกับทีมสหวิชาชีพในชุมชน", "ผู้ผ่านการอบรมครบตามเกณฑ์จะได้รับประกาศนียบัตรจากสภาเภสัชกรรม และหน่วยกิตการศึกษาต่อเนื่อง (CPE) ตามที่กำหนด"],
  },
  {
    id: "pris-2025",
    day: "1",
    month: "มี.ค.",
    year: "2569",
    title: "Pharmacy Research and Innovation Summit 2025: (PRIS2025) Synergizing for the better future",
    place: PLACE,
    dates: "02 มี.ค. 2569 - 13 มี.ค. 2569",
    audiences: [{ label: "เภสัชกร", active: true }],
    capacity: "100 คน",
    category: "ราชวิทยาลัย",
    image: "/images/meetings/meeting-2.jpg",
    description: ["การประชุมวิชาการด้านงานวิจัยและนวัตกรรมทางเภสัชกรรม เปิดเวทีนำเสนอผลงานวิจัย แลกเปลี่ยนประสบการณ์ และสร้างเครือข่ายความร่วมมือระหว่างเภสัชกรจากทุกสาขา", "ภายในงานมีการบรรยายพิเศษ การนำเสนอผลงานแบบบรรยายและโปสเตอร์ และการประกวดผลงานนวัตกรรมดีเด่น"],
  },
  {
    id: "herbal-3",
    day: "13",
    month: "ก.พ.",
    year: "2569",
    title: "การฝึกอบรม ประกาศนียบัตรวิชาชีพเภสัชกรรม (สาขาบริหารจัดการผลิตภัณฑ์สมุนไพร) รุ่นที่ 3",
    place: PLACE,
    dates: "02 พ.ค. 2569 - 13 ก.ย. 2569",
    audiences: [{ label: "บุคคลทั่วไป" }],
    capacity: "100 คน",
    category: "ราชวิทยาลัย",
    image: "/images/meetings/meeting-3.jpg",
    description: ["การฝึกอบรมหลักสูตรประกาศนียบัตรวิชาชีพเภสัชกรรม สาขาบริหารจัดการผลิตภัณฑ์สมุนไพร ครอบคลุมมาตรฐานการผลิต การควบคุมคุณภาพ กฎหมายที่เกี่ยวข้อง และการให้คำแนะนำการใช้ผลิตภัณฑ์สมุนไพรอย่างปลอดภัย", "เหมาะสำหรับเภสัชกรและผู้สนใจที่ต้องการพัฒนาความรู้ด้านผลิตภัณฑ์สมุนไพรเพื่อนำไปใช้ในการปฏิบัติงาน"],
  },
];
