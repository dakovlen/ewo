"use client";

// src/components/SanityImage/SanityImage.tsx
//
// next/image для зображень із Sanity: файли йдуть напряму з Sanity CDN
// у потрібній ширині й форматі (auto=format → AVIF/WebP), без проміжного
// /_next/image. Це прибирає зайвий запит і повторне стиснення вже стиснутого
// файлу та не витрачає ліміт Vercel Image Optimization.
//
// src — готовий URL з urlFor(...).url(). Якщо в ньому є w і h (кроп під
// пропорцію), loader зберігає цю пропорцію для кожної ширини в srcset.

import Image, { type ImageProps, type ImageLoaderProps } from "next/image";

function sanityLoader({ src, width, quality }: ImageLoaderProps): string {
  const url = new URL(src);
  const params = url.searchParams;

  const origW = Number(params.get("w"));
  const origH = Number(params.get("h"));
  if (origW && origH) {
    params.set("h", String(Math.round((origH * width) / origW)));
  }

  params.set("w", String(width));
  params.set("q", String(quality ?? 75));
  params.set("auto", "format");
  if (!params.has("fit")) params.set("fit", "max");

  return url.toString();
}

export function SanityImage(props: Omit<ImageProps, "loader">) {
  // eslint-disable-next-line jsx-a11y/alt-text -- alt передається через props
  return <Image {...props} loader={sanityLoader} />;
}
