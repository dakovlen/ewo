import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import { PAGE_QUERYResult } from "@/sanity/types";
import { stegaClean } from "next-sanity";
import styles from "./SplitImage.module.css";

type SplitImageProps = Extract<
  NonNullable<NonNullable<PAGE_QUERYResult>["content"]>[number],
  { _type: "splitImage" }
>;

export function SplitImage({ title, image, orientation }: SplitImageProps) {
  return (
    <section
      className={styles.section}
      data-orientation={stegaClean(orientation) || "imageLeft"}
    >
      {image ? (
        <Image
          className={styles.image}
          src={urlFor(image).width(800).height(600).url()}
          width={800}
          height={600}
          alt={title || "Split image"}
        />
      ) : null}
      <div className={styles.textCol}>
        {title ? <h2 className={styles.title}>{title}</h2> : null}
      </div>
    </section>
  );
}
