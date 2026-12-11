import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./WhatWeOffer.module.css";

// Прості SVG-іконки замість емодзі (емодзі виглядають по-різному на різних ОС
// і в 2026 році є типовою ознакою шаблонних AI-лендингів)
const IconBook = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z" />
    <path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z" />
  </svg>
);
const IconPlay = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <rect x="2" y="5" width="20" height="14" rx="3" />
    <path d="M10 9l5 3-5 3z" />
  </svg>
);
const IconPuzzle = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </svg>
);

const items = [
  {
    icon: <IconBook />,
    title: "Articles",
    description:
      "Long reads on grown children, health habits, money, scams and loneliness after 60. We add new articles and keep revising the older ones.",
    href: "/blog",
    label: "Browse articles",
  },
  {
    icon: <IconPlay />,
    title: "YouTube channel",
    description:
      "ElderlyWisdom Mind on YouTube. Many of the articles here started as videos, so if you would rather listen than read, you will find the same stories there.",
    href: siteConfig.youtubeLink,
    label: "Watch on YouTube",
    external: true,
  },
  {
    icon: <IconPuzzle />,
    title: "Word search books",
    description:
      "Word search puzzle books by Solan Voss, sold on Amazon.",
    href: siteConfig.amazonLink,
    label: "See the books on Amazon",
    external: true,
  },
];

export function WhatWeOffer() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* Section header */}
        <div className={styles.head}>
          <h2 className={styles.title}>
            Read, watch or solve a puzzle
          </h2>
        </div>

        {/* Cards grid */}
        <div className={styles.grid}>
          {items.map(({ icon, title, description, href, label, external }) => (
            <div key={title} className={styles.card}>

              <div className={styles.cardIcon} aria-hidden="true">
                {icon}
              </div>

              <h3 className={styles.cardTitle}>{title}</h3>
              <p className={styles.cardText}>{description}</p>

              <Link
                href={href}
                className={styles.cardLink}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                aria-label={external ? `${label} — opens in new tab` : label}
              >
                {label}
                <span className={styles.cardArrow} aria-hidden="true">→</span>
              </Link>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}