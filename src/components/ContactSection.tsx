"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckCircle2, Mail, Phone, User, type LucideIcon } from "lucide-react";
import { CONTACT_INFO } from "@/data/mockData";

const CARD = "rounded-3xl border border-[#b8bc94]/70 bg-white p-6 shadow-sm min-[641px]:p-8";
const CARD_HEADING = "text-xl font-semibold text-[#1f2937] min-[641px]:text-2xl";
const CONTROL =
  "block w-full rounded-xl border border-[#e5e7eb] bg-white px-3 py-2 text-[0.82rem] text-[#1f2937] transition placeholder:text-[#656c79] focus-visible:border-[#8a8a00] focus-visible:shadow-[0_0_0_4px_#8a8a0040] focus-visible:outline-none min-[641px]:text-[0.95rem] min-[1441px]:text-base";
const TEXT_LINK = "hover:text-[#737300] hover:underline";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: LucideIcon;
}

/** The label is shown as the placeholder (as on the reference) and kept for screen readers. */
function Field({ label, icon: Icon, ...input }: FieldProps) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      {Icon && (
        <Icon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-[#656c79]"
        />
      )}
      <input
        required
        placeholder={`${label} *`}
        className={`${CONTROL} h-11 min-[641px]:h-12 ${Icon ? "pl-11" : ""}`}
        {...input}
      />
    </label>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div role="status" className="rounded-2xl border border-[#b8bc94]/70 bg-[#f5f5f5] p-6 text-center">
        <CheckCircle2 aria-hidden="true" className="mx-auto size-10 text-[#737300]" />
        <p className="mt-3 font-semibold text-[#1f2937]">ส่งข้อความเรียบร้อยแล้ว (Prototype Demo)</p>
        <p className="mt-1 text-sm text-[#4b5563]">ขอบคุณที่ติดต่อสำนักงานรับรองคุณภาพร้านยา สภาเภสัชกรรม</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-xl bg-[#737300] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#5f5f00] focus-visible:shadow-[0_0_0_4px_#8a8a0040] focus-visible:outline-none"
        >
          ส่งข้อความอีกครั้ง
        </button>
      </div>
    );
  }

  return (
    <form
      aria-labelledby="contact-form-heading"
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <Field label="ชื่อ-นามสกุล" icon={User} type="text" name="name" autoComplete="name" maxLength={120} />
      <div className="grid grid-cols-1 gap-4 min-[641px]:grid-cols-2">
        <Field label="เบอร์โทรศัพท์" icon={Phone} type="tel" name="phone" autoComplete="tel" maxLength={30} />
        <Field label="อีเมล" icon={Mail} type="email" name="email" autoComplete="email" maxLength={200} />
      </div>
      <Field label="หัวข้อที่ต้องการติดต่อ" type="text" name="subject" maxLength={200} />
      <label className="block">
        <span className="sr-only">รายละเอียดที่ต้องการติดต่อ</span>
        <textarea
          required
          name="message"
          rows={5}
          maxLength={5000}
          placeholder="รายละเอียดที่ต้องการติดต่อ หรือเลขที่ใบอนุญาต ขย.5 (ถ้ามี) *"
          className={`${CONTROL} min-h-36`}
        />
      </label>
      <button
        type="submit"
        className="h-11 w-full rounded-xl bg-linear-to-r from-[#c5c178] to-[#737300] px-4 text-[0.9375rem] font-semibold text-white transition hover:from-[#8a8a00] focus-visible:shadow-[0_0_0_4px_#8a8a0040] focus-visible:outline-none min-[641px]:h-12 min-[641px]:text-base"
      >
        ส่งข้อความ
      </button>
    </form>
  );
}

function Detail({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap gap-x-2">
      <dt className="font-semibold text-[#737300]">{term} :</dt>
      <dd className="min-w-0 wrap-anywhere text-[#1f2937]">{children}</dd>
    </div>
  );
}

interface ChannelTileProps {
  icon: LucideIcon;
  title: string;
  href: string;
  children: React.ReactNode;
}

