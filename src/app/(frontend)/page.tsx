import type { Metadata } from "next";

// Sanity / data layer
import { sanityFetch } from "@/sanity/lib/live";
import { LATEST_POSTS_QUERY } from "@/sanity/lib/queries";

// Config / lib
import { homeMetadata } from "@/lib/metadata/homeMetadata";
import { getLatestVideo } from "@/lib/getLatestVideo";
import { siteConfig } from "@/lib/siteConfig";

// Schema
import { HomeSchema } from "@/components/schema_org/HomeSchema";

// Components — в порядку появи в JSX
import { Hero } from "@/components/blocks/Hero/Hero";
import { StartHere } from "@/components/StartHere/StartHere";
import { WhatWeOffer } from "@/components/WhatWeOffer/WhatWeOffer";
import { LatestPosts } from "@/components/LatestPosts/LatestPosts";
import { AuthorsHome } from "@/components/AuthorsHome/AuthorsHome";
import { HowWeWrite } from "@/components/HowWeWrite/HowWeWrite";
import { Testimonials } from "@/components/Testimonials/Testimonials";
import { FreeJournalBanner } from "@/components/FreeJournalBanner/FreeJournalBanner";
import { FAQs } from "@/components/blocks/FAQs/FAQs";
import { YouTubeBanner } from "@/components/YouTubeBanner/YouTubeBanner";

export const metadata: Metadata = homeMetadata;

const HOME_FAQS = [
  {
    _id: "home-faq-1",
    title: "What is ElderlyWisdom.org?",
    text: "An independent website for people over 60 and their families. It publishes articles on relationships with grown children, everyday health habits, money, scams, loneliness and faith, along with a YouTube channel and word search books. Everything on the site is free to read.",
  },
  {
    _id: "home-faq-2",
    title: "Who writes the articles?",
    text: "Two authors, both writing under pen names. Solan Voss writes mostly about parents and grown children, using stories from the author's own family and friends. Margaret Ellis writes about daily life in her seventies, based on the life of a real 74-year-old retired baker. When a story combines several people, or names and details are changed, the article says so.",
  },
  {
    _id: "home-faq-3",
    title: "Where does the health and money advice come from?",
    text: "From published research and public sources such as the National Institutes of Health, the CDC and Mayo Clinic. Revised articles list their sources with links at the end. The articles are general information, not medical, legal or financial advice, so check anything important with your doctor or adviser.",
  },
  {
    _id: "home-faq-4",
    title: "Is everything on the site free?",
    text: "Yes. Articles and videos are free. The 7-day family journal is free too: you enter your email and we send it to you. The word search books are sold separately on Amazon.",
  },
  {
    _id: "home-faq-5",
    title: "How often is new content published?",
    text: "There is no fixed schedule. New articles and videos come out when they are ready, and we also revise older articles. To hear about new ones, subscribe to the YouTube channel or leave your email in the form at the bottom of the page.",
  },
  {
    _id: "home-faq-6",
    title: "What is the free 7-day family journal?",
    text: "A printable journal with one short prompt a day for a week, meant to help you reconnect with your grown children and grandchildren. The themes are presence, love, forgiveness, sharing memories, listening, gratitude and legacy, with word searches and scripture readings along the way.",
  },
];

export default async function Page() {
  const [{ data: latestPosts }, latestVideo] = await Promise.all([
    sanityFetch({ query: LATEST_POSTS_QUERY }),
    getLatestVideo(siteConfig.youtubeChannelId),
  ]);

  return (
    <>
      <HomeSchema />
      <Hero startReadingHref="#start-here" />
      <StartHere />
      <WhatWeOffer />
      <LatestPosts posts={latestPosts || []} />
      <AuthorsHome />
      <HowWeWrite />
      <Testimonials />
      <FreeJournalBanner />
      <FAQs title="Questions readers ask" faqs={HOME_FAQS} />
      <YouTubeBanner video={latestVideo} />
    </>
  );
}