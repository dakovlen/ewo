import Link from "next/link";
import { socialLinks } from "./socialLinksData";
import styles from "./SocialTiles.module.css";

function Arrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
      focusable="false"
    >
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SocialTiles() {
  const email = socialLinks.find((l) => l.label === "Email");
  const channels = socialLinks.filter((l) => l.label !== "Email");
  const EmailIco = email?.icon;

  return (
    <div className={styles.wrap}>
      {email && EmailIco && (
        <a href={email.href} className={styles.primary}>
          <span className={styles.primaryIcon}>
            <EmailIco aria-hidden="true" />
          </span>
          <span className={styles.primaryBody}>
            <span className={styles.primaryTitle}>Email us directly</span>
            <span className={styles.primaryText}>
              We read every message and usually reply within a few days.
            </span>
          </span>
          <span className={styles.primaryArrow}>
            <Arrow />
          </span>
        </a>
      )}

      <ul className={styles.channels}>
        {channels.map(({ href, icon: Icon, label, description }) => (
          <li key={label}>
            <Link
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className={styles.channel}
            >
              <span className={styles.chIcon}>
                <Icon aria-hidden="true" />
              </span>
              <span className={styles.chBody}>
                <span className={styles.chTitle}>{label}</span>
                {description && <span className={styles.chText}>{description}</span>}
              </span>
              <span className={styles.chArrow}>
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
