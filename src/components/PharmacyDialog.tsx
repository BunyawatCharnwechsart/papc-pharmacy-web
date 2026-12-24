"use client";

import { useEffect, useRef } from "react";
import { ExternalLink, MapPin, X } from "lucide-react";
import styles from "./PharmacyDialog.module.css";

export interface Pharmacy {
  name: string;
  address: string;
  province: string;
  lat?: number;
  lng?: number;
  phones?: string[];
}

/** Name and address, not coordinates: Google Maps then opens the shop's own page instead of a bare pin. */
export function pharmacyMapUrl({ name, address }: Pharmacy): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${address}`)}`;
}

/** "lat,lng", or null when missing or outside Thailand (some source records have wrong coordinates). */
function pharmacyCoords({ lat, lng }: Pharmacy): string | null {
  if (lat === undefined || lng === undefined) return null;
  return lat > 5.5 && lat < 20.6 && lng > 97.2 && lng < 105.8 ? `${lat},${lng}` : null;
}

/** Mount to open. The dialog closes itself first, so the browser returns focus to the list, then `onClose` runs. */
export function PharmacyDialog({
  pharmacy,
  region,
  onClose,
}: {
  pharmacy: Pharmacy;
  region: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const coords = pharmacyCoords(pharmacy);
  const phones = pharmacy.phones ?? [];

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="pharmacy-dialog-name"
      onClose={onClose}
      onClick={(e) => {
        // The content fills the dialog box, so a click on the dialog itself is on the backdrop
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h2 id="pharmacy-dialog-name" className="min-w-0 pt-1.5 text-xl leading-snug font-semibold text-[#111827] sm:text-2xl">
            {pharmacy.name}
          </h2>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="ปิดหน้าต่าง"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-2xl bg-[#f3f4f6] text-[#111827] hover:bg-[#e5e7eb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 text-[15px] leading-relaxed">
          <dt className="text-[#6b7280]">ที่อยู่</dt>
          <dd className="text-[#1f2937]">{pharmacy.address}</dd>
          <dt className="text-[#6b7280]">จังหวัด</dt>
          <dd className="text-[#1f2937]">{pharmacy.province}</dd>
          <dt className="text-[#6b7280]">ภาค</dt>
          <dd className="text-[#1f2937]">{region}</dd>
          <dt className="text-[#6b7280]">เบอร์โทร</dt>
          <dd className="flex flex-wrap gap-x-4 text-[#1f2937]">
            {phones.length === 0 ? (
              <span className="text-[#6b7280]">ไม่พบข้อมูลติดต่อ</span>
            ) : (
              phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                  className="font-medium text-[#737300] underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300]"
                >
                  {phone}
                </a>
              ))
            )}
          </dd>
        </dl>

        {coords ? (
          <iframe
            src={`https://www.google.com/maps?q=${coords}&z=16&hl=th&output=embed`}
            title={`แผนที่ร้าน ${pharmacy.name}`}
            className="mt-5 h-56 w-full rounded-2xl border border-[#e5e7eb] bg-[#f5f5e8] sm:h-72"
          />
        ) : (
          <p className="mt-5 flex items-center gap-2 rounded-2xl bg-[#f9f9f9] p-4 text-sm text-[#6b7280]">
            <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
            ไม่มีพิกัดของร้านนี้ในระบบ ค้นหาจากชื่อและที่อยู่ใน Google Maps ได้
          </p>
        )}

        <a
          href={pharmacyMapUrl(pharmacy)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#737300] bg-[#737300] px-6 text-sm font-semibold text-white transition hover:bg-white hover:text-[#737300] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#737300] sm:w-auto"
        >
          เปิดใน Google Maps
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">(เปิดในแท็บใหม่)</span>
        </a>
      </div>
    </dialog>
  );
}
