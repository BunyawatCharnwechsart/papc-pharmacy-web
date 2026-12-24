export interface BoardMember {
  id: string;
  role: string;
  title: string;
  department: string;
}

export interface QualityPharmacy {
  id: string;
  licenseNo: string;
  certNo: string;
  name: string;
  province: string;
  district: string;
  validUntil: string;
  status: "รับรองอยู่" | "ใกล้หมดอายุ";
}

export interface ServiceItem {
  id: "apply" | "renew" | "track" | "complaint";
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  ctaLabel: string;
  href?: string;
  steps: string[];
}

export type AnnouncementCategory =
  | "ประกาศรับรองร้านยาคุณภาพ"
  | "ระเบียบและหลักเกณฑ์"
  | "คู่มือและแบบฟอร์ม"
  | "แบบฟอร์มสำนักงานฯ";

export interface AnnouncementItem {
  id: string;
  docNo: string;
  title: string;
  category: AnnouncementCategory;
  date: string;
  fileSize: string;
  url: string;
  linkKind?: "document" | "index";
  isNew?: boolean;
}

export interface ConferenceItem {
  id: string;
  title: string;
  day: string;
  month: string;
  date: string;
  format: "Online (Zoom)" | "On-site" | "Hybrid";
  cpeCredits: string;
  status: "เปิดรับสมัคร" | "เร็วๆ นี้" | "ปิดรับสมัครแล้ว";
  audience: string;
  image: string;
  url: string;
}

/** Tabs on /news. */
export const NEWS_GROUPS = ["ข่าวและประกาศ", "บทความวิชาการ"] as const;

export interface NewsItem {
  id: string;
  group: (typeof NEWS_GROUPS)[number];
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  accent: string;
  image: string;
  url: string;
}

export type CouncilChannelId =
  | "website"
  | "facebook"
  | "line"
  | "email"
  | "tiktok"
  | "youtube"
  | "map"
  | "phone";

export interface CouncilChannel {
  id: CouncilChannelId;
  label: string;
  href: string;
}

export interface FooterLinkItem {
  label: string;
  description: string;
  href: string;
  external?: boolean;
}

const PAPC_BASE = "https://papc.pharmacycouncil.org";
const PAPC_DOWNLOAD_URL = `${PAPC_BASE}/index.php?option=download&subpage=download`;

export const CONTACT_INFO = {
  officeName: "สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  officeNameShort: "สำนักงานรับรองคุณภาพร้านยา",
  officeNameEn: "The Office of Pharmacy Accreditation (P.A.)",
  addressLine1: "อาคารมหิตลาธิเบศร ชั้น 8 กระทรวงสาธารณสุข",
  addressLine2: "เลขที่ 88/19 หมู่ 4 ถนนติวานนท์ ตำบลตลาดขวัญ อำเภอเมือง จังหวัดนนทบุรี 11000",
  phone: "0 2591 9992-5 (คู่สายอัตโนมัติ) กด 6",
  phoneHref: "tel:025919992",
  fax: "0 2591 9996",
  email: "papc@pharmacycouncil.org",
  website: `${PAPC_BASE}/`,
  accPharmUrl: "https://www.acc-pharm.com/",
  pharmacyListUrl: "https://www.acc-pharm.com/Pharmacy",
  paymentUrl: `${PAPC_BASE}/index.php?option=contact&subpage=payment`,
  privacyUrl: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2759&catid=80`,
  cookiesUrl: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2772&catid=80`,
  dataSubjectRequestUrl: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2771&catid=80`,
  // Same place as the office's own map link in officeChannels
  mapEmbedUrl: "https://www.google.com/maps?q=13.8473162,100.5302018&z=17&hl=th&output=embed",
  hours: "วันจันทร์ – วันศุกร์ เวลา 08.30 – 16.30 น. (เว้นวันหยุดราชการ)",
  copyrightText: "© 2012-2026 สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  // Office's own contact channels (from papc.pharmacycouncil.org contact page / footer)
  officeChannels: [
    {
      id: "website",
      label: "เว็บไซต์สำนักงานรับรองคุณภาพร้านยา",
      href: `${PAPC_BASE}/`,
    },
    {
      id: "email",
      label: "อีเมลสำนักงานรับรองคุณภาพร้านยา",
      href: "mailto:papc@pharmacycouncil.org",
    },
    {
      id: "map",
      label: "แผนที่ อาคารมหิตลาธิเบศร กระทรวงสาธารณสุข",
      href: "https://goo.gl/maps/Mgp11xjThW5DMjFJA",
    },
    {
      id: "phone",
      label: "โทรศัพท์สำนักงานรับรองคุณภาพร้านยา 0 2591 9992-5 กด 6",
      href: "tel:025919992",
    },
  ] as CouncilChannel[],
  relatedLinks: [
    {
      label: "เกี่ยวกับเรา",
      description: "ประวัติ คณะกรรมการ และข้อมูลสำนักงานฯ",
      href: "/about",
    },
    {
      label: "สมัครใหม่ / ต่ออายุ / ติดตามสถานะ",
      description: "acc-pharm.com",
      href: "https://www.acc-pharm.com/",
      external: true,
    },
    {
      label: "รายชื่อร้านยาคุณภาพ",
      description: "acc-pharm.com/Pharmacy",
      href: "https://www.acc-pharm.com/Pharmacy",
      external: true,
    },
    {
      label: "ประชุมวิชาการ / หัวข้อการอบรม",
      description: "กำหนดการและหลักสูตรอบรม",
      href: "/conferences",
    },
    {
      label: "แนะนำ / ร้องเรียน / ติชม",
      description: "ติดต่อสำนักงานรับรองฯ",
      href: "/contact",
    },
    {
      label: "แจ้งชำระเงิน",
      description: "แจ้งหลักฐานการโอนเงิน",
      href: "/payment",
    },
    {
      label: "ดาวน์โหลด",
      description: "ประกาศ ระเบียบ และแบบฟอร์ม",
      href: "/announcements",
    },
  ] as FooterLinkItem[],
  policyLinks: [
    {
      label: "นโยบายคุกกี้",
      description: "Cookies Policy",
      href: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2772&catid=80`,
      external: true,
    },
    {
      label: "นโยบายข้อมูลส่วนบุคคล",
      description: "Privacy Notice",
      href: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2759&catid=80`,
      external: true,
    },
    {
      label: "แบบคำร้องขอใช้สิทธิของเจ้าของข้อมูล",
      description: "PDPA Request",
      href: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2771&catid=80`,
      external: true,
    },
  ] as FooterLinkItem[],
};

