import Link from "next/link";
import { PortableText } from "next-sanity";
import type { ComponentProps } from "react";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./Hero.module.css";

type HeroProps = {
  title?: string | null;
  /** Простий рядок або Portable Text з Sanity (PageBuilder) */
  text?: string | ComponentProps<typeof PortableText>["value"] | null;
  /** Головна кнопка. Якщо не задано — головною кнопкою є YouTube. */
  primaryCta?: { href: string; label: string };
};

const DEFAULT_TITLE = "Real stories and practical advice for life after 60";
const DEFAULT_TEXT  = "Articles for people over 60 and their families: staying close to grown children, everyday health habits, money and scams, loneliness and faith. Written by two authors who draw on the lives of their own families and friends.";

export function Hero({ title, text, primaryCta }: HeroProps = {}) {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>

        {/* Overline з двома золотими лініями */}
        <div className={styles.overline} aria-hidden="true">
          <span className={styles.overlineLine} />
          <span className={styles.overlineText}>Wisdom for life after 60</span>
          <span className={styles.overlineLine} />
        </div>

        {/* Заголовок */}
        <h1 className={styles.title}>
          {title ?? DEFAULT_TITLE}
        </h1>

        {/* Текст */}
        {typeof text === "string" ? (
          text && <p className={styles.text}>{text}</p>
        ) : Array.isArray(text) && text.length ? (
          <div className={styles.text}>
            <PortableText value={text} />
          </div>
        ) : (
          <p className={styles.text}>{DEFAULT_TEXT}</p>
        )}

        {/* CTA кнопки */}
        <div className={styles.actions}>
          {primaryCta && (
            <Link href={primaryCta.href} className={styles.ctaPrimary}>
              {primaryCta.label}
            </Link>
          )}

          <Link
            href={siteConfig.youtubeLink}
            target="_blank"
            rel="noopener noreferrer"
            className={primaryCta ? styles.ctaSecondary : styles.ctaPrimary}
            aria-label="Watch ElderlyWisdom on YouTube — opens in new tab"
          >
            {!primaryCta && <span aria-hidden="true">▶</span>}
            Watch on YouTube
            {primaryCta && <span className={styles.ctaArrow} aria-hidden="true">→</span>}
          </Link>
        </div>

      </div>
    </section>
  );
}