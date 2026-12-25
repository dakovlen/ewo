import { sanityFetch } from "@/sanity/lib/live";
import { POSTS_PAGE_QUERY, POSTS_TOTAL_COUNT_QUERY } from "@/sanity/lib/queries";
import { PostCard } from "@/components/PostCard/PostCard";
import { notFound } from "next/navigation";
import { Pagination } from "@/components/Pagination/Pagination";
import { Hero } from "@/components/blocks/Hero/Hero";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import { blogMetadata } from "@/lib/metadata/blogMetadata";
import { siteConfig } from "@/lib/siteConfig";
import type { Metadata } from "next";
import styles from "./page.module.css";

const POSTS_PER_PAGE = 12;

type Props = {
  searchParams?: Promise<{ page?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const params = await searchParams;
  const currentPage = parseInt(params?.page || "1", 10);

  /*
    Сторінка 1 — повний metadata з blogMetadata.
    Сторінки 2+ — noindex щоб Google не вважав їх дублікатами.
    follow: true — Google все одно слідує посиланням і знаходить статті.
    canonical завжди вказує на /blog (перша сторінка).
  */
  if (currentPage > 1) {
    return {
      ...blogMetadata,
      robots: {
        index: false,
        follow: true,
      },
      alternates: {
        canonical: `${siteConfig.baseUrl}/blog`,
      },
    };
  }

  return blogMetadata;
}

export default async function Page({ searchParams }: Props) {
  const params = await searchParams;
  const currentPage = parseInt(params?.page || "1", 10);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const offset = (currentPage - 1) * POSTS_PER_PAGE;

  const [{ data: posts }, { data: totalCount }] = await Promise.all([
    sanityFetch({
      query: POSTS_PAGE_QUERY,
      params: { start: offset, end: offset + POSTS_PER_PAGE },
    }),
    sanityFetch({ query: POSTS_TOTAL_COUNT_QUERY }),
  ]);

  const totalPages = Math.ceil(totalCount / POSTS_PER_PAGE);
  if (!posts.length) notFound();

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog" }]} />
      <Hero
        title="ElderlyWisdom Blog: Inspiring Reads for Seniors"
        text="Discover a wealth of thoughtful articles dedicated to enriching life after 60. Explore engaging pieces on cultivating new hobbies and interests, fostering a sense of purpose, and finding joy in everyday moments."
      />

      <div className={styles.wrap}>
        <div className={styles.grid}>
          {posts.map((post) => (
            <PostCard key={post._id} {...post} />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          basePath="/blog"
        />
      </div>
    </>
  );
}