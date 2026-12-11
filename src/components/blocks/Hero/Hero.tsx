import Link from "next/link";
import { PortableText } from "next-sanity";
import type { PortableTextBlock } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./Hero.module.css";

type HeroProps = {
  title?: string;
  text?: PortableTextBlock[];
  image?: SanityImageSource;
  /** Якщо задано — головна кнопка «Start reading» веде сюди (напр. "#start-here"),
   *  а YouTube стає другорядним посиланням. Використовується лише на головній. */
  startReadingHref?: string;
};

const DEFAULT_TITLE = "Real stories and practical advice for life after 60";
const DEFAULT_TEXT  = "Articles for people over 60 and their families: staying close to grown children, everyday health habits, money and scams, loneliness and faith. Written by two authors who draw on the lives of their own families and friends.";

export function Hero({ title, text, startReadingHref }: HeroProps = {}) {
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
        {text ? (
          <div className={styles.text}>
            <PortableText value={text} />
          </div>
        ) : (
          <p className={styles.text}>{DEFAULT_TEXT}</p>
        )}

        {/* CTA кнопки */}
        <div className={styles.actions}>
          {startReadingHref ? (
            <>
              <Link href={startReadingHref} className={styles.ctaPrimary}>
                Start reading
              </Link>

              <Link
                href={siteConfig.youtubeLink}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaSecondary}
                aria-label="Watch ElderlyWisdom on YouTube — opens in new tab"
              >
                Watch on YouTube
                <span className={styles.ctaArrow} aria-hidden="true">→</span>
              </Link>
            </>
          ) : (
            <Link
              href={siteConfig.youtubeLink}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
              aria-label="Watch ElderlyWisdom on YouTube — opens in new tab"
            >
              <span aria-hidden="true">▶</span>
              Watch on YouTube
            </Link>
          )}
        </div>

      </div>
    </section>
  );
}