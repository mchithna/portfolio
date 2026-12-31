# CV source content

All facts below come from the current portfolio content in `content/*.ts`. Use this file as the source when writing the CV. Do not add years, metrics, phone numbers, or modules that are not listed here.

---

## Header

| Field | Value |
| --- | --- |
| Full name | Minal Chithna |
| Short name | Minal C. |
| Location | Colombo, Sri Lanka |
| Timezone | Asia/Colombo (UTC+5:30) |
| Status | Open to SWE & Cloud Internships |
| Role | Cloud and fullstack engineer |
| Email | mchithna@gmail.com |
| GitHub | https://github.com/mchithna |
| LinkedIn | https://www.linkedin.com/in/minal-chithna |

**Headline**

Computer Science undergraduate focused on Software Engineering, Cloud, and applied AI.

**Bio / professional summary** (`profile.bio` — bullets + closing sentence for the retro About window)

- Computer Science undergraduate at NSBM
- Working across SWE, cloud platforms, and applied AI

Closing: I like getting the architecture right first, then shipping something people can actually use.

---

## Education

### Bachelor's Degree in Computer Science
- **Institution:** NSBM Green University
- **Period:** 2024 – Present
- **Status:** In progress
- **Summary:** Pursuing an undergraduate degree in Computer Science. Current GPA: 3.96.
- **Logo:** `/logos/education/nsbm.png`

### Volunteer — NSBM IEEE Student Branch
- **Period:** 2026
- **Summary:** Volunteering in university IEEE Day 2026 with teamwork and community collaboration.
- **Logo:** `/logos/education/ieee.jpg`

### Executive Committee — NSBM Artificial Intelligence Association
- **Period:** 2026 – Present
- **Status:** Active
- **Summary:** Serving on the Executive Committee of the NSBM Artificial Intelligence Association, supporting campus AI initiatives and community events.
- **Logo:** `/logos/education/naia.png`

### Committee Member — AWS Student Builder Group
- **Period:** 2026 – Present
- **Status:** Active
- **Summary:** Active committee member at NSBM Green University, contributing to cloud-focused student workshops and community programs.
- **Logo:** `/logos/education/aws-sbg.png`

### Advanced Level — Physical Sciences
- **Institution:** Dharmaraja College, Kandy
- **Period:** 2014 – 2022
- **Summary:** Completed secondary education in the Physical Sciences stream.
- **Logo:** `/logos/education/dharmaraja.png`

---

## Technical skills

### Languages
- TypeScript — Core
- Python — Core
- SQL — Proficient
- C# — Proficient

### Frontend and mobile
- React — Core
- Tailwind CSS — Core
- Flutter — Familiar

### Backend and databases
- PostgreSQL / Supabase — Core
- Node.js — Proficient
- .NET — Proficient
- REST APIs & SDK — Proficient

### Cloud, DevOps, and AI
- AWS — Core
- AI Integration — Proficient
- Docker — Familiar
- GitHub Actions — Familiar

**CV skill line (compact)**

TypeScript, Python, SQL, C#, React, Tailwind CSS, Flutter, PostgreSQL / Supabase, Node.js, .NET, REST APIs & SDK, AWS, AI Integration, Docker, GitHub Actions

---

## Projects

Project years are not recorded in the portfolio content. Leave dates blank on the CV unless you add them later.

Featured projects are listed first.

### ZeroLeak — Featured
- **Type:** Solo
- **Role:** Solo engineer
- **GitHub:** https://github.com/mchithna/ZeroLeak
- **Live demo:** https://main.d39fnv5yp8ah5j.amplifyapp.com/
- **Summary:** Serverless AWS platform that sanitizes images by blurring faces/plates, redacting PII, and stripping EXIF metadata.
- **Overview:** Processes uploads asynchronously via S3, SQS, Lambda, Rekognition, Textract, and Comprehend, deleting raw originals and returning clean images with SHA-256 receipts.
- **Contribution:** Built end-to-end—AWS serverless pipeline, Python Lambdas, React/Tailwind frontend, and Amplify deployment.
- **Stack:** TypeScript, React, Vite, Tailwind CSS, Python, AWS Lambda, API Gateway, S3, SQS, DynamoDB, Rekognition, Textract, Comprehend, CloudFront, AWS Amplify
- **Features:**
  - Social Share mode with face/license plate blurring and optional VIP whitelist
  - Document/screenshot PII redaction via Textract and Comprehend
  - Unsafe-content quarantine and automatic EXIF/GPS stripping
  - Before/after comparison slider and SHA-256 audit receipts

