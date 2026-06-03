// /api/subscribe, the email gate behind the shelf.
// if supabase env vars are set, it stores the email; if not, it still works and
// just returns the download link, so the site never looks broken before the db
// is wired. secrets stay server-side.

export const runtime = "nodejs";

import { PRODUCTS } from "@/lib/products";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let email = "";
  let product = "";
  try {
    const body = await req.json();
    email = String(body?.email ?? "").trim();
    product = String(body?.product ?? "").trim();
  } catch {
    return json({ ok: false, error: "send an email and a product." }, 400);
  }

  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: "that doesn't look like an email." }, 400);
  }

  const match = PRODUCTS.find((p) => p.slug === product);
  if (!match) {
    return json({ ok: false, error: "unknown product." }, 400);
  }

  // best-effort capture. never block the download on it.
  await saveEmail(email, product).catch(() => {});

  return json({ ok: true, download: match.download });
}

async function saveEmail(email: string, product: string): Promise<void> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return; // not configured yet; skip quietly

  await fetch(`${url}/rest/v1/subscribers`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ email, product, created_at: new Date().toISOString() }),
  });
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
