/** ตัวเลือกสมมติ รอรายการจริงจากฐานข้อมูลระบบเดิม (LocationGroup, LocationChain, LocationType) */
export const CHAIN_GROUP = "chain";

export const SHOP_GROUPS = [
  { value: "single", label: "ร้านยาเดี่ยว (ตัวอย่าง)" },
  { value: CHAIN_GROUP, label: "ร้านยาที่มีสาขาหรือเครือ (ตัวอย่าง)" },
  { value: "other", label: "กลุ่มอื่น (ตัวอย่าง)" },
];

export const SHOP_CHAINS = [
  { value: "chain-a", label: "เครือตัวอย่าง ก" },
  { value: "chain-b", label: "เครือตัวอย่าง ข" },
];

export const SHOP_TYPES = ["ประเภทตัวอย่าง 1", "ประเภทตัวอย่าง 2", "ประเภทตัวอย่าง 3"];
