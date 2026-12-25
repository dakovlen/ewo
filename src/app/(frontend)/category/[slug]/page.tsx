import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import { CATEGORY_QUERY, CATEGORY_POSTS_QUERY } from "@/sanity/lib/queries";
import { PostCard } from "@/components/PostCard/PostCard";
import { notFound } from "next/navigation";
import { Hero } from "@/components/blocks/Hero/Hero";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/siteConfig";
import styles from "./page.module.css";

type RouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;

  const { data: category } = await sanityFetch({
    query: CATEGORY_QUERY,
    params: { slug },
    stega: false,
  });

  if (!category) return {};

  const canonicalUrl = `${siteConfig.baseUrl}/category/${slug}`;
  const title = category.seo?.title || category.title || undefined;
  const description = category.seo?.description || category.description || "";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: category.seo?.image
        ? [{ url: urlFor(category.seo.image).width(1200).height(630).url(), width: 1200, height: 630 }]
        : [{ url: `${siteConfig.baseUrl}/og-image.jpg`, width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: siteConfig.twitterHandle,
    },
    ...(category.seo?.noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function Page({ params }: RouteProps) {
  const { slug } = await params;

  const [{ data: category }, { data: posts }] = await Promise.all([
    sanityFetch({ query: CATEGORY_QUERY, params: { slug } }),
    sanityFetch({ query: CATEGORY_POSTS_QUERY, params: { slug } }),
  ]);

  if (!category || !posts.length) notFound();

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Categories", href: "/category" },
          { name: category.title ?? "Category" },
        ]}
      />
      <Hero title={category.title} text={category.description ?? ""} />
      <div className={styles.wrap}>
        <div className={styles.grid}>
          {posts.map((post) => (
            <PostCard key={post._id} {...post} />
          ))}
        </div>
      </div>
    </>
  );
}
