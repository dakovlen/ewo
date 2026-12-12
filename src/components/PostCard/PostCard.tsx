import { SanityImage } from "@/components/SanityImage/SanityImage";
import Link from "next/link";
import { urlFor } from "@/sanity/lib/image";
import { Categories } from "@/components/Categories/Categories";
import styles from "./PostCard.module.css";

// Структурний тип: підходить і для POSTS_QUERY, і для HOME_QUERY (startHere / latest)
export type PostCardProps = {
  _id: string;
  title?: string | null;
  slug?: { current?: string | null } | null;
  mainImage?: {
    asset?: unknown;
    alt?: string | null;
    hotspot?: unknown;
    crop?: unknown;
  } | null;
  publishedAt?: string | null;
  categories?: Array<{
    _id: string;
    slug?: { current?: string | null } | null;
    title?: string | null;
  }> | null;
  author?: {
    name?: string | null;
    slug?: { current?: string | null } | null;
    image?: {
      asset?: unknown;
      hotspot?: unknown;
      crop?: unknown;
    } | null;
  } | null;
  /** Рівень заголовка картки. 2 — у списках під H1 (/blog), 3 — у секціях з H2 (головна). */
  headingLevel?: 2 | 3;
};

export function PostCard({
  title,
  slug,
  mainImage,
  publishedAt,
  categories,
  author,
  headingLevel = 2,
}: PostCardProps) {
  const Heading = headingLevel === 3 ? "h3" : "h2";
  const postSlug = slug?.current;
  if (!postSlug || !title) return null;

  const imageUrl = mainImage?.asset
    ? urlFor(mainImage as Parameters<typeof urlFor>[0])
        .width(800)
        .height(450)
        .quality(80)
        .auto("format")
        .url()
    : null;

  const date = publishedAt
    ? new Date(publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  const authorSlug = author?.slug?.current;
  const authorImageUrl = author?.image?.asset
    ? urlFor(author.image as Parameters<typeof urlFor>[0])
        .width(80)
        .height(80)
        .quality(85)
        .url()
    : null;

  return (
    <article className={styles.card}>
      {/* Image */}
      {imageUrl && (
        <Link href={`/blog/${postSlug}`} className={styles.imageLink} tabIndex={-1} aria-hidden="true">
          <div className={styles.imageWrap}>
            <SanityImage
              src={imageUrl}
              alt={mainImage?.alt ?? title}
              width={800}
              height={450}
              className={styles.image}
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          </div>
        </Link>
      )}

      {/* Body */}
      <div className={styles.body}>
        {/* Categories */}
        <Categories categories={categories ?? []} />

        {/* Title */}
        <Heading className={styles.title}>
          <Link href={`/blog/${postSlug}`} className={styles.titleLink}>
            {title}
          </Link>
        </Heading>

        {/* Footer — author + date */}
        <div className={styles.footer}>
          {author && (
            <div className={styles.author}>
              {authorImageUrl && (
                <SanityImage
                  src={authorImageUrl}
                  alt=""
                  width={36}
                  height={36}
                  className={styles.authorPhoto}
                />
              )}
              {/* Якщо є slug — посилання, якщо ні — просто текст */}
              {authorSlug ? (
                <Link
                  href={`/authors/${authorSlug}`}
                  className={styles.authorName}
                  rel="author"
                >
                  {author.name}
                </Link>
              ) : (
                <span className={styles.authorName}>{author.name}</span>
              )}
            </div>
          )}

          {date && (
            <time className={styles.date} dateTime={publishedAt ?? ""}>
              {date}
            </time>
          )}
        </div>
      </div>
    </article>
  );
}