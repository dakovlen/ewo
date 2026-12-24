// src/app/feed.xml/route.ts — RSS-стрічка 20 останніх статей

import RSS from "rss";
import { NextResponse } from "next/server";
import { client } from "@/sanity/lib/client";
import { FEED_QUERY } from "@/sanity/lib/queries";
import { siteConfig } from "@/lib/siteConfig";

const DESCRIPTION_LENGTH = 250;

function truncate(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > max ? `${clean.slice(0, max).trimEnd()}…` : clean;
}

export async function GET() {
  try {
    const { baseUrl, name, description: siteDescription, locale } = siteConfig;
    const posts = await client.fetch(FEED_QUERY, {}, { next: { revalidate: 3600 } });

    const feed = new RSS({
      title: name,
      description: siteDescription,
      site_url: baseUrl,
      feed_url: `${baseUrl}/feed.xml`,
      language: locale.split("_")[0],
      pubDate: new Date(),
      image_url: `${baseUrl}/og-image.jpg`,
    });

    for (const post of posts) {
      if (!post.slug?.current || !post.title) continue;
      feed.item({
        title: post.title,
        description: truncate(post.description ?? "", DESCRIPTION_LENGTH),
        url: `${baseUrl}/blog/${post.slug.current}`,
        date: post.publishedAt ? new Date(post.publishedAt) : new Date(),
        author: post.author ?? name,
        guid: post._id,
        categories: (post.categories ?? []).filter((c): c is string => Boolean(c)),
      });
    }

    return new NextResponse(feed.xml({ indent: true }), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("RSS generation error:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
