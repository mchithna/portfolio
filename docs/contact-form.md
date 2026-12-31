# Contact form setup

The contact section posts to **`POST /api/contact`** (`src/app/api/contact/route.ts`), which sends mail through **[Resend](https://resend.com)**. There is no separate database yet; delivery is email-only.

## Why you see an error

| Symptom | Cause | Fix |
|--------|--------|-----|
| Banner: “message form is not sending yet” | `RESEND_API_KEY` or `CONTACT_TO_EMAIL` missing | Set both env vars (below) and restart `npm run dev` |
| “Email delivery is not configured…” after submit | Same | Same |
| Resend error about **verified** email/domain | Using `onboarding@resend.dev` without a verified domain | Use your Resend signup email as `CONTACT_TO_EMAIL`, or verify a domain and set `CONTACT_FROM_EMAIL` |
| “Please take a moment…” | Form submitted in under ~0.8s (anti-spam) | Wait a second and try again |
| Field highlights | Name &lt; 2 chars, bad email, or message &lt; 10 chars | Fix the fields shown in red |

## Local setup (about 5 minutes)

1. Create a free [Resend](https://resend.com) account.
2. **API Keys** → create a key → copy it.
3. Create **`E:\Projects\portfolio\.env.local`** (never commit this file):

```env
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=you@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
```

4. Restart the dev server: `npm run dev`.
5. Open the site → Contact → send a test message.

**Sandbox rule:** With `onboarding@resend.dev`, Resend typically only sends to addresses tied to your Resend account. For production, verify your domain in Resend and use e.g. `Portfolio Contact <hello@yourdomain.com>` for `CONTACT_FROM_EMAIL`.

## Production (Vercel)

1. Project → **Settings** → **Environment Variables**.
2. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and (recommended) `CONTACT_FROM_EMAIL` for **Production** (and Preview if you want forms on preview URLs).
3. Redeploy.
4. In Resend, add and verify the domain you use in `CONTACT_FROM_EMAIL`.

## Optional integrations (not required today)

- **DynamoDB inbox** — planned in `docs/aws-backend-integration.md` (store submissions + `/admin/inbox`).
- **Other email providers** — you would replace the `fetch("https://api.resend.com/emails", …)` block in `src/app/api/contact/route.ts` (e.g. SendGrid, Postmark, AWS SES).

## Files to know

| File | Role |
|------|------|
| `src/components/contact-utility.tsx` | Form UI and client validation |
| `src/app/api/contact/route.ts` | Server validation, rate limit, Resend send |
| `src/app/page.tsx` | Sets `contactConfigured` from env vars |
| `env.local.example` | Template for required variables |