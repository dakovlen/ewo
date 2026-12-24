// src/lib/brevo.ts
//
// Додавання підписника в Brevo.
//
// Double opt-in (рекомендовано для GDPR): якщо задані BREVO_DOI_TEMPLATE_ID і
// BREVO_DOI_REDIRECT_URL, Brevo спершу надсилає лист-підтвердження, і контакт
// потрапляє в список лише після кліку. Без цих змінних — пряме додавання, як раніше.

const BREVO_API = "https://api.brevo.com/v3";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}

async function brevoPost(path: string, body: unknown): Promise<void> {
  const res = await fetch(`${BREVO_API}${path}`, {
    method: "POST",
    headers: {
      "api-key": requireEnv("BREVO_API_KEY"),
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });

  if (res.ok) return;

  const text = await res.text();
  let message = `Brevo error: ${res.status}`;
  try {
    const data = JSON.parse(text) as { code?: string; message?: string };
    // Контакт уже існує — для нас це успіх
    if (data.code === "duplicate_parameter") return;
    if (data.message) message = `Brevo error ${res.status}: ${data.message}`;
  } catch {
    // відповідь не JSON — лишаємо загальне повідомлення
  }
  throw new Error(message);
}

export async function addContactToBrevo(email: string): Promise<void> {
  const listId = Number(requireEnv("BREVO_LIST_ID"));
  const doiTemplateId = process.env.BREVO_DOI_TEMPLATE_ID;
  const doiRedirectUrl = process.env.BREVO_DOI_REDIRECT_URL;

  if (doiTemplateId && doiRedirectUrl) {
    await brevoPost("/contacts/doubleOptinConfirmation", {
      email,
      includeListIds: [listId],
      templateId: Number(doiTemplateId),
      redirectionUrl: doiRedirectUrl,
    });
    return;
  }

  await brevoPost("/contacts", {
    email,
    listIds: [listId],
    updateEnabled: true,
  });
}