### Semest — Featured
- **Type:** Solo
- **Role:** Solo engineer
- **GitHub:** https://github.com/mchithna/Semest
- **Live demo:** https://semest.vercel.app
- **Summary:** University GPA tracker with custom degree presets, semester logs, and degree classification bands.
- **Overview:** Lets students organize modules by semester and track cumulative GPA against degree thresholds, backed by Supabase Auth and PostgreSQL.
- **Contribution:** Built the full-stack React/TypeScript app, Supabase schema/auth, degree preset logic, and Vercel deployment.
- **Stack:** TypeScript, React, Vite, Tailwind CSS, Supabase, PostgreSQL, Vercel
- **Features:**
  - Semester-by-semester module and GPA tracking
  - Custom university degree presets and credit structures
  - Automated degree classification band calculations
  - Cloud sync and authentication via Supabase

### Recruiter-AI — Featured
- **Type:** Team
- **Role:** Team engineer
- **GitHub:** https://github.com/mchithna/Recruiter-AI
- **Live demo:** https://recruiter-ai-1082676273883.us-central1.run.app/
- **Summary:** Full-stack AI recruitment platform with four role dashboards, CV/video processing, subscription billing, and Cloud Run deployment.
- **Overview:** Combines a C#/.NET backend, Python CV/video utilities, and a responsive React frontend containerized with Docker on Google Cloud Run.
- **Contribution:** Built the Admin subscription workflow, PayPal/card checkout modals with receipts, Org Chart paywall, mobile dashboard responsiveness, and chatbot/notification UI fixes.
- **Stack:** C#, .NET, JavaScript, React, Vite, Tailwind CSS, Python, Docker, Google Cloud Run
- **Features:**
  - Four responsive role-based recruitment dashboards
  - Subscription billing with PayPal Sandbox, card checkout, and receipts
  - Automated CV/video processing utilities and chatbot UI
  - Containerized deployment on Google Cloud Run

### PathFinder
- **Type:** Solo
- **Role:** Solo engineer
- **GitHub:** https://github.com/mchithna/PathFinder
- **Live demo:** https://mchithna.github.io/PathFinder/
- **Summary:** Interactive maze generator and pathfinding visualizer built in Python/Pygame and compiled to WebAssembly.
- **Overview:** Built as a CS50x final project, it visualizes procedural maze generation and graph search algorithms step by step directly in the browser via Pygbag.
- **Contribution:** Built the maze generator, pathfinding solvers, Pygame UI, documentation, and WebAssembly build.
- **Stack:** Python, Pygame, HTML, WebAssembly, Pygbag, Graph Algorithms
- **Features:**
  - Procedural maze generation engine
  - Step-by-step pathfinding algorithm visualization
  - Browser-playable WebAssembly build via Pygbag

### nasa-sdk
- **Type:** Solo
- **Role:** Solo engineer
- **GitHub:** https://github.com/mchithna/nasa-sdk
- **Summary:** Modular TypeScript SDK wrapping 10 NASA open APIs behind a single typed client.
- **Overview:** Eliminates HTTP boilerplate across NASA services—including APOD, Mars Rover, NEO, DONKI, EONET, EPIC, SSD, POWER, Media, and TechPort.
- **Contribution:** Designed and implemented the TypeScript client, all 10 API service modules, and the playground script.
- **Stack:** TypeScript, Node.js, REST APIs, SDK Design
- **Features:**
  - Unified TypeScript client covering 10 NASA open APIs
  - Modular per-service architecture (APOD, Mars Rover, NEO, DONKI, EONET, EPIC, SSD, POWER, Media, TechPort)
  - Strongly typed requests/responses with a local playground runner

### SmartNest
- **Type:** Team
- **Role:** Team engineer
- **GitHub:** https://github.com/Y-Udayanga/SmartNest
- **Summary:** Trilingual (English, Sinhala, Tamil) preschool management mobile app with Parent, Teacher, and Admin portals plus an AI Teacher Copilot.
- **Overview:** Built by a 7-member team using Flutter, Firebase, and Gemini (Vertex AI) to support child development tracking and adult-reviewed AI assistance in Sri Lankan preschools.
- **Contribution:** Built the Gemini AI backend with usage guardrails, integrated live AI tools/chatbot into Teacher and Parent dashboards, and implemented dark mode and the language selector.
- **Stack:** Dart, Flutter, Firebase Auth, Cloud Firestore, Firebase Cloud Functions, Node.js, TypeScript, Google Gemini, Vertex AI, i18n
- **Features:**
  - Trilingual support (English, Sinhala, Tamil) with in-app switching
  - Dedicated Parent, Teacher, and Administration portals
  - Child Development and Growth Passport tracking
  - Adult-reviewed Gemini AI Teacher Copilot and Parent Coach

