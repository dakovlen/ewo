// src/app/api/subscribe/route.ts
//
// Підписка на розсилку / журнал: валідація → reCAPTCHA v3 → Brevo.
// Клієнту повертаються лише загальні повідомлення; деталі — тільки в логах.

import { NextRequest, NextResponse } from "next/server";
import validator from "validator";
import { addContactToBrevo } from "@/lib/brevo";

const RECAPTCHA_ACTION = "subscribe";
const RECAPTCHA_MIN_SCORE = 0.5;
const MAX_EMAIL_LENGTH = 254;
const MAX_TOKEN_LENGTH = 4096;

type RecaptchaResponse = {
  success: boolean;
  score?: number;
  action?: string;
  hostname?: string;
  "error-codes"?: string[];
};

function badRequest(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

async function verifyRecaptcha(token: string, remoteIp: string | null): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    console.error("[subscribe] RECAPTCHA_SECRET_KEY is not set");
    return false; // fail closed
  }

  const body = new URLSearchParams({ secret, response: token });
  if (remoteIp) body.set("remoteip", remoteIp);

  const res = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[subscribe] siteverify HTTP", res.status);
    return false;
  }

  const data = (await res.json()) as RecaptchaResponse;
  const ok =
    data.success &&
    data.action === RECAPTCHA_ACTION &&
    typeof data.score === "number" &&
    data.score >= RECAPTCHA_MIN_SCORE;

  if (!ok) {
    console.warn("[subscribe] reCAPTCHA rejected", {
      success: data.success,
      action: data.action,
      score: data.score,
      hostname: data.hostname,
      errors: data["error-codes"],
    });
  }
  return ok;
}

export async function POST(req: NextRequest) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return badRequest("Invalid request");
  }

  const { email: rawEmail, token } = (payload ?? {}) as { email?: unknown; token?: unknown };

  if (typeof rawEmail !== "string" || !rawEmail.trim()) {
    return badRequest("Email is required");
  }
  const email = rawEmail.trim().toLowerCase();
  if (email.length > MAX_EMAIL_LENGTH || !validator.isEmail(email)) {
    return badRequest("Invalid email address");
  }
  if (typeof token !== "string" || !token || token.length > MAX_TOKEN_LENGTH) {
    return badRequest("Failed reCAPTCHA verification");
  }

  try {
    const remoteIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;
    if (!(await verifyRecaptcha(token, remoteIp))) {
      return badRequest("Failed reCAPTCHA verification");
    }

    await addContactToBrevo(email);
    return NextResponse.json({ message: "Subscription successful" }, { status: 200 });
  } catch (err) {
    console.error("[subscribe] error:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
