// src/lib/jsonLd.ts
//
// Безпечна серіалізація JSON-LD для <script type="application/ld+json">.
// Звичайний JSON.stringify не екранує "<", тож рядок "</script>" у заголовку
// з Sanity чи в назві відео з YouTube закрив би тег і дав XSS.

const ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/[<>&\u2028\u2029]/g, (ch) => ESCAPES[ch]);
}
