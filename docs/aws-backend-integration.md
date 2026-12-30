# Portfolio Backend & Admin Portal Integration Guide (Always-Free Stack)

This document specifies how to add a full backend and `/admin` portal to this Next.js 16 portfolio using **Always-Free** cloud services—so all portfolio content, case studies, skill stickers, and media can be managed without code changes.

---

## 1. Locked-In Stack & Cost Guardrails

| Layer | Service | Free Tier Limit | Guardrail |
|---|---|---|---|
| **Hosting** | Vercel Hobby | Always Free | Native Next.js 16 (`cacheComponents`) + free HTTPS + custom `.tech` domain |
| **Database** | AWS DynamoDB | Always Free: 25 GB, 25 RCU / 25 WCU | **Must use Provisioned mode** (set `5 RCU / 5 WCU`), *not* On-Demand |
| **Admin Auth** | AWS Cognito | Always Free: 50,000 MAUs | Disable public self-registration; create 1 admin user + enable TOTP MFA |
| **Media / Files** | Cloudflare R2 | Always Free: 10 GB storage, \$0 egress | S3-compatible API (`@aws-sdk/client-s3`); store relative keys in DB |
| **Email** | Resend | Always Free: 3,000 emails/mo | Already integrated in `src/app/api/contact/route.ts`; also log to DynamoDB |
| **Cost Safety** | AWS Budgets | Always Free: 2 budgets | Create a **\$1.00/mo** zero-spend alert before provisioning resources |

> **Domain note (`.tech`):** Free for 12 months. Disable auto-renew at your registrar so you aren't charged standard renewal rates later. Keep media URLs driven by `NEXT_PUBLIC_MEDIA_BASE_URL` so switching domains later requires changing one env var.

---

## 2. Architecture Overview

```mermaid
flowchart LR
  Visitor["Public Visitor (.tech)"] --> Vercel["Next.js 16 (Vercel Hobby)"]
  Vercel -->|"use cache + cacheTag"| DDB["AWS DynamoDB (Single Table)"]
  Visitor -->|"Images & resume.pdf"| R2["Cloudflare R2"]

  Admin["Admin (/admin)"] -->|"OAuth2 / PKCE + MFA"| Cognito["AWS Cognito"]
  Admin -->|"Server Actions + updateTag()"| Vercel
  Vercel -->|"Verify JWT (aws-jwt-verify)"| Cognito
  Vercel -->|"Read/Write"| DDB
  Vercel -->|"Presigned PUT URL"| R2
  Admin -->|"Direct Upload"| R2
```

- **Public reads** are cached with Next.js 16 `'use cache'` + `cacheTag()`. Visitors hit cached responses with near-zero DynamoDB usage.
- **Admin writes** run through authenticated Server Actions, validate with the existing Zod schemas in `content/schema.ts`, write to DynamoDB, and call `updateTag()` for instant live updates without redeploying.
- **Local fallback:** When `DYNAMODB_TABLE_NAME` is unset, data loaders fall back to the local `content/*.ts` files so local dev works out of the box.

---

## 3. AWS Infrastructure Setup

Use one region for all AWS resources (e.g., `ap-south-1` Mumbai or `ap-southeast-1` Singapore for low latency from Colombo, LK).

### 3.1 AWS Budgets (Do First)
- Create a monthly Cost Budget set to **\$1.00** with email alerts at 50% and 100% forecasted/actual spend.

### 3.2 DynamoDB Single-Table Design
Create table: **`portfolio-content`**
- **Partition Key:** `PK` (String)
- **Sort Key:** `SK` (String)
- **Capacity Mode:** **Provisioned** — `5 RCU` / `5 WCU` (disable auto-scaling to stay strictly within Always Free `25/25`).
- **Encryption:** AWS owned key (free).
- **GSIs:** None required (all access patterns are direct `GetItem` or `Query` on `PK`).

#### Key Schema & Access Patterns

