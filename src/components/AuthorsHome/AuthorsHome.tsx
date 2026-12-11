// src/components/AuthorsHome/AuthorsHome.tsx
//
// «Who writes here» — обидва автори поруч (замість старого блоку <Author /> лише з Solan).
// Фото, ім'я, роль і slug беруться з Sanity (AUTHORS_QUERY).
// Короткі біо — тут, у коді, щоб на головній був саме перевірений чесний текст.
// Для автора без запису в HOME_BIOS показується shortBio з Sanity.

import Link from "next/link";
import Image from "next/image";
import { sanityFetch } from "@/sanity/lib/live";
import { AUTHORS_QUERY } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import styles from "./AuthorsHome.module.css";

const HOME_BIOS: Record<string, string> = {
  "solan-voss":
    "Solan Voss is a pen name. Solan writes about parents and grown children, regret and reconciliation, and what people wish they had said sooner. The stories come from the author's own family and friends; some are composites, and names and details are changed for privacy. Solan also runs the ElderlyWisdom Mind YouTube channel and publishes word search books.",
  "margaret-ellis":
    "Margaret Ellis is a pen name. Her articles come from the daily life of a real woman of 74: a retired baker, married for 48 years, with two sons and three granddaughters. She writes about the habits that keep her going: early mornings, her garden, her Bible, her friends, and staying useful to the people around her.",
};

// Порядок карток: спершу ці slug-и, решта — як прийшли з Sanity
const ORDER = ["solan-voss", "margaret-ellis"];

type HomeAuthor = {
  _id: string;
  name: string | null;
  slug: { current: string | null } | null;
  role?: string | null;
  image?: SanityImageSource & { asset?: unknown };
  shortBio?: string | null;
};

export async function AuthorsHome() {
  let authors: HomeAuthor[] = [];

  try {
    const { data } = await sanityFetch({ query: AUTHORS_QUERY });
    authors = (data as HomeAuthor[]) ?? [];
  } catch {
    return null;
  }

  const sorted = [...authors]
    .filter((a) => a.name && a.slug?.current)
    .sort((a, b) => {
      const ia = ORDER.indexOf(a.slug!.current!);
      const ib = ORDER.indexOf(b.slug!.current!);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });

  if (!sorted.length) return null;

  return (
    <section className={styles.section} aria-labelledby="authors-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 id="authors-heading" className={styles.heading}>
            Who writes here
          </h2>
          <p className={styles.lead}>
            Two authors, both writing under pen names, both drawing on real
            lives rather than imagined ones.
          </p>
        </header>

        <ul className={styles.grid} role="list">
          {sorted.map((author) => {
            const slug = author.slug!.current!;
            const bio = HOME_BIOS[slug] ?? author.shortBio ?? "";
            const href = `/authors/${slug}`;

            return (
              <li key={author._id} className={styles.card}>
                {Boolean(author.image?.asset) && author.image && (
                  <div className={styles.photo}>
                    <Image
                      src={urlFor(author.image).width(240).height(240).quality(85).auto("format").url()}
                      alt=""
                      width={120}
                      height={120}
                      className={styles.photoImg}
                    />
                  </div>
                )}

                <div className={styles.body}>
                  <h3 className={styles.name}>
                    <Link href={href} rel="author" className={styles.nameLink}>
                      {author.name}
                    </Link>
                  </h3>
                  {author.role && <p className={styles.role}>{author.role}</p>}
                  {bio && <p className={styles.bio}>{bio}</p>}
                  <Link href={href} rel="author" className={styles.more}>
                    About {author.name} and all articles
                    <span aria-hidden="true"> →</span>
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
