import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { siteConfig } from "@/lib/siteConfig";

interface Author {
  name: string;
  image?: SanityImageSource | null;
  slug?: { current: string };
  role?: string;
  socialLinks?: {
    youtube?: string;
    amazon?: string;
    pinterest?: string;
    x?: string;
    facebook?: string;
  };
}

interface PostForSchema {
  _id: string;
  title: string;
  publishedAt: string;
  updatedAt?: string;
  author: Author;
  seo?: {
    description?: string;
  };
  mainImage?: SanityImageSource | null;
  slug?: { current: string };
  wordCount?: number;
}

export function generateArticleSchema(post: PostForSchema) {
  const slug = post.slug?.current;
  const fullUrl = slug
    ? `${siteConfig.baseUrl}/blog/${slug}`
    : siteConfig.baseUrl;

  const imageUrl = post.mainImage
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined;
  const authorSlug = post.author?.slug?.current;
  const authorUrl = authorSlug
    ? `${siteConfig.baseUrl}/authors/${authorSlug}`
    : undefined;

  const s = post.author?.socialLinks;
  const authorSameAs = [s?.youtube, s?.amazon, s?.pinterest, s?.x, s?.facebook]
    .filter(Boolean) as string[];

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": fullUrl,
    },
    url: fullUrl,
    headline: post.title,
    datePublished: new Date(post.publishedAt).toISOString(),
    dateModified: post.updatedAt
      ? new Date(post.updatedAt).toISOString()
      : new Date(post.publishedAt).toISOString(),
    ...(post.wordCount && { wordCount: post.wordCount }),
    ...(imageUrl && {
      image: { "@type": "ImageObject", url: imageUrl },
    }),
    // FIX: was `articleBody: post.seo?.description` — description ≠ body.
    // articleBody should be the full text. We omit it here since we don't
    // have plain-text body available in this function's scope.
    // To add it properly: pass plaintext body from PortableText serializer.
    description: post.seo?.description || "",
    author: {
      "@type": "Person",
      name: post.author?.name || siteConfig.creator,
      ...(post.author?.role && { jobTitle: post.author.role }),
      ...(authorUrl && { url: authorUrl }),
      ...(authorSameAs.length > 0 && { sameAs: authorSameAs }),
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.baseUrl,
      logo: {
        "@type": "ImageObject",
        url: siteConfig.logo,
      },
      sameAs: siteConfig.sameAs,
    },
  };
}