export const HERO_STATS = [
  { label: "ร้านยาคุณภาพในระบบ", value: "4,000+", detail: "ครอบคลุมทุกจังหวัดทั่วประเทศ" },
  { label: "เกณฑ์มาตรฐาน GPP", value: "40 ข้อ", detail: "5 หมวดมาตรฐาน + งานคุณภาพ" },
  { label: "ประกาศรับรองปี 2569", value: "92 ฉบับ", detail: "รับรองรายใหม่และต่ออายุต่อเนื่อง" },
  { label: "อายุการรับรอง", value: "3 ปี", detail: "พร้อมระบบตรวจรักษามาตรฐานต่อเนื่อง" },
];

export const ABOUT_HISTORY = [
  "อาศัยอำนาจตามความในมาตรา 23 วรรคหนึ่ง (4) (ค) และ (ด) ประกอบกับมาตรา 27 วรรคหนึ่ง (1) แห่งพระราชบัญญัติวิชาชีพเภสัชกรรม พ.ศ. 2537 คณะกรรมการสภาเภสัชกรรม โดยความเห็นชอบของสภานายกพิเศษ จึงออกข้อบังคับว่าด้วยการรับรองคุณภาพการประกอบวิชาชีพเภสัชกรรมในร้านยา พ.ศ. 2558 (มีผลบังคับตั้งแต่วันที่ 25 พฤศจิกายน พ.ศ. 2558 เป็นต้นไป แทนข้อบังคับฉบับ พ.ศ. 2546)",
  "ให้มีสำนักงานขึ้นในสภาเภสัชกรรม ชื่อว่า “สำนักงานรับรองคุณภาพร้านยา” ชื่อย่อ “สรร.” ภาษาอังกฤษ “The Office of Pharmacy Accreditation (Thailand)” ชื่อย่อ “P.A.” เพื่อเป็นองค์กรประสานและดำเนินการเกี่ยวกับการรับรองคุณภาพในการประกอบวิชาชีพเภสัชกรรมในร้านยา รวมถึงการพัฒนาสมรรถนะและความพร้อมของผู้ประกอบวิชาชีพเภสัชกรรมในร้านยา",
  "สำนักงานฯ มีอำนาจหน้าที่สำคัญ 12 ประการ ได้แก่ ประสานและดำเนินการเยี่ยมประเมินรับรองคุณภาพร้านยา, กำหนดและปรับปรุงมาตรฐานการประกอบวิชาชีพเภสัชกรรมในร้านยา, ออกเกียรติบัตรรับรองคุณภาพร้านยา, จัดประชุมวิชาการและการศึกษาต่อเนื่อง, พัฒนาและขึ้นทะเบียนผู้เยี่ยมประเมิน และรายงานผลการดำเนินงานต่อสภาเภสัชกรรม",
];

