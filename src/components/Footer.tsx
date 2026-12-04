import Link from "next/link";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import {
  CONTACT_INFO,
  type CouncilChannelId,
  type FooterLinkItem,
} from "@/data/mockData";

function SocialIcon({ id }: { id: CouncilChannelId }) {
  const cls = "h-4 w-4 sm:h-[18px] sm:w-[18px]";
  switch (id) {
    case "website":
      return <Globe className={cls} aria-hidden="true" />;
    case "email":
      return <Mail className={cls} aria-hidden="true" />;
    case "map":
      return <MapPin className={cls} aria-hidden="true" />;
    case "phone":
      return <Phone className={cls} aria-hidden="true" />;
    case "facebook":
      return (
        <svg className={`${cls} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.6c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
        </svg>
      );
    case "line":
      return (
        <svg className={`${cls} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19.9 10.6c0-4-4-7.2-8.9-7.2S2.1 6.6 2.1 10.6c0 3.6 3.2 6.5 7.4 7.1.3.1.7.2.8.5.1.2.1.6 0 .9l-.2 1.1c0 .3-.2 1.1 1 .6 1.2-.5 6.4-3.8 8.7-6.5.8-.9 1.1-2.2 1.1-3.7Zm-11.5 2H6.5c-.3 0-.6-.3-.6-.6V8.6c0-.3.3-.6.6-.6s.6.3.6.6v2.8h1.3c.3 0 .6.3.6.6s-.3.6-.6.6Zm2.2-.6c0 .3-.3.6-.6.6s-.6-.3-.6-.6V8.6c0-.3.3-.6.6-.6s.6.3.6.6V12Zm4.2 0c0 .3-.2.5-.5.6h-.2c-.2 0-.4-.1-.5-.3l-1.5-2.1V12c0 .3-.3.6-.6.6s-.6-.3-.6-.6V8.6c0-.3.2-.5.5-.6h.2c.2 0 .4.1.5.3l1.5 2.1V8.6c0-.3.3-.6.6-.6s.6.3.6.6V12Zm3.1-2.2c.3 0 .6.3.6.6s-.3.6-.6.6h-1.3v.5h1.3c.3 0 .6.3.6.6s-.3.6-.6.6h-1.9c-.3 0-.6-.3-.6-.6V8.6c0-.3.3-.6.6-.6h1.9c.3 0 .6.3.6.6s-.3.6-.6.6h-1.3v.6h1.3Z" />
        </svg>
      );
    case "tiktok":
      return (
        <svg className={`${cls} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.6 5.8c-.9-.6-1.5-1.6-1.7-2.8h-2.7v12.1c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5c.3 0 .5 0 .8.1V9.9c-.3 0-.5-.1-.8-.1-2.9 0-5.2 2.3-5.2 5.2s2.3 5.2 5.2 5.2 5.2-2.3 5.2-5.2V8.9c1.1.8 2.4 1.3 3.9 1.3V7.5c-.8 0-1.6-.3-2.2-.7v-1Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg className={`${cls} fill-current`} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8ZM10 15.1V8.9l5.2 3.1-5.2 3.1Z" />
        </svg>
      );
  }
}

function FooterLinkRow({ item }: { item: FooterLinkItem }) {
  const content = (
    <span className="inline-flex flex-wrap items-baseline gap-x-1.5 text-[15px] leading-snug">
      <span className="font-semibold text-[#1e293b] transition group-hover:text-[#737300]">
        {item.label}
      </span>
      <span className="text-sm text-[#64748b] transition group-hover:text-[#454500]">
        {item.description}
      </span>
    </span>
  );

  const linkClass =
    "group block rounded-md py-1 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]";

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={item.href} className={linkClass}>
      {content}
    </Link>
  );
}

export function Footer() {
  return (
    <footer id="contact" className="border-t border-[#c9cc9c] bg-[#f9f9f9] text-[#334155]">
      <div className="mx-auto w-full px-3 py-12 sm:px-[30px] min-[1441px]:w-[90%] min-[1441px]:max-w-[1536px] min-[1441px]:px-5">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          {/* Left column: Contact info + 8 Council social channels */}
          <div>
            <h2 className="mb-6 text-[19.2px] font-bold leading-normal text-[#1e293b] sm:text-[25.6px] md:text-[32px]">
              ติดต่อสำนักงานรับรองร้านยาคุณภาพ
            </h2>

            <p className="text-[14.7px] leading-[1.6] text-[#475569] sm:text-[15px]">
              {CONTACT_INFO.officeName} {CONTACT_INFO.addressLine1}{" "}
              {CONTACT_INFO.addressLine2}
            </p>

            <div className="mt-4 space-y-3 text-[15px] text-[#334155]">
              <p>
                <span className="font-semibold text-[#1e293b]">โทรศัพท์ :</span>{" "}
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="transition hover:text-[#737300] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                >
                  {CONTACT_INFO.phone}
                </a>
              </p>
              <p>
                <span className="font-semibold text-[#1e293b]">โทรสาร :</span>{" "}
                <span>{CONTACT_INFO.fax}</span>
              </p>
              <p>
                <span className="font-semibold text-[#1e293b]">Email :</span>{" "}
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="transition hover:text-[#737300] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                >
                  {CONTACT_INFO.email}
                </a>
              </p>
            </div>

            <div className="mt-8">
              <h3 className="mb-5 text-base font-bold text-[#1e293b] sm:text-lg sm:font-semibold">
                ช่องทางการติดต่อสภาเภสัชกรรม
              </h3>
              <div className="flex flex-wrap items-center gap-3 max-sm:flex-nowrap max-sm:justify-between max-sm:gap-0">
                {CONTACT_INFO.councilChannels.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={channel.label}
                    title={channel.label}
                    className="inline-flex size-[38px] shrink-0 items-center justify-center rounded-full bg-[#737300] text-white shadow-xs transition hover:bg-[#5a5a00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] max-sm:size-10"
                  >
                    <SocialIcon id={channel.id} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right column: Related links + Policy & PDPA in 2-column directory layout */}
          <div>
            <div>
              <h3 className="mb-5 text-base font-bold text-[#1e293b] sm:text-lg sm:font-semibold">
                ลิงก์ที่เกี่ยวข้อง
              </h3>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {CONTACT_INFO.relatedLinks.map((item) => (
                  <li key={item.label}>
                    <FooterLinkRow item={item} />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-[#e5e7eb] pt-6">
              <h3 className="mb-5 text-base font-bold text-[#1e293b] sm:text-lg sm:font-semibold">
                นโยบายและข้อมูลส่วนบุคคล
              </h3>
              <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
                {CONTACT_INFO.policyLinks.map((item) => (
                  <li key={item.label}>
                    <FooterLinkRow item={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom full-width solid olive bar */}
      <div className="w-full bg-[#737300] px-3 py-3.5 text-center text-[15.2px] font-normal text-white/95 sm:px-8 sm:py-5 sm:text-sm">
        {CONTACT_INFO.copyrightText}
      </div>
    </footer>
  );
}
