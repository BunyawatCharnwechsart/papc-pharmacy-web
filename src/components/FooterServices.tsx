"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTACT_INFO } from "@/data/mockData";
import styles from "./Footer.module.css";

/** Service links: always open from 641px, collapsed behind a + button on phones. */
export function FooterServices() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={styles.services} aria-labelledby="footer-services">
      <div className={styles.servicesHead}>
        <h2 id="footer-services" className={styles.subheading}>
          บริการของสำนักงาน
        </h2>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="footer-service-list"
          aria-label="บริการของสำนักงาน"
          onClick={() => setOpen((value) => !value)}
        >
          <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
      </div>
      <ul id="footer-service-list" className={styles.serviceList} data-open={open}>
        {CONTACT_INFO.relatedLinks.map((link) => (
          <li key={link.label}>
            {link.external ? (
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                {link.label}
                <span className="sr-only"> (เปิดในแท็บใหม่)</span>
              </a>
            ) : (
              <Link href={link.href} className={styles.link}>
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