### Shakya Platform (Fwoms)
- **Type:** Team
- **Role:** Team engineer
- **GitHub:** https://github.com/mchithna/shakya-platform
- **Summary:** Full-stack operations management platform with .NET Clean Architecture, role-based access, and audit logging.
- **Overview:** Pairs a C#/.NET Clean Architecture backend and SQL database with a React/TypeScript frontend, automated seeding, unit tests, and GitHub Actions CI.
- **Contribution:** Built the .NET backend foundation (auth, site policies, EF Core migrations, allocation services, filtered audit logs API) and CI workflow.
- **Stack:** C#, .NET, Clean Architecture, EF Core, TypeScript, React, Vite, SQL, Vitest, GitHub Actions
- **Features:**
  - Role-based authentication, account recovery, and site access policies
  - Resource allocation command services with conflict handling
  - Paginated and filterable audit logs API
  - Automated database seeding and GitHub Actions CI

### Suwadaru
- **Type:** Hackathon
- **Role:** Hackathon engineer
- **GitHub:** https://github.com/Y-Udayanga/Suwadaru
- **Live demo:** https://suwadaru.vercel.app
- **Summary:** Multilingual child health web app for tracking growth, vaccinations, nutrition, appointments, and AI care guidance.
- **Overview:** Combines validated WHO growth curves and a deterministic EPI immunization engine with an AI nutrition assistant and appointment manager.
- **Contribution:** Scaffolded the frontend, built the health database/services, implemented the EPI schedule and WHO growth engines, and integrated the AI nutrition assistant.
- **Stack:** TypeScript, React, Vite, Tailwind CSS, Supabase, Node.js, AI Integration, i18n, Vercel
- **Features:**
  - Validated WHO child growth tracking and reference curves
  - Deterministic EPI vaccination schedule engine
  - AI-assisted nutrition guidance and health report tracking
  - Multilingual interface and appointment management

### CrisisCopilot
- **Type:** Hackathon
- **Role:** Hackathon engineer
- **GitHub:** https://github.com/Y-Udayanga/CrisisCopilot
- **Live demo:** https://crisiscopilot.vercel.app
- **Summary:** Disaster-coordination platform linking victims, volunteers, and dispatchers with missing-person reports and live triage dashboards.
- **Overview:** Streamlines emergency response with fast victim reporting, volunteer workflows, and a live map-based dispatcher dashboard with SLA tracking.
- **Contribution:** Built the MapView and SLATimer dashboard components, auth/role and volunteer flows, dispatch logging, and API routing fixes.
- **Stack:** TypeScript, JavaScript, React, Vite, Node.js, Supabase, PostgreSQL, Vercel
- **Features:**
  - Role-based interfaces for victims, volunteers, and dispatchers
  - Live map view and SLA response timers on the triage dashboard
  - Missing-person reporting and real-time dispatch logging

### Nova Explorer (NASA Space Apps)
- **Type:** Team
- **Role:** Team engineer
- **GitHub:** https://github.com/mchithna/NASASpaceApps
- **Live demo:** https://novaexplorer.vercel.app
- **Summary:** Interactive space-exploration web app with playable NASA missions, explorer journals, achievements, and an AI guide.
- **Overview:** Turns NASA missions (including an InSight chapter) into browser simulations with Supabase progress tracking, Playwright E2E tests, and an edge-hosted Nova AI chat.
- **Contribution:** Built the mission registry, shared contracts, UI tokens, Supabase auth setup, Edge Function chat fix, and the InSight mission chapter.
- **Stack:** TypeScript, React, Vite, Supabase, Playwright, AI Integration, Vercel
- **Features:**
  - Playable mission chapters with interactive simulations (including InSight)
  - Explorer journal and achievements backed by Supabase
  - Edge-hosted Nova AI chat assistant
  - End-to-end Playwright test suite

### FixIt (SpringBoot WebApp)
- **Type:** Team
- **Role:** Team engineer
- **GitHub:** https://github.com/mchithna/SpringBoot_WebApp
- **Summary:** Multi-role service booking web app with separate customer, service-provider, and admin dashboards.
- **Overview:** Connects customers with local service providers through categorized listings, booking workflows, and role-based administration in Spring Boot.
- **Contribution:** Built the AdminController, Admin and Provider dashboards, service catalog/category entities, registration DTOs, and documentation.
- **Stack:** Java, Spring Boot, Maven, JavaScript, HTML, CSS
- **Features:**
  - Separate dashboards for customers, service providers, and admins
  - Categorized service catalog and booking management
  - Role-based registration and admin controls


---

## Certifications, courses, and badges

Listed in the same order as the portfolio.

### Courses

#### CS50x: Introduction to Computer Science
- **Issuer:** Harvard University
- **Date:** Apr 2026
- **Credential ID:** 7a8d97f4-3839-4ba8-a815-2e4bc093ea13
- **Summary:** Computer science foundations, including C programming.
- **Logo:** `/logos/issuers/harvard.png`
- **Verify:** https://certificates.cs50.io/7a8d97f4-3839-4ba8-a815-2e4bc093ea13.pdf?size=letter