function ChannelTile({ icon: Icon, title, href, children }: ChannelTileProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-[#b8bc94]/70 bg-[#f5f5f5] px-5 py-4">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#737300]">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[0.95rem] font-semibold text-[#1f2937] min-[641px]:text-base">{title}</h3>
        <p className="mt-0.5 text-[0.8125rem] wrap-anywhere text-[#4b5563] min-[641px]:text-sm">
          <a href={href} className={TEXT_LINK}>
            {children}
          </a>
        </p>
      </div>
    </div>
  );
}

/** Contact page body. Layout follows web.pharmacycouncil.org/contact; the details are the office's own. */
export function ContactSection() {
  const mailHref = `mailto:${CONTACT_INFO.email}`;
  const [mailUser, mailDomain] = CONTACT_INFO.email.split("@");

  return (
    <section className="mx-auto w-full space-y-8 px-3 py-10 min-[641px]:px-[30px] min-[641px]:py-14 min-[1441px]:max-w-[1920px] min-[1441px]:px-20">
      <div className="grid grid-cols-1 items-stretch gap-8 min-[1025px]:grid-cols-[3fr_2fr]">
        <div className={CARD}>
          <h2 id="contact-form-heading" className={CARD_HEADING}>
            แบบฟอร์มติดต่อสอบถาม
          </h2>
          <p className="mt-1 mb-6 text-sm text-[#4b5563]">
            เจ้าหน้าที่จะตรวจสอบและติดต่อกลับตามช่องทางที่ท่านระบุไว้
          </p>
          <ContactForm />
        </div>

        <aside
          className={`${CARD} flex flex-col gap-6 min-[641px]:max-[1024px]:grid min-[641px]:max-[1024px]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] min-[641px]:max-[1024px]:items-center min-[641px]:max-[1024px]:gap-8`}
        >
          <div>
            <h2 className={CARD_HEADING}>{CONTACT_INFO.officeNameShort}</h2>
            <p className="mt-1 text-sm text-[#4b5563]">{CONTACT_INFO.officeNameEn}</p>
            <p className="mt-3 text-[0.95rem] leading-7 text-[#4b5563] min-[641px]:text-base min-[641px]:leading-7">
              {CONTACT_INFO.addressLine1}
              <br />
              {CONTACT_INFO.addressLine2}
            </p>
            <dl className="mt-4 space-y-1.5 text-sm">
              <Detail term="โทรศัพท์">
                <a href={CONTACT_INFO.phoneHref} className={TEXT_LINK}>
                  {CONTACT_INFO.phone}
                </a>
              </Detail>
              <Detail term="โทรสาร">{CONTACT_INFO.fax}</Detail>
              <Detail term="อีเมล">
                <a href={mailHref} className={TEXT_LINK}>
                  {CONTACT_INFO.email}
                </a>
              </Detail>
              <Detail term="เวลาทำการ">{CONTACT_INFO.hours}</Detail>
            </dl>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-[#737300]">
              <Link href="/about" className="hover:underline">
                เกี่ยวกับสำนักงานฯ
              </Link>
              <Link href="/payment" className="hover:underline">
                แจ้งชำระเงิน
              </Link>
            </p>
          </div>

          <div className="mt-auto space-y-3 min-[641px]:max-[1024px]:mt-0">
            <ChannelTile
              icon={Phone}
              title="เบอร์โทรศัพท์"
              href={CONTACT_INFO.phoneHref}
            >
              {CONTACT_INFO.phone.replace(" (คู่สายอัตโนมัติ)", "")}
            </ChannelTile>
            <ChannelTile icon={Mail} title="อีเมล" href={mailHref}>
              {/* In a narrow tile the address may wrap, but only after the @ */}
              {mailUser}@<wbr />
              {mailDomain}
            </ChannelTile>
          </div>
        </aside>
      </div>

      <iframe
        src={CONTACT_INFO.mapEmbedUrl}
        title="แผนที่ตั้งสำนักงานรับรองคุณภาพร้านยา อาคารมหิตลาธิเบศร กระทรวงสาธารณสุข"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="aspect-4/3 w-full rounded-3xl border border-[#b8bc94]/70 bg-[#f5f5f5] shadow-sm min-[641px]:aspect-21/9"
      />
    </section>
  );
}
