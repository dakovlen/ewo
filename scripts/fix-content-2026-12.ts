// scripts/fix-content-2026-12.ts
//
// Правки контенту після перевірки головної (грудень 2026):
//   • ролі авторів (Margaret — без «Wellness», Solan — просто «Author»)
//   • текст FAQ №5 (форма підписки стоїть над FAQ, а не внизу сторінки)
//   • категорії двох статей (Wisdom — лише для рефлексивних текстів)
//
// Запуск:  npx sanity exec scripts/fix-content-2026-12.ts --with-user-token
// Скрипт ідемпотентний. Шукає документи за slug, тож ID в коді не потрібні.

import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2024-10-01" });

const ROLES: Record<string, string> = {
  "solan-voss": "Author",
  "margaret-ellis": "Writer and retired baker",
};

const FAQ5_TEXT =
  "There is no fixed schedule. New articles and videos come out when they are ready, and we also revise older articles. To hear about new ones, subscribe to the YouTube channel or sign up for the free journal on this page.";

// slug статті → slug категорії (замінює всі категорії статті на одну)
const POST_CATEGORIES: Record<string, string> = {
  "phone-scam-warning-how-a-72-year-old-nearly-lost-everything": "senior-lifestyle",
  "why-your-adult-children-don-t-call-anymore-and-how-to-fix-it": "family-wisdom",
};

const published = `!(_id in path("drafts.**"))`;

async function main() {
  const tx = client.transaction();

  // 1. Ролі авторів
  const authors: Array<{ _id: string; slug: string }> = await client.fetch(
    `*[_type == "author" && slug.current in $slugs && ${published}]{ _id, "slug": slug.current }`,
    { slugs: Object.keys(ROLES) }
  );
  authors.forEach((a) => tx.patch(a._id, (p) => p.set({ role: ROLES[a.slug] })));

  // 2. FAQ №5 (створено seed-home.ts з фіксованим _id)
  tx.patch("faq-home-5", (p) =>
    p.set({
      body: [
        {
          _type: "block",
          _key: "b5",
          style: "normal",
          markDefs: [],
          children: [{ _type: "span", _key: "s5", text: FAQ5_TEXT, marks: [] }],
        },
      ],
    })
  );

  // 3. Категорії
  const categories: Array<{ _id: string; slug: string }> = await client.fetch(
    `*[_type == "category" && slug.current in $slugs && ${published}]{ _id, "slug": slug.current }`,
    { slugs: [...new Set(Object.values(POST_CATEGORIES))] }
  );
  const posts: Array<{ _id: string; slug: string }> = await client.fetch(
    `*[_type == "post" && slug.current in $slugs && ${published}]{ _id, "slug": slug.current }`,
    { slugs: Object.keys(POST_CATEGORIES) }
  );

  for (const post of posts) {
    const category = categories.find((c) => c.slug === POST_CATEGORIES[post.slug]);
    if (!category) {
      console.warn(`⚠ Не знайдено категорію для ${post.slug}`);
      continue;
    }
    tx.patch(post._id, (p) =>
      p.set({ categories: [{ _type: "reference", _key: "cat1", _ref: category._id }] })
    );
  }

  await tx.commit();
  console.log(`✓ Ролі: ${authors.map((a) => `${a.slug} → ${ROLES[a.slug]}`).join(", ")}`);
  console.log("✓ FAQ №5 оновлено");
  console.log(`✓ Категорії: ${posts.map((p) => `${p.slug} → ${POST_CATEGORIES[p.slug]}`).join(", ")}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