#### CS50P: Introduction to Programming with Python
- **Issuer:** Harvard University
- **Date:** Jan 2025
- **Credential ID:** ae9bd06c-3aa2-4465-8d77-06519a2c7abe
- **Summary:** Programming foundations with Python.
- **Logo:** `/logos/issuers/harvard.png`
- **Verify:** https://certificates.cs50.io/ae9bd06c-3aa2-4465-8d77-06519a2c7abe.pdf?size=letter

### Professional certifications

#### Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate
- **Issuer:** Oracle
- **Date:** Aug 2025
- **Summary:** Artificial intelligence foundations on Oracle Cloud Infrastructure.
- **Logo:** `/logos/issuers/oracle.svg`
- **Verify:** https://catalog-education.oracle.com/ords/certview/sharebadge?id=EC7C111EF35A694B257E63FA95C73C849E44C1A25BF55BB01AE3AAC56FB4EEAB

#### Docker Foundations Professional Certificate
- **Issuer:** Docker, Inc.
- **Date:** Jan 2026
- **Summary:** Docker products and containerization fundamentals.
- **Logo:** `/logos/issuers/docker.svg`
- **Verify:** https://www.linkedin.com/learning/certificates/6b98765cdce8cd5e07764be6765ac922337b13d9e002252c4ba7e63d82bbd5e8/

#### Oracle Data Platform 2025 Certified Foundations Associate
- **Issuer:** Oracle
- **Date:** Nov 2025
- **Summary:** Data migration and Oracle Database foundations.
- **Logo:** `/logos/issuers/oracle.svg`
- **Verify:** https://catalog-education.oracle.com/ords/certview/sharebadge?id=A583976DD83825331B68B623618F50CBE1BEE8C4304B088C62D4A863E98D726A

#### Oracle Cloud Infrastructure 2025 Certified Generative AI Professional
- **Issuer:** Oracle
- **Date:** Oct 2025
- **Summary:** Generative AI on Oracle Cloud Infrastructure.
- **Logo:** `/logos/issuers/oracle.svg`
- **Verify:** https://catalog-education.oracle.com/ords/certview/sharebadge?id=02BFAC9537A6A3080C15DEAB6A6606AE102652957F94502CCBC5F77012AE680F

#### Multicloud Network Associate
- **Issuer:** Aviatrix
- **Date:** Oct 2025
- **Credential ID:** 824051d8-94d2-4d74-ac03-29d1155790cf
- **Summary:** Networking and cloud computing across multicloud environments.
- **Logo:** `/logos/issuers/aviatrix.svg`
- **Verify:** https://www.credly.com/badges/824051d8-94d2-4d74-ac03-29d1155790cf/linked_in_profile

### Learning badges

#### Postman API Fundamentals Student Expert
- **Issuer:** Postman
- **Date:** Sep 2025
- **Credential ID:** Ylss5_O_QmGQF5_YZ1kJ1Q
- **Summary:** API development fundamentals with Postman.
- **Logo:** `/logos/issuers/postman.svg`
- **Verify:** https://badgr.com/public/assertions/Ylss5_O_QmGQF5_YZ1kJ1Q

#### Gemini Certified University Student
- **Issuer:** Google for Education
- **Date:** Nov 2025
- **Credential ID:** 43401666-d55d-48be-ad61-4382cbe92e74
- **Summary:** University student credential covering artificial intelligence.
- **Logo:** `/logos/issuers/gemini.svg`
- **Verify:** https://edu.google.accredible.com/43401666-d55d-48be-ad61-4382cbe92e74

#### AWS Educate Machine Learning Foundations
- **Issuer:** Amazon Web Services (AWS)
- **Date:** Sep 2025
- **Credential ID:** 59548470-c9dd-497b-8d61-7f29b31ab060
- **Summary:** Training badge covering machine learning foundations.
- **Logo:** `/logos/issuers/aws.svg`
- **Verify:** https://www.credly.com/badges/59548470-c9dd-497b-8d61-7f29b31ab060/linked_in_profile

---

## Suggested CV section order

1. Header: name, role, location, email, GitHub, LinkedIn
2. Professional summary
3. Education (university, campus roles, then school)
4. Technical skills
5. Projects (start with ZeroLeak, Semest, Recruiter-AI)
6. Certifications, courses, and badges

A one-page internship CV usually keeps the three featured projects plus 2–4 more, and lists the strongest certifications. The full lists above are available if you want a longer version.

---

## Not in the portfolio yet

These are common CV fields that are not in the current content. Add them only if you want them on the CV:

- Phone number
- Portfolio URL / custom domain
- Project years
- Degree modules, GPA, or expected graduation year
- Paid work experience
- Languages spoken
- Photo
