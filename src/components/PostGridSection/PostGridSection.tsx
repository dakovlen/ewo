// src/components/PostGridSection/PostGridSection.tsx
//
// Секція «заголовок + сітка карток статей». Використовується на головній
// для «Start here» і «Latest articles». Картка — спільний <PostCard />,
// той самий, що в /blog і категоріях.

import Link from "next/link";
import { PostCard, type PostCardProps } from "@/components/PostCard/PostCard";
import { SectionHeader } from "@/components/SectionHeader/SectionHeader";
import styles from "./PostGridSection.module.css";

type PostGridSectionProps = {
  id: string;
  title: string;
  lead?: string;
  posts: PostCardProps[] | null | undefined;
  more?: { href: string; label: string };
  variant?: "cream" | "white";
};

export function PostGridSection({
  id,
  title,
  lead,
  posts,
  more,
  variant = "cream",
}: PostGridSectionProps) {
  if (!posts?.length) return null;

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      className={`${styles.section} ${variant === "white" ? styles.white : ""}`}
      aria-labelledby={headingId}
    >
      <div className={styles.container}>
        <SectionHeader id={headingId} title={title} lead={lead} />

        <ul className={styles.grid} role="list">
          {posts.map((post) => (
            <li key={post._id}>
              <PostCard {...post} headingLevel={3} />
            </li>
          ))}
        </ul>

        {more && (
          <p className={styles.more}>
            <Link href={more.href} className={styles.moreLink}>
              {more.label}
              <span aria-hidden="true"> →</span>
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}
