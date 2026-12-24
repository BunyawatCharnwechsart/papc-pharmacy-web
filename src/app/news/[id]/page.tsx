import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { NEWS_ITEMS } from "@/data/mockData";

export function generateStaticParams() {
  return NEWS_ITEMS.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const news = NEWS_ITEMS.find((n) => n.id === id);
  return { title: news ? `${news.title} | สำนักงานรับรองคุณภาพร้านยา` : "ไม่พบข่าว" };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const news = NEWS_ITEMS.find((n) => n.id === id);
  if (!news) notFound();

  return (
    <article>
      <PageHero title={news.title} subtitle={`${news.category} · ${news.date}`} />
      <div className="bg-[#f7f7f0]">
        <div className="mx-auto w-full px-3 py-10 sm:px-[30px] sm:py-14 min-[1441px]:max-w-[1920px] min-[1441px]:px-20!">
          <Link
            href="/news"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#454500] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            กลับหน้าข่าวสาร
          </Link>
          <div className="mt-3 rounded-2xl border border-[#ddd9cf] bg-white p-5 sm:p-8">
            <p className="font-medium text-[#2f2f26]">{news.excerpt}</p>
            <p className="mt-6 leading-relaxed text-[#5a5a4c]">{news.content}</p>
            <div className="mt-8 flex justify-end border-t border-[#ddd9cf] pt-4">
              <a
                href={news.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-[#cbc7b9] px-5 text-[15px] text-[#5a5a4c] transition hover:border-[#737300] hover:text-[#454500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
              >
                เปิดต้นฉบับ
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
