// src/components/StartHere/StartHere.tsx
//
// «Start here» — 6 вручну обраних статей, які вже переписані за новими правилами
// (реальна історія + першоджерела). Порядок задається масивом START_HERE_SLUGS.
// Заголовки, excerpt та зображення беруться з Sanity, тож редагуються в CMS.
// Щоб замінити статтю — поміняйте slug у масиві.

import Link from "next/link";
import Image from "next/image";
import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import styles from "./StartHere.module.css";

const START_HERE_SLUGS = [
  "25-questions-to-ask-your-mom-before-its-too-late",
  "why-your-adult-children-don-t-call-anymore-and-how-to-fix-it",
  "why-many-seniors-feel-lonely-and-3-ways-to-stop-the-cycle",
  "4-deadly-morning-mistakes-seniors-make-that-quietly-damage-health-and-shorten-life",
  "how-to-stay-strong-and-energetic-in-your-70s",
  "phone-scam-warning-how-a-72-year-old-nearly-lost-everything",
];

const START_HERE_QUERY = `
  *[_type == "post" && slug.current in $slugs && defined(slug.current)] {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    mainImage,
    "category": categories[0]->title,
    "author": author->name
  }
`;

type StartHerePost = {
  _id: string;
  title: string | null;
  slug: string;
  excerpt?: string | null;
  mainImage?: SanityImageSource;
  category?: string | null;
  author?: string | null;
};

export async function StartHere() {
  let posts: StartHerePost[] = [];

  try {
    const { data } = await sanityFetch({
      query: START_HERE_QUERY,
      params: { slugs: START_HERE_SLUGS },
    });
    posts = (data as StartHerePost[]) ?? [];
  } catch {
    return null;
  }

  // Зберігаємо порядок з масиву; відсутні в CMS slug-и просто пропускаються
  const ordered = START_HERE_SLUGS
    .map((slug) => posts.find((p) => p.slug === slug))
    .filter((p): p is StartHerePost => Boolean(p));

  if (!ordered.length) return null;

  return (
    <section
      id="start-here"
      className={styles.section}
      aria-labelledby="start-here-heading"
    >
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="start-here-heading" className={styles.heading}>
            Start here
          </h2>
          <p className={styles.lead}>
            New to the site? These six articles are a good place to begin.
          </p>
        </header>

        <ul className={styles.grid} role="list">
          {ordered.map((post) => (
            <li key={post._id} className={styles.card}>
              <Link href={`/blog/${post.slug}`} className={styles.cardLink}>
                {post.mainImage && (
                  <div className={styles.imageWrapper}>
                    <Image
                      src={urlFor(post.mainImage).width(600).height(360).auto("format").url()}
                      alt=""
                      fill
                      className={styles.image}
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                )}

                <div className={styles.body}>
                  {(post.category || post.author) && (
                    <p className={styles.meta}>
                      {[post.category, post.author].filter(Boolean).join(" · ")}
                    </p>
                  )}
                  <h3 className={styles.title}>{post.title}</h3>
                  {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className={styles.more}>
          <Link href="/blog" className={styles.moreLink}>
            See all articles
            <span aria-hidden="true"> →</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
