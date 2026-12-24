import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { NewsList } from "@/components/NewsList";

export const metadata: Metadata = {
  title: "ข่าวสารและองค์ความรู้ | สำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม",
};

export default function NewsPage() {
  return (
    <>
      <PageHero title="ข่าวสาร" subtitle="ข่าวประชาสัมพันธ์และองค์ความรู้จากสำนักงานรับรองคุณภาพร้านยา" />
      <NewsList />
    </>
  );
}
