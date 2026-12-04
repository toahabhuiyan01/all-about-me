import { profile } from "@/lib/content";

/**
 * Contact form endpoint.
 *
 * Spam protection (no third-party CAPTCHA needed):
 *  1. Honeypot field — bots fill the hidden "company" input; those messages
 *     are silently dropped with a fake success so bots learn nothing.
 *  2. Time trap — submissions faster than 3s after page load are dropped.
 *  3. Rate limit — 5 requests per 10 minutes per IP, in memory.
 *
 * Delivery: Resend (https://resend.com). Set RESEND_API_KEY and the form
 * emails CONTACT_TO_EMAIL (falls back to the address in content/profile.json).
 * Without a key the route accepts messages in dev and answers 503 in
 * production, so you never silently lose mail you think was delivered.
 */

const RESEND_API = "https://api.resend.com/emails";
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const MIN_FILL_TIME_MS = 3000;

const hits = new Map<string, { count: number; resetAt: number }>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.resetAt < now) {
    hits.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

function badRequest(error: string) {
  return Response.json({ error }, { status: 400 });
}

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return Response.json(
      { error: "Too many messages. Please email me directly." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return badRequest("Invalid request body.");
  }

  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const message = String(body.message ?? "").trim();
  const honeypot = String(body.company ?? "").trim();
  const elapsed = Number(body.elapsed ?? 0);

  if (honeypot || elapsed < MIN_FILL_TIME_MS) {
    // Likely a bot — pretend success, send nothing.
    return Response.json({ ok: true });
  }

  if (!name || !email || !message) {
    return badRequest("Name, email, and message are all required.");
  }
  if (name.length > 100 || email.length > 200 || message.length > 5000) {
    return badRequest("One of the fields is too long.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return badRequest("That email address doesn't look right.");
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || profile.email;

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") {
      return Response.json(
        {
          error:
            "This form isn't configured yet — please email me directly.",
        },
        { status: 503 },
      );
    }
    // Local development: log instead of sending.
    console.log("[contact] (no RESEND_API_KEY) message from", email, message);
    return Response.json({ ok: true });
  }

  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Form <onboarding@resend.dev>";

  const resendRes = await fetch(RESEND_API, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio message from ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    }),
  }).catch(() => null);

  if (!resendRes || !resendRes.ok) {
    const detail = resendRes ? await resendRes.text().catch(() => "") : "";
    console.error("[contact] Resend failed:", detail);
    return Response.json(
      { error: "Couldn't send the message. Please email me directly." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
