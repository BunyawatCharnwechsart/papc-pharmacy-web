import { Fragment } from "react";
import { Globe, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { CONTACT_INFO, type CouncilChannelId } from "@/data/mockData";
import { FooterServices } from "./FooterServices";
import styles from "./Footer.module.css";

const CHANNEL_ICONS: Partial<Record<CouncilChannelId, LucideIcon>> = {
  website: Globe,
  email: Mail,
  map: MapPin,
  phone: Phone,
};

/** Wraps Thai text only at its spaces; browsers otherwise break inside names. */
function Phrases({ text }: { text: string }) {
  return text.split(" ").map((phrase, index) => (
    <Fragment key={index}>
      {index > 0 && " "}
      <span className={styles.phrase}>{phrase}</span>
    </Fragment>
  ));
}

export function Footer() {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.contact}>
          <div className={styles.contactInfo}>
            <h2 className={styles.heading}>ติดต่อ{CONTACT_INFO.officeNameShort}</h2>
            <p className={styles.nameEn}>{CONTACT_INFO.officeNameEn}</p>
            <div className={styles.details}>
              <p className={styles.address}>
                <Phrases text={`${CONTACT_INFO.officeName} ${CONTACT_INFO.addressLine1}`} />
                <br />
                <Phrases text={CONTACT_INFO.addressLine2} />
              </p>
              <p>
                <span className={styles.label}>โทรศัพท์</span>
                <span className={styles.colon}> :</span>{" "}
                <a href={CONTACT_INFO.phoneHref} className={`${styles.link} ${styles.value}`}>
                  0 2591 9992-5 กด 6
                </a>
              </p>
              <p>
                <span className={styles.label}>Email</span>
                <span className={styles.colon}> :</span>{" "}
                <a href={`mailto:${CONTACT_INFO.email}`} className={`${styles.link} ${styles.value} ${styles.email}`}>
                  {CONTACT_INFO.email}
                </a>
              </p>
              <p>
                <span className={styles.label}>เวลาทำการ</span>
                <span className={styles.colon}> :</span>{" "}
                <Phrases text={CONTACT_INFO.hours} />
              </p>
            </div>
          </div>

          <div className={styles.channels}>
            <h3 className={styles.subheading}>ช่องทางการติดต่อสำนักงาน</h3>
            <ul className={styles.icons}>
              {CONTACT_INFO.officeChannels.map((channel) => {
                const isHttp = channel.href.startsWith("http");
                const Icon = CHANNEL_ICONS[channel.id] ?? Globe;
                return (
                  <li key={channel.id}>
                    <a
                      href={channel.href}
                      target={isHttp ? "_blank" : undefined}
                      rel={isHttp ? "noopener noreferrer" : undefined}
                      aria-label={channel.label}
                      title={channel.label}
                      className={styles.iconLink}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <FooterServices />
      </div>

      <div className={styles.bottom}>
        <p>
          <Phrases text={CONTACT_INFO.copyrightText} />
        </p>
        <ul className={styles.policies}>
          {CONTACT_INFO.policyLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.bottomLink}>
                {link.label}
                <span className="sr-only"> (เปิดในแท็บใหม่)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
