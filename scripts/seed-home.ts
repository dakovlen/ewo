// scripts/seed-home.ts
//
// Одноразово переносить контент головної з коду в Sanity:
//   • siteSettings.startHerePosts — 6 статей «Start here» (за slug, у цьому порядку)
//   • 6 документів FAQ + siteSettings.homeFaqs
//   • shortBio обох авторів
//
// Запуск (з кореня проєкту, потрібен вхід у Sanity CLI):
//   npx sanity exec scripts/seed-home.ts --with-user-token
//
// Скрипт ідемпотентний: повторний запуск перезапише ті самі документи й поля.
// Після запуску все редагується в Studio → Site Settings / FAQ / Authors.

import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2024-10-01" });

const START_HERE_SLUGS = [
  "25-questions-to-ask-your-mom-before-its-too-late",
  "why-your-adult-children-don-t-call-anymore-and-how-to-fix-it",
  "why-many-seniors-feel-lonely-and-3-ways-to-stop-the-cycle",
  "4-deadly-morning-mistakes-seniors-make-that-quietly-damage-health-and-shorten-life",
  "how-to-stay-strong-and-energetic-in-your-70s",
  "phone-scam-warning-how-a-72-year-old-nearly-lost-everything",
];

const FAQS: Array<{ title: string; text: string }> = [
  {
    title: "What is ElderlyWisdom.org?",
    text: "An independent website for people over 60 and their families. It publishes articles on relationships with grown children, everyday health habits, money, scams, loneliness and faith, along with a YouTube channel and word search books. Everything on the site is free to read.",
  },
  {
    title: "Who writes the articles?",
    text: "Two authors, both writing under pen names. Solan Voss writes mostly about parents and grown children, using stories from the author's own family and friends. Margaret Ellis writes about daily life in her seventies, based on the life of a real 74-year-old retired baker. When a story combines several people, or names and details are changed, the article says so.",
  },
  {
    title: "Where does the health and money advice come from?",
    text: "From published research and public sources such as the National Institutes of Health, the CDC and Mayo Clinic. Revised articles list their sources with links at the end. The articles are general information, not medical, legal or financial advice, so check anything important with your doctor or adviser.",
  },
  {
    title: "Is everything on the site free?",
    text: "Yes. Articles and videos are free. The 7-day family journal is free too: you enter your email and we send it to you. The word search books are sold separately on Amazon.",
  },
  {
    title: "How often is new content published?",
    text: "There is no fixed schedule. New articles and videos come out when they are ready, and we also revise older articles. To hear about new ones, subscribe to the YouTube channel or leave your email in the form at the bottom of the page.",
  },
  {
    title: "What is the free 7-day family journal?",
    text: "A printable journal with one short prompt a day for a week, meant to help you reconnect with your grown children and grandchildren. The themes are presence, love, forgiveness, sharing memories, listening, gratitude and legacy, with word searches and scripture readings along the way.",
  },
];

const BIOS: Record<string, string> = {
  "solan-voss":
    "Solan Voss is a pen name. Solan writes about parents and grown children, regret and reconciliation, and what people wish they had said sooner. The stories come from the author's own family and friends; some are composites, and names and details are changed for privacy. Solan also runs the ElderlyWisdom Mind YouTube channel and publishes word search books.",
  "margaret-ellis":
    "Margaret Ellis is a pen name. Her articles come from the daily life of a real woman of 74: a retired baker, married for 48 years, with two sons and three granddaughters. She writes about the habits that keep her going: early mornings, her garden, her Bible, her friends, and staying useful to the people around her.",
};

const key = (prefix: string, i: number) => `${prefix}${i + 1}`;

const block = (text: string, i: number) => [
  {
    _type: "block",
    _key: key("b", i),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: key("s", i), text, marks: [] }],
  },
];

async function main() {
  // 1. Start here — знаходимо пости за slug і зберігаємо порядок
  const posts: Array<{ _id: string; slug: string }> = await client.fetch(
    `*[_type == "post" && slug.current in $slugs && !(_id in path("drafts.**"))]{ _id, "slug": slug.current }`,
    { slugs: START_HERE_SLUGS }
  );
  const missing = START_HERE_SLUGS.filter((s) => !posts.some((p) => p.slug === s));
  if (missing.length) console.warn("⚠ Не знайдено статті з slug:", missing);

  const startHerePosts = START_HERE_SLUGS.flatMap((slug, i) => {
    const post = posts.find((p) => p.slug === slug);
    return post ? [{ _type: "reference", _key: key("sh", i), _ref: post._id }] : [];
  });

  // 2. FAQ — фіксовані _id, тож повторний запуск не створює дублікатів
  const tx = client.transaction();
  FAQS.forEach((faq, i) => {
    tx.createOrReplace({ _id: `faq-home-${i + 1}`, _type: "faq", title: faq.title, body: block(faq.text, i) });
  });
  const homeFaqs = FAQS.map((_, i) => ({ _type: "reference", _key: key("faq", i), _ref: `faq-home-${i + 1}` }));

  // 3. Site Settings
  tx.createIfNotExists({ _id: "siteSettings", _type: "siteSettings" });
  tx.patch("siteSettings", (p) => p.set({ startHerePosts, homeFaqs }));

  // 4. Біо авторів
  const authors: Array<{ _id: string; slug: string }> = await client.fetch(
    `*[_type == "author" && slug.current in $slugs && !(_id in path("drafts.**"))]{ _id, "slug": slug.current }`,
    { slugs: Object.keys(BIOS) }
  );
  authors.forEach((a) => tx.patch(a._id, (p) => p.set({ shortBio: BIOS[a.slug] })));

  await tx.commit();
  console.log(`✓ Start here: ${startHerePosts.length} статей`);
  console.log(`✓ FAQ: ${FAQS.length} питань`);
  console.log(`✓ Біо оновлено: ${authors.map((a) => a.slug).join(", ")}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
