// src/lib/getRecaptchaToken.ts
//
// reCAPTCHA v3 завантажується ліниво: скрипт (~150 КБ JS + iframe) підтягується
// лише коли людина починає взаємодіяти з формою (focus на полі email) або,
// в крайньому разі, під час сабміту. Раніше він вантажився на кожній сторінці
// одразу після гідрації й погіршував TBT / INP у PageSpeed.

type Grecaptcha = {
  ready: (cb: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: Grecaptcha;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ?? "";

let loadPromise: Promise<Grecaptcha> | null = null;

export function loadRecaptcha(): Promise<Grecaptcha> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("reCAPTCHA is only available in the browser"));
  }
  if (window.grecaptcha) return Promise.resolve(window.grecaptcha);
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<Grecaptcha>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    script.async = true;
    script.onload = () =>
      window.grecaptcha ? resolve(window.grecaptcha) : reject(new Error("reCAPTCHA failed to initialise"));
    script.onerror = () => {
      loadPromise = null; // дозволяємо повторну спробу
      reject(new Error("reCAPTCHA failed to load"));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

export async function getRecaptchaToken(action: string): Promise<string> {
  const grecaptcha = await loadRecaptcha();
  return new Promise((resolve, reject) => {
    grecaptcha.ready(() => {
      grecaptcha.execute(SITE_KEY, { action }).then(resolve).catch(reject);
    });
  });
}
