import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
    ],
    formats: ["image/webp"],          // тільки WebP — стабільно і швидко
    deviceSizes: [640, 750, 828, 1080, 1170, 1440, 1920],  // додав 1920 для безпеки
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 31536000,        // безпечно для Sanity CDN
  },
  async headers() {
    return [
      {
        // Базові заголовки безпеки для всіх сторінок.
        // CSP свідомо не задаємо тут: потребує окремого налаштування
        // для GA, reCAPTCHA, YouTube і Sanity Studio.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // SAMEORIGIN, а не DENY: Sanity Presentation вбудовує сайт в iframe /studio
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), browsing-topics=()",
          },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
        ],
      },
      {
        // Тільки те чого Vercel не робить сам — кастомні статичні файли
        source: "/fonts/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