export const VISION_MISSION = {
  vision:
    "เป็นองค์กรหลักของสภาเภสัชกรรมในการประสานและรับรองคุณภาพการประกอบวิชาชีพเภสัชกรรมในร้านยา พร้อมพัฒนาสมรรถนะเภสัชกรชุมชนให้ประชาชนได้รับบริการด้านยาที่ปลอดภัยและได้มาตรฐาน",
  missions: [
    "ประสานและดำเนินการในการเยี่ยมประเมินและการรับรองคุณภาพร้านยา รวมถึงการพัฒนาสมรรถนะและความพร้อมในการประกอบวิชาชีพเภสัชกรรมในร้านยา",
    "กำหนดและปรับปรุงมาตรฐานการประกอบวิชาชีพเภสัชกรรมในร้านยา โดยความเห็นชอบของคณะกรรมการสภาเภสัชกรรม และพัฒนารูปแบบการประเมินให้เหมาะสมเป็นระยะๆ",
    "สรุปผลการเยี่ยมประเมินนำเสนอคณะกรรมการพิจารณารับรอง ออกเกียรติบัตรรับรองคุณภาพร้านยา และขึ้นทะเบียนผู้เยี่ยมประเมินของสำนักงานฯ",
    "เผยแพร่ ประชาสัมพันธ์ ให้คำปรึกษา รวมถึงจัดประชุมทางวิชาการและการศึกษาต่อเนื่องเพื่อส่งเสริมการปฏิบัติทางเภสัชกรรมที่ดีในร้านยา (GPP)",
  ],
};

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: "b1",
    role: "ประธานกรรมการ",
    title: "รศ.ภญ.ธิดา นิงสานนท์",
    department: "คณะกรรมการรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  },
  {
    id: "b2",
    role: "รองประธานกรรมการ",
    title: "รศ.(พิเศษ)ภก.กิตติ พิทักษ์นิตินันท์",
    department: "คณะกรรมการรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  },
  {
    id: "b3",
    role: "กรรมการ",
    title: "ภญ.ศรีนวล กรกชกร",
    department: "รองเลขาธิการคณะกรรมการอาหารและยา (ผู้แทน อย.)",
  },
  {
    id: "b4",
    role: "กรรมการ",
    title: "นายกเภสัชกรรมสมาคมแห่งประเทศไทยฯ",
    department: "เภสัชกรรมสมาคมแห่งประเทศไทย ในพระบรมราชูปถัมภ์",
  },
  {
    id: "b5",
    role: "กรรมการ",
    title: "นายกสมาคมเภสัชกรรมชุมชน (ประเทศไทย)",
    department: "สมาคมเภสัชกรรมชุมชน (ประเทศไทย)",
  },
  {
    id: "b6",
    role: "กรรมการ",
    title: "ประธานศูนย์ประสานงานการศึกษาเภสัชศาสตร์ฯ",
    department: "ศูนย์ประสานงานการศึกษาเภสัชศาสตร์แห่งประเทศไทย",
  },
  {
    id: "b7",
    role: "กรรมการ",
    title: "ประธานสมาพันธ์พัฒนาคุณภาพร้านยาฯ",
    department: "สมาพันธ์พัฒนาคุณภาพร้านยาแห่งประเทศไทย",
  },
  {
    id: "b8",
    role: "กรรมการ",
    title: "ภก.วิศิษฏ์ ประวีณวงศ์วุฒิ",
    department: "ผู้ทรงคุณวุฒิ คณะกรรมการรับรองคุณภาพร้านยา",
  },
  {
    id: "b9",
    role: "กรรมการและเลขานุการ",
    title: "ผู้อำนวยการสำนักงานรับรองคุณภาพร้านยา",
    department: "สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  },
  {
    id: "b10",
    role: "กรรมการและผู้ช่วยเลขานุการ",
    title: "ภญ.วรนัดดา ศรีสุพรรณ",
    department: "คณะกรรมการรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  },
  {
    id: "b11",
    role: "กรรมการและผู้ช่วยเลขานุการ",
    title: "ภญ.ภัทร์อนงค์ จองศิริเลิศ",
    department: "คณะกรรมการรับรองคุณภาพร้านยา สภาเภสัชกรรม",
  },
  {
    id: "b12",
    role: "กรรมการ",
    title: "ภก.ทรงศักดิ์ วิมลกิตติพงศ์",
    department: "ผู้ทรงคุณวุฒิ คณะกรรมการรับรองคุณภาพร้านยา",
  },
];

export const QUALITY_PHARMACIES: QualityPharmacy[] = [
  {
    id: "p1",
    licenseNo: "กท.10245/2564",
    certNo: "คภ. 00142/2567",
    name: "ร้านยาคุณภาพเภสัชกรรมชุมชน สาขาติวานนท์",
    province: "นนทบุรี",
    district: "เมืองนนทบุรี",
    validUntil: "30 ก.ย. 2570",
    status: "รับรองอยู่",
  },
  {
    id: "p2",
    licenseNo: "กท.08912/2562",
    certNo: "คภ. 00218/2567",
    name: "ร้านยาเฮลท์แคร์ฟาร์มาซี พญาไท",
    province: "กรุงเทพมหานคร",
    district: "พญาไท",
    validUntil: "15 พ.ย. 2570",
    status: "รับรองอยู่",
  },
  {
    id: "p3",
    licenseNo: "ชม.00419/2563",
    certNo: "คภ. 00305/2568",
    name: "ล้านนาเภสัชกรรม (ร้านยาคุณภาพ)",
    province: "เชียงใหม่",
    district: "เมืองเชียงใหม่",
    validUntil: "28 ก.พ. 2571",
    status: "รับรองอยู่",
  },
  {
    id: "p4",
    licenseNo: "ขก.00287/2561",
    certNo: "คภ. 00189/2566",
    name: "ขอนแก่นโอสถและบริการเภสัชกรรม",
    province: "ขอนแก่น",
    district: "เมืองขอนแก่น",
    validUntil: "31 ธ.ค. 2569",
    status: "ใกล้หมดอายุ",
  },
  {
    id: "p5",
    licenseNo: "สข.00531/2564",
    certNo: "คภ. 00412/2568",
    name: "หาดใหญ่เมดิคอลฟาร์มาซี",
    province: "สงขลา",
    district: "หาดใหญ่",
    validUntil: "30 มิ.ย. 2571",
    status: "รับรองอยู่",
  },
  {
    id: "p6",
    licenseNo: "ชบ.00614/2565",
    certNo: "คภ. 00455/2568",
    name: "บูรพาเภสัช แคร์ พลัส",
    province: "ชลบุรี",
    district: "ศรีราชา",
    validUntil: "31 ส.ค. 2571",
    status: "รับรองอยู่",
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "apply",
    title: "สมัครขอรับรองร้านยาคุณภาพ",
    subtitle: "สำหรับร้านยาที่ประสงค์เข้าสู่มาตรฐานร้านยาคุณภาพรายใหม่",
    description:
      "ลงทะเบียนด้วยเลขที่ใบอนุญาต ขย.5 เชื่อมข้อมูลตั้งต้นจาก อย. กรอกข้อมูลร้าน ประเมินตนเองตามเกณฑ์ GPP 40 ข้อ และยื่นคำขอรับการตรวจประเมิน",
    badge: "รายใหม่",
    ctaLabel: "เริ่มยื่นคำขอสมัคร",
    href: CONTACT_INFO.accPharmUrl,
    steps: [
      "กรอกเลขที่ใบอนุญาตขายยา (ขย.5) เพื่อดึงข้อมูลตั้งต้นจากฐานข้อมูล อย.",
      "อัปเดตข้อมูลร้านยา เวลาเปิด-ปิด พิกัด และรายชื่อเภสัชกรประจำร้าน",
      "ประเมินตนเองครบ 3 ส่วน (ข้อมูลร้าน, GPP 40 ข้อ, งานคุณภาพ) พร้อมแนบหลักฐาน",
      "ชำระค่าธรรมเนียมและกดส่งคำขอเพื่อนัดหมายผู้ตรวจประเมิน (Online / On-site / Hybrid)",
    ],
  },
  {
    id: "renew",
    title: "ต่ออายุการรับรอง",
    subtitle: "สำหรับร้านยาคุณภาพที่ใกล้ครบกำหนดอายุใบรับรอง 3 ปี",
    description:
      "ยื่นคำขอต่ออายุล่วงหน้าก่อนใบรับรองหมดอายุ พร้อมอัปเดตผลการพัฒนาคุณภาพบริการและหลักฐานการรักษามาตรฐาน GPP อย่างต่อเนื่อง",
    badge: "ต่ออายุ 3 ปี",
    ctaLabel: "ยื่นคำขอต่ออายุ",
    href: CONTACT_INFO.accPharmUrl,
    steps: [
      "เข้าสู่ระบบด้วยบัญชีร้านยาคุณภาพเดิมและตรวจสอบวันหมดอายุใบรับรอง",
      "เลือกประเภทคำขอ 'ต่ออายุร้านยาคุณภาพ' และตรวจทานข้อมูลเภสัชกรปัจจุบัน",
      "อัปเดตคะแนนประเมินตนเอง GPP และผลการดำเนินงานคุณภาพรอบ 3 ปีที่ผ่านมา",
      "ส่งคำขอให้คณะผู้ตรวจประเมินตรวจเยี่ยมและนำเสนอคณะกรรมการรับรอง",
    ],
  },
  {
    id: "track",
    title: "ติดตามสถานะการรับรอง",
    subtitle: "ตรวจสอบความคืบหน้าคำขอ นัดหมายตรวจ และผลการพิจารณา",
    description:
      "ติดตามสถานะคำขอแบบเรียลไทม์ตั้งแต่ยื่นเรื่อง มอบหมายผู้ตรวจประเมิน บันทึกผลตรวจ แก้ไขเอกสาร จนถึงอนุมัติออกเลขที่ใบรับรอง",
    badge: "เช็กสถานะ",
    ctaLabel: "ตรวจสอบสถานะคำขอ",
    href: CONTACT_INFO.accPharmUrl,
    steps: [
      "ระบุเลขที่คำขอ (เช่น REQ-2569-0142) หรือเลขที่ใบอนุญาต ขย.5",
      "ดู Timeline ความคืบหน้าทุกขั้นตอน (ยื่นคำขอ → มอบหมายผู้ตรวจ → ตรวจประเมิน → คณะกรรมการ)",
      "ตรวจสอบรายการเอกสารที่ต้องแก้ไขเพิ่มเติม (หากมี) พร้อมกำหนดวันส่งกลับ",
    ],
  },
  {
    id: "complaint",
    title: "รับเรื่องร้องเรียน",
    subtitle: "ช่องทางแจ้งเบาะแสหรือข้อร้องเรียนด้านมาตรฐานร้านยาคุณภาพ",
    description:
      "ประชาชน เภสัชกร หรือหน่วยงานสามารถส่งข้อร้องเรียนเกี่ยวกับการให้บริการหรือการไม่ปฏิบัติตามมาตรฐานร้านยาคุณภาพ เพื่อเข้าสู่กระบวนการตรวจสอบของ สรร.",
    badge: "คุ้มครองผู้บริโภค",
    ctaLabel: "แจ้งเรื่องร้องเรียน",
    href: `${PAPC_BASE}/index.php?option=contact&subpage=contactus`,
    steps: [
      "ระบุชื่อร้านยาหรือสถานที่ตั้งและรายละเอียดเหตุการณ์ที่พบ",
      "แนบหลักฐานประกอบ (ถ้ามี) และระบุช่องทางติดต่อกลับเพื่อรับทราบความคืบหน้า",
      "สำนักงานฯ รับเรื่องและส่งต่อคณะทำงานแสวงหาข้อเท็จจริงตามขั้นตอนมาตรฐาน",
    ],
  },
];

// รายการจริงจาก https://papc.pharmacycouncil.org/
export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: "a1",
    docNo: "ประกาศ ที่ 92/2569",
    title: "ประกาศสภาเภสัชกรรม ที่ 92/2569 เรื่องรับรองร้านยาคุณภาพ กรณีการต่ออายุร้านยาคุณภาพ",
    category: "ประกาศรับรองร้านยาคุณภาพ",
    date: "2569",
    fileSize: "เอกสารประกาศ",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4236&catid=50`,
    isNew: true,
  },
  {
    id: "a2",
    docNo: "ประกาศ ที่ 91/2569",
    title: "ประกาศสภาเภสัชกรรม ที่ 91/2569 เรื่องรับรองร้านยาคุณภาพ กรณีการรับรอง",
    category: "ประกาศรับรองร้านยาคุณภาพ",
    date: "2569",
    fileSize: "เอกสารประกาศ",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4237&catid=50`,
    isNew: true,
  },
  {
    id: "a3",
    docNo: "ประกาศ ที่ 86/2569",
    title: "ประกาศสภาเภสัชกรรม ที่ 86/2569 เรื่องรับรองร้านยาคุณภาพ กรณีต่ออายุการรับรอง",
    category: "ประกาศรับรองร้านยาคุณภาพ",
    date: "2569",
    fileSize: "เอกสารประกาศ",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4215&catid=50`,
    isNew: true,
  },
  {
    id: "a4",
    docNo: "ประกาศ ที่ 85/2569",
    title: "ประกาศสภาเภสัชกรรม ที่ 85/2569 เรื่องรับรองร้านยาคุณภาพ กรณีการรับรอง",
    category: "ประกาศรับรองร้านยาคุณภาพ",
    date: "2569",
    fileSize: "เอกสารประกาศ",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4216&catid=50`,
  },
  {
    id: "a5",
    docNo: "ประกาศ ที่ 47/2569",
    title: "ประกาศสภาเภสัชกรรม ที่ 47/2569 เรื่องมาตรฐานการประกอบวิชาชีพเภสัชกรรมในร้านยาคุณภาพ",
    category: "ระเบียบและหลักเกณฑ์",
    date: "2569",
    fileSize: "มาตรฐานวิชาชีพ",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4142&catid=50`,
    isNew: true,
  },
  {
    id: "a6",
    docNo: "ระเบียบ สรร.",
    title: "ระเบียบการเพิกถอนร้านยาคุณภาพก่อนหมดอายุการรับรอง",
    category: "ระเบียบและหลักเกณฑ์",
    date: "2569",
    fileSize: "ระเบียบสำนักงาน",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4238&catid=51`,
  },
  {
    id: "a7",
    docNo: "หลักเกณฑ์ สรร.",
    title: "หลักเกณฑ์และเงื่อนไขการขอรับรองร้านยาคุณภาพ และแนวทางดำเนินการขอประเมินร้าน",
    category: "ระเบียบและหลักเกณฑ์",
    date: "ฉบับปัจจุบัน",
    fileSize: "หลักเกณฑ์",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=3594&catid=51`,
  },
  {
    id: "a8",
    docNo: "ประกาศ สธ. GPP",
    title: "ประกาศกระทรวงสาธารณสุข เรื่องการกำหนดเกี่ยวกับสถานที่ อุปกรณ์ และวิธีปฏิบัติทางเภสัชกรรมชุมชน (GPP)",
    category: "ระเบียบและหลักเกณฑ์",
    date: "ราชกิจจานุเบกษา",
    fileSize: "PDF",
    url: `${PAPC_BASE}/share/file/file_1722.ประกาศสธGPPลงราชกิจจาฯ(5พย57).pdf`,
  },
  {
    id: "a9",
    docNo: "แบบประเมิน / ค่าธรรมเนียม",
    title: "กำหนดแบบประเมินร้านยาคุณภาพ และอัตราค่าธรรมเนียมการขอรับรองร้านยาคุณภาพ",
    category: "คู่มือและแบบฟอร์ม",
    date: "ฉบับปัจจุบัน",
    fileSize: "แบบฟอร์ม",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=3596&catid=51`,
  },
  {
    id: "a10",
    docNo: "แบบ ขย.10 – ขย.13",
    title: "แบบฟอร์มบัญชีการขายยา (ขย.10, ขย.11, ขย.12, ขย.13) และประกาศ อย. เรื่องรายการยาอันตราย",
    category: "คู่มือและแบบฟอร์ม",
    date: "อย. / สรร.",
    fileSize: "PDF",
    url: `${PAPC_BASE}/share/file/file_1724.รายการยาอันตรายที่ต้องทำบัญชี.PDF`,
  },
  {
    id: "a11",
    docNo: "ประกาศ อย.",
    title: "ประกาศสำนักงานคณะกรรมการอาหารและยา เรื่อง รายการยาที่ต้องรายงานต่อสำนักงานคณะกรรมการอาหารและยา",
    category: "คู่มือและแบบฟอร์ม",
    date: "อย.",
    fileSize: "PDF",
    url: `${PAPC_BASE}/share/file/file_1723.รายการยาที่ต้องทำรายงาน.PDF`,
  },
  {
    id: "a12",
    docNo: "ส.ร.ร. 01",
    title: "ส.ร.ร. 01 ใบแสดงเจตจำนงเพื่อการรับรองคุณภาพร้านยา",
    category: "แบบฟอร์มสำนักงานฯ",
    date: "ฉบับปัจจุบัน",
    fileSize: "หน้าดาวน์โหลดสำนักงานฯ",
    url: PAPC_DOWNLOAD_URL,
    linkKind: "index",
  },
  {
    id: "a13",
    docNo: "ส.ร.ร. 02",
    title: "ส.ร.ร. 02 แบบให้ข้อมูลและประเมินตนเองตามมาตรฐานร้านยา",
    category: "แบบฟอร์มสำนักงานฯ",
    date: "ฉบับปัจจุบัน",
    fileSize: "DOCX",
    url: "https://pharmacycouncil.org/pharmacycouncil/templates/pa/files/PA-FormSRR-02.docx",
  },
  {
    id: "a14",
    docNo: "ส.ร.ร. 06",
    title: "ส.ร.ร. 06 ใบแสดงเจตจำนงขอรับการต่ออายุการรับรองคุณภาพร้านยาและแบบประเมินตนเอง",
    category: "แบบฟอร์มสำนักงานฯ",
    date: "ฉบับปัจจุบัน",
    fileSize: "DOC",
    url: "https://pharmacycouncil.org/pharmacycouncil/templates/pa/files/PA-FormSRR-06.doc",
  },
  {
    id: "a15",
    docNo: "ส.ร.ร. 07",
    title: "ส.ร.ร. 07 ใบแสดงเจตจำนงขอรับการต่ออายุการรับรองคุณภาพร้านยา",
    category: "แบบฟอร์มสำนักงานฯ",
    date: "ฉบับปัจจุบัน",
    fileSize: "DOC",
    url: "https://pharmacycouncil.org/pharmacycouncil/templates/pa/files/PA-FormSRR-07.doc",
  },
];