| Domain | `PK` | `SK` | Payload / Notes |
|---|---|---|---|
| **Profile** | `PROFILE` | `MAIN` | `Profile` object (`content/schema.ts`) + `updatedAt` |
| **Projects** | `PROJECT` | `ITEM#<slug>` | `Project` object + `sortOrder` (number) + `updatedAt` |
| **Case Studies** | `CASESTUDY` | `SLUG#<slug>` | `{ slug, markdown, updatedAt }` (replaces static `.mdx` imports) |
| **Certifications** | `CERT` | `ITEM#<id>` | `Certification` object + `sortOrder` + `updatedAt` |
| **Education** | `EDUCATION` | `MAIN` | `Education` object (`degree`, `clubs`, `milestones`) + `updatedAt` |
| **Skills & Stickers** | `SKILL` | `ITEM#<id>` | `Skill` object (incl. `sticker: { x, y, scale, rotate, zIndex }`) + `sortOrder` |
| **Contact Inbox** | `CONTACT` | `MSG#<ISO-timestamp>#<uuid>` | `{ id, name, email, message, read, createdAt }` (newest-first with `ScanIndexForward: false`) |

### 3.3 Amazon Cognito (Admin Auth)
Create a Cognito User Pool: **`portfolio-admin-pool`**
- **Sign-in identifier:** Email
- **Self-registration:** **Disabled** (admin-only creation)
- **MFA:** Optional or Required via **TOTP Authenticator App** (free; avoid SMS MFA which costs per SMS)
- **App Client:** `portfolio-web-admin` (Confidential client with client secret, or Public client with PKCE)
  - **OAuth 2.0 flow:** Authorization Code Grant
  - **Scopes:** `openid`, `email`, `profile`
  - **Allowed Callback URLs:**
    - `http://localhost:3000/api/auth/callback`
    - `https://<yourdomain>.tech/api/auth/callback`
  - **Allowed Sign-out URLs:**
    - `http://localhost:3000`
    - `https://<yourdomain>.tech`
- **Create 1 User:** Create your admin email via AWS Console/CLI and set a permanent password.

