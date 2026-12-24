// Серверний компонент (async): будує VideoObject для кожного youtubeEmbed у статті.
// Дані беруться з реального відео на YouTube (Data API). Якщо API недоступний —
// fallback на дані статті з безпечним прев'ю hqdefault.
import React from "react";
import { serializeJsonLd } from "@/lib/jsonLd";
import { extractYouTubeId } from "@/lib/youtubeId";
import { getYouTubeVideos, type YouTubeVideo } from "@/lib/youtube";

type PTBlock = {
  _type?: string;
  url?: string;
};

function toISO(d?: string | Date) {
  if (!d) return undefined;
  const date = typeof d === "string" ? new Date(d) : d;
  return isNaN(date.getTime()) ? undefined : date.toISOString();
}

function urls(id: string) {
  return {
    watchUrl: `https://www.youtube.com/watch?v=${id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    hqdefault: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
}

/** VideoObject з реальних даних YouTube. */
function buildFromApi(
  video: YouTubeVideo,
  pageUrl: string | undefined
): Record<string, unknown> {
  const { watchUrl, embedUrl, hqdefault } = urls(video.id);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": watchUrl,
    url: pageUrl,
    name: video.title,
    description: video.description,
    uploadDate: video.publishedAt || undefined,
    ...(video.duration ? { duration: video.duration } : {}),
    thumbnailUrl: video.thumbnails.length ? video.thumbnails : [hqdefault],
    embedUrl,
    contentUrl: watchUrl,
    potentialAction: { "@type": "WatchAction", target: watchUrl },
  };
}

/** VideoObject fallback — дані статті, прев'ю лише hqdefault (існує завжди). */
function buildFallback(
  id: string,
  args: { pageUrl?: string; title: string; description: string; uploadDate?: string | Date }
): Record<string, unknown> {
  const { watchUrl, embedUrl, hqdefault } = urls(id);
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": watchUrl,
    url: args.pageUrl,
    name: args.title,
    description: args.description,
    uploadDate: toISO(args.uploadDate),
    thumbnailUrl: [hqdefault],
    embedUrl,
    contentUrl: watchUrl,
    potentialAction: { "@type": "WatchAction", target: watchUrl },
  };
}

export async function VideoSchema(props: {
  body: unknown;
  pageUrl?: string;
  defaultTitle: string;
  defaultDescription?: string;
  defaultUploadDate?: string | Date;
}) {
  const { body, pageUrl, defaultTitle, defaultDescription, defaultUploadDate } = props;

  const blocks: PTBlock[] = Array.isArray(body) ? (body as PTBlock[]) : [];

  // Збираємо унікальні id усіх youtubeEmbed у тілі статті.
  const uniqueIds = [
    ...new Set(
      blocks
        .filter((b) => b?._type === "youtubeEmbed" && b.url)
        .map((b) => extractYouTubeId(b.url!))
        .filter((id): id is string => Boolean(id))
    ),
  ];

  if (uniqueIds.length === 0) return null;

  const videos = await getYouTubeVideos(uniqueIds);
  // Порожня мапа означає, що API не консультувався (немає ключа / помилка) →
  // fallback для всіх. Непорожня означає, що API відповів, тож відсутній у ній id —
  // це приватне/видалене відео, яке треба пропустити.
  const apiAvailable = videos.size > 0;

  const items: Record<string, unknown>[] = [];

  for (const id of uniqueIds) {
    const video = videos.get(id);

    if (video) {
      // Приватне, видалене або невбудовуване — не виводимо взагалі.
      if (!video.embeddable || video.privacyStatus === "private") continue;
      items.push(buildFromApi(video, pageUrl));
    } else if (!apiAvailable) {
      items.push(
        buildFallback(id, {
          pageUrl,
          title: defaultTitle,
          description: defaultDescription || defaultTitle,
          uploadDate: defaultUploadDate,
        })
      );
    }
    // else: API працює, але цього id немає у відповіді → пропускаємо.
  }

  if (items.length === 0) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(items.length === 1 ? items[0] : items),
      }}
    />
  );
}
