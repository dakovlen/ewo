// src/components/HowWeWrite/HowWeWrite.tsx
//
// Замінює MissionStatement. Замість загальних слів про місію — конкретні
// редакційні правила сайту: звідки історії, як перевіряються факти,
// чим сайт не є, як повідомити про помилку. Це те, що шукають читачі,
// Google (E-E-A-T) та AI-пошук, коли оцінюють, чи можна довіряти сайту.

import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./HowWeWrite.module.css";

export function HowWeWrite() {
  return (
    <section className={styles.section} aria-labelledby="how-we-write-heading">
      <div className={styles.inner}>
        <h2 id="how-we-write-heading" className={styles.heading}>
          How we write
        </h2>

        <p className={styles.lead}>
          ElderlyWisdom is a small independent site. It is written for people
          in their sixties, seventies and eighties, and for the grown children
          who look out for them. These are the rules we follow.
        </p>

        <ol className={styles.list}>
          <li className={styles.item}>
            <h3 className={styles.itemTitle}>Real situations first</h3>
            <p className={styles.itemText}>
              Most articles begin with something that happened in our own
              families or to people we know. When a story combines several
              people, or when names and details are changed, the article
              says so.
            </p>
          </li>

          <li className={styles.item}>
            <h3 className={styles.itemTitle}>Sources you can check</h3>
            <p className={styles.itemText}>
              Advice about health, money or safety is checked against published
              research and public sources such as the National Institutes of
              Health, the CDC and Mayo Clinic. The sources are listed with
              links at the end of each article. We are working through older
              articles to bring them up to the same standard.
            </p>
          </li>

          <li className={styles.item}>
            <h3 className={styles.itemTitle}>Not a substitute for your doctor</h3>
            <p className={styles.itemText}>
              We are writers, not doctors, lawyers or financial advisers. Use
              what you read here as a starting point for a conversation with a
              professional who knows your situation.
            </p>
          </li>

          <li className={styles.item}>
            <h3 className={styles.itemTitle}>Corrections</h3>
            <p className={styles.itemText}>
              If you find a mistake, email us at{" "}
              <a href={`mailto:${siteConfig.mailLink}`} className={styles.link}>
                {siteConfig.mailLink}
              </a>{" "}
              or use the{" "}
              <Link href="/contact" className={styles.link}>
                contact page
              </Link>
              . We correct errors and update the article.
            </p>
          </li>
        </ol>
      </div>
    </section>
  );
}
