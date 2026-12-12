// src/components/AuthorsHome/AuthorsHome.tsx
//
// «Who writes here» — картки всіх авторів. Дані приходять з HOME_QUERY (page.tsx),
// текст біо — поле shortBio автора в Sanity.

import Link from "next/link";
import { SanityImage } from "@/components/SanityImage/SanityImage";
import { urlFor } from "@/sanity/lib/image";
import type { HOME_QUERYResult } from "@/sanity/types";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "./AuthorsHome.module.css";

type AuthorsHomeProps = {
  authors: HOME_QUERYResult["authors"];
};

export function AuthorsHome({ authors }: AuthorsHomeProps) {
  if (!authors.length) return null;

  return (
    <section className={styles.section} aria-labelledby="authors-heading">
      <div className={styles.container}>
        <SectionHeader
          id="authors-heading"
          tone="dark"
          title="Who writes here"
          lead="Two authors, both writing under pen names, both drawing on real lives rather than imagined ones."
        />

        <ul className={styles.grid} role="list">
          {authors.map((author) => {
            const slug = author.slug?.current;
            if (!slug) return null;
            const href = `/authors/${slug}`;

            return (
              <li key={author._id} className={styles.card}>
                {author.image?.asset && (
                  <div className={styles.photo}>
                    <SanityImage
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
                  {author.shortBio && <p className={styles.bio}>{author.shortBio}</p>}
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
