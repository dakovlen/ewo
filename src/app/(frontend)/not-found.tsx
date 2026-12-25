// app/not-found.tsx
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { ALL_CATEGORIES_QUERY } from "@/sanity/lib/queries";
import { Button } from "@/components/Button/Button";
import styles from "./not-found.module.css";

type TopicLink = { title: string; href: string };

async function getTopics(): Promise<TopicLink[]> {
  try {
    const { data: categories } = await sanityFetch({ query: ALL_CATEGORIES_QUERY });
    return (categories ?? [])
      .filter((c) => c?.slug?.current && c?.title)
      .slice(0, 5)
      .map((c) => ({ title: c.title as string, href: `/category/${c.slug!.current}` }));
  } catch {
    return [];
  }
}

export default async function NotFound() {
  const topics = await getTopics();

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <p className={styles.code}>
          404<span className={styles.dot}>.</span>
        </p>

        <h1 className={styles.title}>This page wandered off</h1>
        <p className={styles.text}>
          The page you were looking for isn&rsquo;t here — it may have been moved or
          never existed. Let&rsquo;s get you back to something good to read.
        </p>

        <div className={styles.actions}>
          <Button href="/">Back to home</Button>
          <Button href="/blog" variant="ghost">
            Browse articles
          </Button>
        </div>

        {topics.length > 0 && (
          <div className={styles.topics}>
            <p className={styles.topicsLabel}>Popular topics</p>
            <ul className={styles.topicsList}>
              {topics.map((t) => (
                <li key={t.href}>
                  <Link href={t.href} className={styles.topicLink}>
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
