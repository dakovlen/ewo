import Link from "next/link";
import { siteConfig } from "@/lib/siteConfig";
import { serializeJsonLd } from "@/lib/jsonLd";
import styles from "./Breadcrumbs.module.css";

export type Crumb = {
  name: string;
  /** Відносний шлях, напр. "/category/family". Остання (поточна) ланка — без href. */
  href?: string;
};

/**
 * tone  — "light" (за замовчуванням) на cream-смузі; "dark" на темному/зеленому фоні (сторінка автора).
 * width — "wide" (за замовчуванням, 1440) у рівень з контентом статті; "content" (1160) у рівень з hero автора.
 */
type BreadcrumbsProps = {
  items: Crumb[];
  tone?: "light" | "dark";
  width?: "wide" | "content";
};

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true" focusable="false">
      <path d="M3 10.5 12 3l9 7.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 9.5V21h14V9.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true" focusable="false">
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Хлібні крихти + BreadcrumbList JSON-LD.
 * Перша ланка — Home (з іконкою), остання — поточна сторінка (без посилання).
 * Нічого не рендерить, якщо ланок менше двох.
 */
export function Breadcrumbs({ items, tone = "light", width = "wide" }: BreadcrumbsProps) {
  if (!items || items.length < 2) return null;

  const barClass = `${styles.bar} ${tone === "dark" ? styles.dark : ""}`.trim();
  const listClass = `${styles.list} ${width === "content" ? styles.content : styles.wide}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.href ? { item: `${siteConfig.baseUrl}${item.href}` } : {}),
    })),
  };

  return (
    <nav className={barClass} aria-label="Breadcrumb">
      <ol className={listClass}>
        {items.map((item, index) => {
          const isFirst = index === 0;
          const isLast = index === items.length - 1;

          return (
            <li key={`${index}-${item.name}`} className={styles.item}>
              {!isFirst && (
                <span className={styles.sep} aria-hidden="true">
                  <ChevronIcon />
                </span>
              )}

              {isLast || !item.href ? (
                <span className={styles.current} aria-current={isLast ? "page" : undefined}>
                  {item.name}
                </span>
              ) : isFirst ? (
                <Link href={item.href} className={styles.homeLink}>
                  <HomeIcon />
                  <span>{item.name}</span>
                </Link>
              ) : (
                <Link href={item.href} className={styles.link}>
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
    </nav>
  );
}
