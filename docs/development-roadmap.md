# Portfolio Development Roadmap

A phased plan to launch the portfolio quickly with real content, then add the Always-Free AWS + Cloudflare R2 backend and `/admin` portal without rewriting the frontend.

> **Backend Technical Spec:** See [aws-backend-integration.md](./aws-backend-integration.md) for the full DynamoDB, Cognito, Cloudflare R2, and Next.js 16 integration guide.

---

## Development Rules (Apply Across All Phases)

1. **Data stays in `content/*.ts` (Phase 1) → DynamoDB (Phase 2).** Never hardcode personal data, projects, or credentials directly inside React components. Keep every entry valid against `content/schema.ts` so it seeds cleanly into DynamoDB later.
2. **Keep UI components props-only.** Components (`HeroLanding`, `ProjectsArchive`, `CredentialManager`, `EducationTimeline`, `SkillsSection`, `ContactUtility`) receive data via props from server pages (`src/app/page.tsx`, `src/app/projects/**`), keeping the UI decoupled from the data source.
3. **Branch discipline.** Keep `main` always deployable and live on your `.tech` domain. Build Phase 2 on a dedicated branch (`feat/aws-backend`) and test on Vercel Preview Deployments before merging.
4. **Never hardcode your `.tech` domain in data.** Store relative paths/keys so switching domains after the 1-year free period requires only an env var update.

---

## Phase 1: Static Launch (Ship Now on `main`)

**Goal:** Get a polished, fast, live portfolio online on your `.tech` domain immediately.

### Checklist
- [ ] **Content:** Replace all `[TODO]` placeholders with real details in:
  - `content/profile.ts`
  - `content/projects.ts` & `content/projects/*.mdx`
  - `content/certifications.ts`
  - `content/education.ts`
  - `content/skills.ts`
- [ ] **Assets:** Add real `public/resume.pdf`, project screenshots, and certification images under `public/`.
- [ ] **Local QA:** Run `npm run build` and `npm run lint` to verify zero TypeScript, Zod schema, or build errors.
- [ ] **Deploy to Vercel Hobby:**
  - Connect the GitHub repo (`main` branch).
  - Add Resend env vars (`RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`) so `src/app/api/contact/route.ts` delivers messages.
- [ ] **Custom Domain:**
  - Attach your `.tech` domain in Vercel and verify HTTPS.
  - **Disable auto-renew** at your domain registrar and set a calendar reminder ~11 months out.
- [ ] **Live Smoke Test:** Verify all links, resume download, responsive layout, light/dark theme, animations, and contact form delivery.

---

## Phase 2: Always-Free Backend & `/admin` Portal (`feat/aws-backend`)

**Goal:** Manage all portfolio content, Markdown case studies, MC-98 tower skill stickers, and media uploads through `/admin` with zero code changes—at \$0/month forever.

### Checklist
- [ ] **Create Branch:** `git checkout -b feat/aws-backend`
- [ ] **Cloud Provisioning** *(follow [aws-backend-integration.md](./aws-backend-integration.md))*
  - Set a **\$1.00 AWS Budget** alert.
  - Provision **AWS DynamoDB** (`portfolio-content`, **Provisioned `5 RCU / 5 WCU`**).
  - Provision **AWS Cognito** User Pool (self-signup disabled, 1 admin user, TOTP MFA).
  - Create least-privilege IAM user scoped strictly to the DynamoDB table ARN.
  - Provision **Cloudflare R2** (`portfolio-media`), custom domain (`assets.<yourdomain>.tech`), CORS, and scoped API token.
- [ ] **Data Layer & Caching:**
  - Build `src/lib/aws/dynamodb.ts`, `src/lib/r2.ts`, `src/lib/auth/cognito.ts`, and `src/lib/portfolio-data.ts` (`'use cache'` + `cacheTag()`, falling back to `content/*.ts` when unconfigured).
  - Run `scripts/seed-dynamodb.ts` to import all Phase 1 `content/*.ts` data into DynamoDB.
  - Migrate project case studies from static MDX imports to Markdown stored in DynamoDB.
  - Log incoming contact submissions from `src/app/api/contact/route.ts` into DynamoDB.
- [ ] **Admin Portal (`/admin`):**
  - Cognito OAuth2/PKCE login, `HttpOnly; Secure` session cookies, and `requireAdmin()` checks on `/admin/layout.tsx`, all Server Actions, and `/api/admin/*`.
  - Modules: **Overview**, **Profile & Resume**, **Projects & Case Study Editor**, **Certifications**, **Education & Milestones**, **Skills & Interactive Tower Sticker Editor**, and **Contact Inbox**.
  - Call `updateTag()` on every mutation so edits appear live immediately.
- [ ] **Preview & Merge:**
  - Configure env vars on Vercel Preview, test full CRUD + uploads + MFA + cache invalidation.
  - Merge `feat/aws-backend` → `main` and verify production `.tech` site and AWS Billing (\$0.00).

---

## Phase 3: Optional Polish & Cloud Portfolio Upgrades

- [ ] **Infrastructure as Code:** Codify DynamoDB, Cognito, IAM, and R2 setup in an `infra/` folder (Terraform or AWS CDK) for reproducibility and recruiter visibility.
- [ ] **Lightweight Analytics:** Track privacy-friendly page/project views in DynamoDB and surface a summary card in `/admin`.
- [ ] **Domain Renewal Check (Month 11):** Decide whether to renew `.tech`, migrate to a lower-cost `.dev`/`.com`, or fall back to `.vercel.app` (updating `APP_BASE_URL`, `NEXT_PUBLIC_MEDIA_BASE_URL`, and Cognito callback URLs).