export const CONFERENCES: ConferenceItem[] = [
  {
    id: "c1",
    title: "วันร้านยาคุณภาพ QUALITY PHARMACY DAY 2026",
    day: "2569",
    month: "ประจำปี",
    date: "ประจำปี พ.ศ. 2569",
    format: "Hybrid",
    cpeCredits: "หน่วยกิต CPE",
    status: "เปิดรับสมัคร",
    audience: "เภสัชกรร้านยาคุณภาพและผู้สนใจทั่วไป",
    image: "/images/highlight/highlight1.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4239&catid=81`,
  },
  {
    id: "c2",
    title: "การอบรมหนังสือรับรองผู้มีหน้าที่ปฏิบัติการในร้านยา (รอบที่ 130)",
    day: "130",
    month: "รอบที่",
    date: "ระยะเวลา 6 ชม.",
    format: "Online (Zoom)",
    cpeCredits: "6.0 หน่วยกิต CPE",
    status: "เปิดรับสมัคร",
    audience: "เภสัชกรผู้มีหน้าที่ปฏิบัติการในร้านยา",
    image: "/images/highlight/highlight2.png",
    url: `${PAPC_BASE}/index.php?option=training&subpage=training_detail&id=1&round=130`,
  },
  {
    id: "c3",
    title: "หัวข้อการอบรมและการสมัครหลักสูตรพัฒนาคุณภาพร้านยาทั้งหมด",
    day: "2569",
    month: "ตลอดปี",
    date: "ตลอดปี พ.ศ. 2569",
    format: "Hybrid",
    cpeCredits: "ตามหลักสูตร",
    status: "เปิดรับสมัคร",
    audience: "เภสัชกรชุมชนและผู้ตรวจประเมินร้านยาคุณภาพ",
    image: "/images/highlight/highlight3.png",
    url: `${PAPC_BASE}/index.php?option=training&subpage=training`,
  },
];

