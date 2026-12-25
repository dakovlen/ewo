import { PAGE_QUERYResult } from "@/sanity/types";
import styles from "./Features.module.css";

type FeaturesProps = Extract<
  NonNullable<NonNullable<PAGE_QUERYResult>["content"]>[number],
  { _type: "features" }
>;

export function Features({ features, title }: FeaturesProps) {
  return (
    <section className={styles.section}>
      {title ? <h2 className={styles.title}>{title}</h2> : null}

      {Array.isArray(features) ? (
        <div className={styles.grid}>
          {features.map((feature) => (
            <div key={feature._key} className={styles.item}>
              <h3 className={styles.itemTitle}>{feature.title}</h3>
              <p className={styles.itemText}>{feature.text}</p>
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