### 3.4 Least-Privilege IAM User (for Vercel / Next.js)
Create IAM user **`portfolio-app-runtime`** with **only** this inline policy scoped to your table ARN:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PortfolioDynamoDBAccess",
      "Effect": "Allow",
      "Action": [
        "dynamodb:GetItem",
        "dynamodb:PutItem",
        "dynamodb:UpdateItem",
        "dynamodb:DeleteItem",
        "dynamodb:Query",
        "dynamodb:BatchWriteItem"
      ],
      "Resource": "arn:aws:dynamodb:<REGION>:<ACCOUNT_ID>:table/portfolio-content"
    }
  ]
}
```

Generate one Access Key pair for Vercel env vars. (Optionally manage infra in an `infra/` Terraform/CDK directory later.)

---

## 4. Cloudflare R2 Media Setup

1. Create R2 bucket: **`portfolio-media`**.
2. Enable public read access via custom domain `assets.<yourdomain>.tech` (or Cloudflare's managed `pub-*.r2.dev` URL).
3. Configure **CORS** on the bucket to allow direct browser uploads via presigned `PUT` URLs:
   - `AllowedOrigins`: `["http://localhost:3000", "https://<yourdomain>.tech"]`
   - `AllowedMethods`: `["PUT", "GET", "HEAD"]`
   - `AllowedHeaders`: `["Content-Type"]`
4. Create an **R2 API Token** with **Object Read & Write** scoped *only* to `portfolio-media`.
5. **Key conventions** (store only the key in DynamoDB; resolve full URL with `NEXT_PUBLIC_MEDIA_BASE_URL`):
   - Project screenshots: `projects/<slug>/<uuid>.<ext>`
   - Certification images: `certs/<id>/<uuid>.<ext>`
   - Custom skill icons: `skills/<id>/<uuid>.<ext>`
   - Resume PDF: `resume/resume.pdf` (overwrite in place or versioned key stored in `profile.resumePath`)
6. **Upload security:** `/api/admin/upload` must verify the Cognito session, enforce an allowlist of MIME types (`image/webp`, `image/png`, `image/jpeg`, `image/svg+xml`, `application/pdf`) and max size (e.g., 5 MB), and return a short-lived (60s) presigned `PUT` URL.

---

## 5. Next.js 16 Application Integration

### 5.1 Packages to Install
```bash
npm install @aws-sdk/client-dynamodb @aws-sdk/lib-dynamodb @aws-sdk/client-s3 @aws-sdk/s3-request-presigner aws-jwt-verify react-markdown remark-gfm
```

### 5.2 New Files to Create

| File | Responsibility |
|---|---|
| `src/lib/aws/dynamodb.ts` | Singleton `DynamoDBDocumentClient` configured from env vars. |
| `src/lib/r2.ts` | S3-compatible client pointed at `https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com` + `createPresignedUploadUrl()` + `resolveMediaUrl(keyOrUrl)`. |
| `src/lib/auth/cognito.ts` | Cognito Hosted UI OAuth2 code exchange, `aws-jwt-verify` ID/Access token verification, `HttpOnly; Secure; SameSite=Lax` cookie helpers, and `requireAdmin()` guard. |
| `src/lib/portfolio-data.ts` | Cached data loaders using `'use cache'` + `cacheTag()` for `getProfile()`, `getProjects()`, `getProjectBySlug()`, `getCaseStudy()`, `getCertifications()`, `getEducation()`, `getSkills()`. Falls back to `content/*.ts` if DB is unconfigured. |
| `src/app/api/auth/login/route.ts` | Redirects to Cognito Hosted UI with PKCE `state`/`code_challenge`. |
| `src/app/api/auth/callback/route.ts` | Exchanges auth code for tokens, verifies JWT, sets `HttpOnly` session cookie, redirects to `/admin`. |
| `src/app/api/auth/logout/route.ts` | Clears session cookie and redirects to Cognito logout endpoint. |
| `src/app/api/admin/upload/route.ts` | Authenticated presigned R2 `PUT` URL generator. |
| `src/app/admin/**` | Protected admin portal (see Section 6). |
| `scripts/seed-dynamodb.ts` | One-time idempotent script (`npx tsx scripts/seed-dynamodb.ts`) that seeds DynamoDB from `content/*.ts` and `content/projects/todo-flagship.mdx`. |

### 5.3 Existing Files to Update

- **`content/schema.ts`**:
  - Add optional `sortOrder: z.number().int().optional()` to `projectSchema`, `certificationSchema`, `skillSchema`.
  - Add `contactMessageSchema` and `caseStudySchema`.
- **`src/app/page.tsx`** & **`src/app/layout.tsx`**:
  - Replace static `content/*` imports with `await getProfile()`, `await getProjects()`, `await getCertifications()`, `await getEducation()`, `await getSkills()`.
  - Use `generateMetadata()` in `layout.tsx` so `<title>` and description reflect DB profile edits.
- **`src/app/projects/page.tsx`** & **`src/app/projects/[slug]/page.tsx`**:
  - Fetch project + Markdown case study from `portfolio-data.ts` instead of hardcoded `caseStudies` MDX map; render Markdown safely via `react-markdown` + `remark-gfm`.
- **`src/app/api/contact/route.ts`**:
  - On valid submission (before/alongside Resend email), write message item to DynamoDB (`PK: "CONTACT"`, `SK: "MSG#<iso>#<uuid>"`).
- **`next.config.ts`**:
  - Add `images.remotePatterns` for your R2 domain (`assets.<yourdomain>.tech` / `*.r2.dev`) if using `next/image`.

### 5.4 Next.js 16 Caching Pattern (Important)
This repo uses `cacheComponents: true` (`next@16.5.3`). Use the Next.js 16 APIs:

```ts
// src/lib/portfolio-data.ts
import { cacheTag, cacheLife } from "next/cache";

export async function getProjects() {
  "use cache";
  cacheTag("portfolio:projects");
  cacheLife("max");
  // Query DynamoDB (PK = "PROJECT"), validate with projectSchema, sort by sortOrder
}
```

```ts
// Inside any Admin Server Action ("use server")
import { updateTag } from "next/cache";

await requireAdmin(); // ALWAYS enforce auth inside every Server Action
// Validate with Zod -> PutItem/UpdateItem/DeleteItem in DynamoDB
updateTag("portfolio:projects"); // Immediate read-your-own-writes invalidation
```

*(If invalidating from a Route Handler instead of a Server Action, use the 2-arg form `revalidateTag("portfolio:projects", "max")`—single-arg `revalidateTag` is deprecated in Next.js 16.)*

**Cache tags to use:** `portfolio:profile`, `portfolio:projects`, `portfolio:casestudy:<slug>`, `portfolio:certifications`, `portfolio:education`, `portfolio:skills`.

---

## 6. Admin Portal (`/admin`) Functional Spec

Protect `/admin/layout.tsx` with `requireAdmin()` (redirects to `/api/auth/login` if unauthenticated) **and** call `requireAdmin()` at the top of every Server Action and `/api/admin/*` route.

| Tab / Route | Capabilities |
|---|---|
| **`/admin` (Overview)** | Content counts, unread contact messages count, quick links, and manual "Revalidate All" button. |
| **`/admin/profile`** | Edit all `profileSchema` fields + upload/replace `resume.pdf` to R2. |
| **`/admin/projects`** | Create, edit, delete, reorder, toggle `featured`, upload preview/screenshots to R2, manage `stackGroups`, `architecture.tradeoffs`, and edit the **Markdown case study** with live preview. |
| **`/admin/certifications`** | Create, edit, delete, reorder, toggle `featured`, upload badge/certificate image to R2. |
| **`/admin/education`** | Edit degree details & modules, add/edit/remove clubs, and manage System History `milestones` (`main` / `leadership` / `technical` branches). |
| **`/admin/skills`** | CRUD skills (`category`, `tier`, `icon`, custom `iconUrl` upload) + **Interactive MC-98 Tower Sticker Editor** (drag stickers over the tower image to visually update normalized `0–100%` `x`, `y`, `scale`, `rotate`, `zIndex`). |
| **`/admin/inbox`** | View contact form submissions saved in DynamoDB, mark as read/unread, delete spam. |

---

## 7. Environment Variables

Add to `.env.local` (never commit) and Vercel Project Settings:

```env
# AWS DynamoDB
AWS_REGION=ap-south-1
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
DYNAMODB_TABLE_NAME=portfolio-content

# AWS Cognito
COGNITO_REGION=ap-south-1
COGNITO_USER_POOL_ID=
COGNITO_CLIENT_ID=
COGNITO_CLIENT_SECRET=
COGNITO_DOMAIN=https://<your-prefix>.auth.ap-south-1.amazoncognito.com
APP_BASE_URL=http://localhost:3000 # https://<yourdomain>.tech in prod

# Cloudflare R2
R2_ACCOUNT_ID=
R2_ACCESS_KEY_ID=
R2_SECRET_ACCESS_KEY=
R2_BUCKET_NAME=portfolio-media
NEXT_PUBLIC_MEDIA_BASE_URL=https://assets.<yourdomain>.tech

# Existing Contact Email (Resend)
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
```

---

## 8. Deployment & Verification Checklist

1. **Provision AWS:** Set \$1 Budget alert → Create `portfolio-content` DynamoDB table (Provisioned `5/5`) → Create Cognito User Pool (self-signup off, 1 admin user, TOTP MFA) → Create least-privilege IAM user.
2. **Provision Cloudflare R2:** Create `portfolio-media` bucket → Configure public domain + CORS → Create scoped API token.
3. **Seed Data:** Run `npx tsx scripts/seed-dynamodb.ts` to populate DynamoDB from `content/*.ts`.
4. **Deploy to Vercel:** Connect GitHub repo → Add production env vars → Attach `.tech` domain + `assets.<yourdomain>.tech` CNAME for R2 → Add production `.tech` URLs to Cognito callbacks & R2 CORS.
5. **Verify End-to-End:**
   - Unauthenticated `GET /admin` redirects to Cognito login; unauthenticated Server Action / `/api/admin/upload` returns `401`.
   - Login with Cognito + MFA succeeds and sets `HttpOnly; Secure` cookie.
   - Editing profile/project/skill sticker in `/admin` updates the public site immediately via `updateTag()`.
   - Uploading a screenshot & `resume.pdf` stores in R2 and loads via `NEXT_PUBLIC_MEDIA_BASE_URL`.
   - Submitting the contact form sends via Resend *and* appears in `/admin/inbox`.
   - Confirm DynamoDB shows **Provisioned (5 RCU / 5 WCU)** and AWS Billing shows **\$0.00**.