// 6 กล่องข่าวประชาสัมพันธ์และองค์ความรู้จาก https://papc.pharmacycouncil.org/
export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "n1",
    group: "ข่าวและประกาศ",
    title: "วันร้านยาคุณภาพ QUALITY PHARMACY DAY 2026",
    excerpt:
      "เชิญชวนเภสัชกรร้านยาคุณภาพและผู้สนใจร่วมกิจกรรมวันร้านยาคุณภาพ ประจำปี 2569 แลกเปลี่ยนเรียนรู้มาตรฐานบริการเภสัชกรรมชุมชน",
    content:
      "สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม จัดกิจกรรมวันร้านยาคุณภาพ QUALITY PHARMACY DAY 2026 เพื่อเผยแพร่บทบาทของร้านยาคุณภาพในการดูแลสุขภาพประชาชน และอัปเดตแนวทางการรับรองมาตรฐานร้านยาคุณภาพประจำปี",
    category: "กิจกรรมเด่น",
    date: "ปี 2569",
    accent: "from-emerald-600 to-teal-700",
    image: "/images/highlight/highlight1.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4239&catid=81`,
  },
  {
    id: "n2",
    group: "ข่าวและประกาศ",
    title: "ประกาศสภาเภสัชกรรม ที่ 47/2569 เรื่องมาตรฐานการประกอบวิชาชีพเภสัชกรรมในร้านยาคุณภาพ",
    excerpt:
      "ประกาศมาตรฐานการประกอบวิชาชีพเภสัชกรรมในร้านยาคุณภาพฉบับล่าสุด เพื่อใช้เป็นแนวทางในการประเมินรับรองและต่ออายุร้านยาคุณภาพ",
    content:
      "สภาเภสัชกรรมออกประกาศ ที่ 47/2569 เรื่องมาตรฐานการประกอบวิชาชีพเภสัชกรรมในร้านยาคุณภาพ เพื่อให้ร้านยาและผู้ตรวจประเมินใช้เป็นกรอบมาตรฐานเดียวกันทั่วประเทศ สามารถอ่านรายละเอียดฉบับเต็มได้จากหน้าประกาศสำนักงานฯ",
    category: "ประกาศสำคัญ",
    date: "ปี 2569",
    accent: "from-teal-600 to-cyan-700",
    image: "/images/highlight/highlight2.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=4142&catid=50`,
  },
  {
    id: "n3",
    group: "บทความวิชาการ",
    title: "แนวทางการปฏิบัติ GPP สำหรับผู้มีหน้าที่ปฏิบัติการในร้านยา",
    excerpt:
      "สื่อองค์ความรู้และแนวทางการปฏิบัติตามหลักวิธีปฏิบัติทางเภสัชกรรมชุมชน (GPP) โดย ภก.ทรงศักดิ์ วิมลกิตติพงศ์",
    content:
      "สรุปแนวทางการปฏิบัติตามหลักวิธีปฏิบัติทางเภสัชกรรมชุมชน (GPP) สำหรับเภสัชกรผู้มีหน้าที่ปฏิบัติการในร้านยา ครอบคลุมด้านสถานที่ อุปกรณ์ บุคลากร การควบคุมคุณภาพยา และงานบริการเภสัชกรรม",
    category: "องค์ความรู้ GPP",
    date: "บทความวิชาการ",
    accent: "from-emerald-700 to-lime-700",
    image: "/images/highlight/highlight3.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2696&catid=52`,
  },
  {
    id: "n4",
    group: "บทความวิชาการ",
    title: "กฎหมายและจรรยาบรรณ สำหรับผู้มีหน้าที่ปฏิบัติการในร้านยา",
    excerpt:
      "สาระสำคัญด้านกฎหมายยาและจรรยาบรรณวิชาชีพสำหรับเภสัชกรประจำร้านยา โดย รศ.(พิเศษ)ภก.กิตติ พิทักษ์นิตินันท์",
    content:
      "รวมประเด็นกฎหมายยา พระราชบัญญัติยา พ.ศ. 2510 และจรรยาบรรณแห่งวิชาชีพเภสัชกรรมที่ผู้มีหน้าที่ปฏิบัติการในร้านยาต้องยึดถือปฏิบัติอย่างเคร่งครัด",
    category: "กฎหมายและจรรยาบรรณ",
    date: "บทความวิชาการ",
    accent: "from-sky-600 to-blue-700",
    image: "/images/highlight/highlight4.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2695&catid=52`,
  },
  {
    id: "n5",
    group: "บทความวิชาการ",
    title: "ทิศทางของร้านยาคุณภาพเข้าสู่ระบบหลักประกันสุขภาพแห่งชาติ",
    excerpt:
      "แนวทางการเชื่อมโยงร้านยาคุณภาพและผู้มีหน้าที่ปฏิบัติการในร้านยาเข้าสู่ระบบหลักประกันสุขภาพแห่งชาติเพื่อดูแลประชาชนใกล้บ้าน",
    content:
      "บทวิเคราะห์ทิศทางและบทบาทของร้านยาคุณภาพในการให้บริการร่วมกับระบบหลักประกันสุขภาพแห่งชาติ (สปสช.) รวมถึงการเก็บประวัติผู้ป่วยและการติดตามดูแลการใช้ยาต่อเนื่อง",
    category: "ระบบสุขภาพ",
    date: "บทความวิชาการ",
    accent: "from-amber-600 to-orange-700",
    image: "/images/about/about.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2081&catid=52`,
  },
  {
    id: "n6",
    group: "ข่าวและประกาศ",
    title: "เอกสารแจ้งการประมวลผลข้อมูลส่วนบุคคล (Privacy Notice) ของ สรร.",
    excerpt:
      "ประกาศนโยบายความเป็นส่วนตัว นโยบายคุกกี้ และแบบคำร้องขอใช้สิทธิของเจ้าของข้อมูลสำหรับผู้รับบริการสำนักงานรับรองคุณภาพร้านยา",
    content:
      "สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม เผยแพร่เอกสารแจ้งการประมวลผลข้อมูลส่วนบุคคล (Privacy Notice) นโยบายคุกกี้ และช่องทางยื่นแบบคำร้องขอใช้สิทธิของเจ้าของข้อมูลตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)",
    category: "นโยบาย PDPA",
    date: "ประกาศสำนักงาน",
    accent: "from-indigo-600 to-emerald-700",
    image: "/images/location/location1.png",
    url: `${PAPC_BASE}/index.php?subpage=content_detail&view=detail&itemid=2790&catid=52`,
  },
];
