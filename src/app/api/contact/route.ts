import { z } from "zod";

const contactPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write a brief message (at least 10 characters).")
    .max(3000, "Message must be 3,000 characters or fewer."),
  website: z.string().optional(),
  startedAt: z.number().optional(),
});

const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX_REQUESTS) {
    rateHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateHits.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, code: "INVALID_JSON", error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = contactPayloadSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return Response.json(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const { name, email, message, website, startedAt } = parsed.data;

  // Basic spam guards: honeypot field and minimum fill time.
  if (website && website.trim().length > 0) {
    return Response.json(
      { ok: false, code: "SPAM_DETECTED", error: "Unable to process this submission." },
      { status: 400 },
    );
  }

  if (typeof startedAt === "number" && Date.now() - startedAt < 800) {
    return Response.json(
      {
        ok: false,
        code: "TOO_FAST",
        error: "Please take a moment to review your message and try again.",
      },
      { status: 429 },
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const clientIp = forwarded?.split(",")[0]?.trim() || "local";
  if (isRateLimited(clientIp)) {
    return Response.json(
      {
        ok: false,
        code: "RATE_LIMITED",
        error: "Too many messages sent recently. Please try again later.",
      },
      { status: 429 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return Response.json(
      {
        ok: false,
        code: "NOT_CONFIGURED",
        error:
          "Email delivery is not configured on the server yet. Please contact me directly by email.",
      },
      { status: 503 },
    );
  }

  try {
    const providerResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `Portfolio inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
    });

    if (!providerResponse.ok) {
      let providerMessage = "";
      try {
        const providerBody = (await providerResponse.json()) as {
          message?: string;
        };
        providerMessage = providerBody.message?.trim() ?? "";
      } catch {
        /* ignore parse errors */
      }

      if (process.env.NODE_ENV === "development" && providerMessage) {
        console.error("[contact] Resend:", providerMessage);
      }

      const sandboxHint =
        fromEmail.includes("onboarding@resend.dev") &&
        providerMessage.toLowerCase().includes("verified")
          ? " With Resend’s test sender, deliveries usually must go to an address on your Resend account until you verify a domain."
          : "";

      return Response.json(
        {
          ok: false,
          code: "DELIVERY_FAILED",
          error:
            (process.env.NODE_ENV === "development" && providerMessage
              ? `${providerMessage}${sandboxHint}`
              : null) ??
            "Something went wrong sending your message. Please try again or reach out directly by email.",
        },
        { status: 502 },
      );
    }

    return Response.json({ ok: true }, { status: 200 });
  } catch {
    return Response.json(
      {
        ok: false,
        code: "DELIVERY_FAILED",
        error:
          "Something went wrong sending your message. Please try again or reach out directly by email.",
      },
      { status: 502 },
    );
  }
}
