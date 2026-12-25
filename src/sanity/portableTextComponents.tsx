import Image from "next/image";
import Link from "next/link";
import { PortableTextComponents } from "next-sanity";
import { urlFor } from "@/sanity/lib/image";
import { YouTubeEmbed } from "@/components/YouTubeEmbed";
import { resolveLink } from "@/lib/resolveLink";
import styles from "./portableTextComponents.module.css";

export const components: PortableTextComponents = {
  types: {
    image: (props) =>
      props.value ? (
        <Image
          className={styles.image}
          src={urlFor(props.value)
            .width(600)
            .height(400)
            .quality(80)
            .auto("format")
            .url()}
          alt={props?.value?.alt || ""}
          width={600}
          height={400}
        />
      ) : null,

    youtubeEmbed: ({ value }) =>
      value?.url ? (
        <YouTubeEmbed url={value.url} title={value.title} />
      ) : (
        <p>Invalid YouTube URL</p>
      ),
  },

  marks: {
    link: ({ children, value }) => {
      const link = resolveLink(value?.href);
      if (link.kind === "internal") {
        return <Link href={link.href}>{children}</Link>;
      }
      if (link.kind === "external") {
        return link.newTab ? (
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        ) : (
          <a href={link.href}>{children}</a>
        );
      }
      return <>{children}</>;
    },

    emailLink: ({ children, value }) =>
      value?.email ? (
        <a href={`mailto:${value.email}`}>
          {children}
        </a>
      ) : (
        <>{children}</>
      ),
  },
};