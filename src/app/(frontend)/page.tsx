import type { Metadata } from "next";

// Sanity / data layer
import { sanityFetch } from "@/sanity/lib/live";
import { HOME_QUERY } from "@/sanity/lib/queries";

// Config / lib
import { homeMetadata } from "@/lib/metadata/homeMetadata";
import { getLatestVideo } from "@/lib/getLatestVideo";
import { siteConfig } from "@/lib/siteConfig";

// Schema
import { HomeSchema } from "@/components/schema_org/HomeSchema";

// Components — в порядку появи в JSX
import { Hero } from "@/components/blocks/Hero/Hero";
import { PostGridSection } from "@/components/PostGridSection/PostGridSection";
import { WhatWeOffer } from "@/components/WhatWeOffer/WhatWeOffer";
import { AuthorsHome } from "@/components/AuthorsHome/AuthorsHome";
import { HowWeWrite } from "@/components/HowWeWrite/HowWeWrite";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { FreeJournalBanner } from "@/components/FreeJournalBanner/FreeJournalBanner";
import { FAQs } from "@/components/blocks/FAQs/FAQs";
import { YouTubeBanner } from "@/components/YouTubeBanner/YouTubeBanner";

export const metadata: Metadata = homeMetadata;

export default async function Page() {
  const [{ data }, latestVideo] = await Promise.all([
    sanityFetch({ query: HOME_QUERY }),
    getLatestVideo(siteConfig.youtubeChannelId),
  ]);

  // FAQ: відповідь — plain text з body (pt::text), щоб збігалась з FAQPage schema
  const faqs = (data.faqs ?? []).flatMap((faq) =>
    faq.title ? [{ _id: faq._id, title: faq.title, text: faq.text }] : []
  );

  return (
    <>
      <HomeSchema />
      <Hero primaryCta={{ href: "#start-here", label: "Start reading" }} />
      <PostGridSection
        id="start-here"
        variant="white"
        title="Start here"
        lead="New to the site? These articles are a good place to begin."
        posts={data.startHere}
        more={{ href: "/blog", label: "See all articles" }}
      />
      <WhatWeOffer />
      <PostGridSection
        id="latest"
        title="Latest articles"
        lead="The most recently added articles."
        posts={data.latest}
      />
      <AuthorsHome authors={data.authors} />
      <HowWeWrite />
      <Testimonials />
      <FreeJournalBanner />
      {faqs.length > 0 && <FAQs title="Questions readers ask" faqs={faqs} />}
      <YouTubeBanner video={latestVideo} />
    </>
  );
}
