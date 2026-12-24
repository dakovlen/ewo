// Спільний екстрактор YouTube video ID.
// Безпечний і для сервера, і для клієнта — жодних server-only залежностей,
// тож використовується і в YouTubeEmbed (client), і в VideoSchema / youtube.ts (server).

const YT_ID_RE = /^[A-Za-z0-9_-]{11}$/;

/**
 * Витягує 11-символьний YouTube video ID з будь-якого формату URL або з голого ID.
 * Повертає null, якщо коректний ID виділити не вдалося.
 */
export function extractYouTubeId(input: string): string | null {
  if (!input) return null;

  let candidate: string | null = null;

  try {
    const url = new URL(input.trim());
    const host = url.hostname.replace(/^www\./, "");

    if (host === "youtu.be") {
      candidate = url.pathname.slice(1).split("/")[0] || null;
    } else if (host.endsWith("youtube.com")) {
      candidate = url.searchParams.get("v");
      if (!candidate) {
        const m =
          url.pathname.match(/\/embed\/([^/?#]+)/) ||
          url.pathname.match(/\/shorts\/([^/?#]+)/) ||
          url.pathname.match(/\/live\/([^/?#]+)/);
        candidate = m ? m[1] : null;
      }
    }
  } catch {
    // не URL — можливо, це вже голий ID
    candidate = input.trim();
  }

  if (candidate === null) candidate = input.trim();

  return YT_ID_RE.test(candidate) ? candidate : null;
}
