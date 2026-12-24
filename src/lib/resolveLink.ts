const SITE_HOSTS = new Set(["elderlywisdom.org", "www.elderlywisdom.org"]);
const SAFE_SCHEMES = new Set(["http:", "https:", "mailto:", "tel:"]);

export type ResolvedLink =
  | { kind: "internal"; href: string }
  | { kind: "external"; href: string; newTab: boolean }
  | { kind: "invalid" };

/**
 * Classifies a link from Sanity.
 * - Our own domain (absolute or relative) → internal, returned as a relative path
 *   so it is rendered with next/link and opens in the same tab.
 * - http(s)/mailto/tel elsewhere → external.
 * - Anything else (javascript:, data:, empty) → invalid, rendered as plain text.
 */
export function resolveLink(raw: unknown): ResolvedLink {
  if (typeof raw !== "string") return { kind: "invalid" };
  const href = raw.trim();
  if (!href) return { kind: "invalid" };

  // Relative links and in-page anchors are ours by definition.
  if (href.startsWith("#") || (href.startsWith("/") && !href.startsWith("//"))) {
    return { kind: "internal", href };
  }

  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return { kind: "invalid" };
  }

  if (!SAFE_SCHEMES.has(url.protocol)) return { kind: "invalid" };

  if ((url.protocol === "https:" || url.protocol === "http:") && SITE_HOSTS.has(url.hostname)) {
    return { kind: "internal", href: `${url.pathname}${url.search}${url.hash}` || "/" };
  }

  // mailto:/tel: open the mail or phone app, not a new tab.
  const newTab = url.protocol === "https:" || url.protocol === "http:";
  return { kind: "external", href: url.toString(), newTab };
}
