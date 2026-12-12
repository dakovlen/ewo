// src/components/SectionHeader/SectionHeader.tsx
//
// Спільний заголовок секції головної: H2 + необов'язковий підзаголовок.
// tone="dark" — для секцій на --ew-forest-deep.

import styles from "./SectionHeader.module.css";

type SectionHeaderProps = {
  id: string;
  title: string;
  lead?: string;
  tone?: "light" | "dark";
};

export function SectionHeader({ id, title, lead, tone = "light" }: SectionHeaderProps) {
  return (
    <header className={`${styles.header} ${tone === "dark" ? styles.dark : ""}`}>
      <h2 id={id} className={styles.heading}>
        {title}
      </h2>
      {lead && <p className={styles.lead}>{lead}</p>}
    </header>
  );
}
