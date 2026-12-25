import { sanityFetch } from "@/sanity/lib/live";
import { ALL_CATEGORIES_QUERY } from "@/sanity/lib/queries";
import { Hero } from "@/components/blocks/Hero/Hero";
import { Breadcrumbs } from "@/components/Breadcrumbs/Breadcrumbs";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { DefaultIcon } from "@/components/icons/categories/DefaultIcon";
import { HealthIcon } from "@/components/icons/categories/Health";
import { NutritionIcon } from "@/components/icons/categories/Nutrition";
import { PuzzleBooksIcon } from "@/components/icons/categories/PuzzleBooks";
import { WisdomIcon } from "@/components/icons/categories/Wisdom";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Categories | Elderly Wisdom",
  description: "Choose a category to explore articles on wisdom, health, inspiration, and life stories for seniors.",
};

const normalizeTitle = (title: string) => title.replace(/\s+/g, "").toLowerCase();

const categoryIcons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  default: DefaultIcon,
  health: HealthIcon,
  nutrition: NutritionIcon,
  puzzlebooks: PuzzleBooksIcon,
  wisdom: WisdomIcon,
};

export default async function Page() {
  const { data: categories } = await sanityFetch({ query: ALL_CATEGORIES_QUERY });

  if (!categories.length) notFound();

  return (
    <>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Categories" }]} />
      <Hero
        title="Categories"
        text="Browse all categories on Elderly Wisdom. Select a topic to discover inspiring stories, helpful advice, and thoughtful reflections tailored for seniors."
      />

      <div className={styles.wrap}>
        <div className={styles.grid}>
          {categories.map((cat) => {
            if (!cat.slug?.current || !cat.title) return null;
            const Icon = categoryIcons[normalizeTitle(cat.title)] || DefaultIcon;

            return (
              <Link
                href={`/category/${cat.slug.current}`}
                key={cat._id}
                className={styles.card}
              >
                <span className={styles.cardHead}>
                  <Icon className={styles.icon} />
                  <h2 className={styles.cardTitle}>{cat.title}</h2>
                </span>
                <span className={styles.cardDesc}>
                  {cat.description || ""}
                </span>
                <span className={styles.cardCta}>
                  View Category
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
