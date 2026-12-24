import Link from "next/link";
import styles from "./Categories.module.css";
type Category = {
  _id: string;
  title?: string | null;
  slug?: { current?: string | null } | null;
};

type CategoriesProps = {
  categories: Category[] | null | undefined;
};

export function Categories({ categories }: CategoriesProps) {
  if (!categories || categories.length === 0) return null;

  return (
    <div className={styles.wrap}>
      {categories.map((category) => {
        const slug = category?.slug?.current;
        if (!slug) return null;

        return (
          <Link
            key={category._id}
            href={`/category/${slug}`}
            className={styles.tag}
          >
            {category.title}
          </Link>
        );
      })}
    </div>
  );
}