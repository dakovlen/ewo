import { NextRequest, NextResponse } from "next/server";
import { writeClient } from "@/sanity/lib/writeClient";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Відсіюємо ботів і прев'ю-краулери — рахуємо лише живих людей.
const BOT_RE =
  /bot|crawl|spider|slurp|facebookexternalhit|embedly|quora|pinterest|vkshare|whatsapp|telegram|discord|twitter|linkedin|google|bing|apple|yandex|duckduck/i;

// Дістаємо URL завантаженого в Sanity файлу.
const RESOURCE_QUERY = `*[_type == "resource" && slug.current == $slug][0]{ _id, "fileUrl": file.asset->url }`;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const origin = req.nextUrl.origin;

  let resource: { _id: string; fileUrl: string | null } | null = null;
  try {
    resource = await writeClient.fetch(RESOURCE_QUERY, { slug });
  } catch (err) {
    console.error("[/d] lookup failed:", err);
  }

  // Невідомий лінк або файл ще не завантажено → на головну.
  if (!resource?.fileUrl) {
    return NextResponse.redirect(new URL("/", origin), { status: 302 });
  }

  // Захист від open-redirect: редіректимо тільки на Sanity CDN.
  let target: URL;
  try {
    target = new URL(resource.fileUrl);
    if (target.hostname !== "cdn.sanity.io") throw new Error("unexpected host");
  } catch {
    return NextResponse.redirect(new URL("/", origin), { status: 302 });
  }

  const ua = req.headers.get("user-agent") || "";
  if (!BOT_RE.test(ua)) {
    try {
      await writeClient
        .patch(resource._id)
        .setIfMissing({ opens: 0 })
        .inc({ opens: 1 })
        .commit({ visibility: "async" });
    } catch (err) {
      // Збій лічильника НЕ має заважати людині отримати файл.
      console.error("[/d] increment failed:", err);
    }
  }

  const res = NextResponse.redirect(target, { status: 302 });
  res.headers.set("Cache-Control", "no-store");
  return res;
}