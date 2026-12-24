import "server-only";

// Серверний хелпер: тягне метадані відео з YouTube Data API v3 одним запитом
// на всі id сторінки. Ключ — лише з process.env.YOUTUBE_API_KEY, ніколи не
// логується і не віддається клієнту. Кеш на добу, тож квота API не витрачається
// на кожен перегляд сторінки.

export type YouTubeVideo = {
  id: string;
  title: string;
  description: string;
  publishedAt: string; // ISO 8601
  duration: string; // ISO 8601, напр. PT12M43S
  thumbnails: string[]; // лише ті, що реально є у відповіді; найкращі першими
  embeddable: boolean;
  privacyStatus: string;
};

type YouTubeApiThumb = { url?: string } | undefined;

type YouTubeApiItem = {
  id?: string;
  snippet?: {
    title?: string;
    description?: string;
    publishedAt?: string;
    thumbnails?: {
      maxres?: YouTubeApiThumb;
      standard?: YouTubeApiThumb;
      high?: YouTubeApiThumb;
      medium?: YouTubeApiThumb;
      default?: YouTubeApiThumb;
    };
  };
  contentDetails?: { duration?: string };
  status?: { embeddable?: boolean; privacyStatus?: string };
};

const API_URL = "https://www.googleapis.com/youtube/v3/videos";
const DESCRIPTION_MAX = 300;
const REQUEST_TIMEOUT_MS = 5000;
const CACHE_SECONDS = 86400; // доба

/** Обрізає текст до max символів по межі слова. */
function truncateAtWord(text: string, max: number): string {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > 0 ? slice.slice(0, lastSpace) : slice;
  return cut.trimEnd() + "…";
}

/**
 * Повертає мапу id → метадані для переданих id (до 50 за раз).
 * Якщо ключа немає, API повернув помилку або час вийшов — повертає порожню мапу
 * (сторінка не падає). Приватні/видалені відео просто відсутні в мапі.
 */
export async function getYouTubeVideos(
  ids: string[]
): Promise<Map<string, YouTubeVideo>> {
  const result = new Map<string, YouTubeVideo>();

  const unique = [...new Set(ids.filter(Boolean))].slice(0, 50);
  if (unique.length === 0) return result;

  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) {
    console.warn(
      `[youtube] YOUTUBE_API_KEY is not set — skipping metadata for ${unique.length} video(s)`
    );
    return result;
  }

  const params = new URLSearchParams({
    part: "snippet,contentDetails,status",
    id: unique.join(","),
    key: apiKey,
  });

  try {
    const res = await fetch(`${API_URL}?${params.toString()}`, {
      next: { revalidate: CACHE_SECONDS, tags: ["youtube"] },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!res.ok) {
      console.warn(
        `[youtube] API responded ${res.status} for ids: ${unique.join(",")}`
      );
      return result;
    }

    const data = (await res.json()) as { items?: YouTubeApiItem[] };

    for (const item of data.items ?? []) {
      const snippet = item.snippet;
      if (!item.id || !snippet) continue;

      const t = snippet.thumbnails;
      const thumbnails = [t?.maxres, t?.standard, t?.high]
        .map((thumb) => thumb?.url)
        .filter((url): url is string => Boolean(url));

      result.set(item.id, {
        id: item.id,
        title: snippet.title ?? "",
        description: truncateAtWord(snippet.description ?? "", DESCRIPTION_MAX),
        publishedAt: snippet.publishedAt ?? "",
        duration: item.contentDetails?.duration ?? "",
        thumbnails,
        embeddable: item.status?.embeddable ?? true,
        privacyStatus: item.status?.privacyStatus ?? "public",
      });
    }
  } catch (err) {
    const reason = err instanceof Error ? err.name : "unknown error";
    console.warn(`[youtube] fetch failed (${reason}) for ids: ${unique.join(",")}`);
    return result;
  }

  // Попередження про id без даних у відповіді (приватне / видалене).
  for (const id of unique) {
    if (!result.has(id)) {
      console.warn(`[youtube] no data for video id ${id} (private or removed?)`);
    }
  }

  return result;
}
