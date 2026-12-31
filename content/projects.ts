import { defineContent, projectSchema } from "./schema";
import { z } from "zod";

export const projects = defineContent(z.array(projectSchema).min(1), [
  {
    slug: "zeroleak",
    title: "ZeroLeak",
    type: "solo",
    diskTone: "teal",
    summary:
      "Serverless AWS platform that sanitizes images by blurring faces/plates, redacting PII, and stripping EXIF metadata.",
    overview:
      "Processes uploads asynchronously via S3, SQS, Lambda, Rekognition, Textract, and Comprehend, deleting raw originals and returning clean images with SHA-256 receipts.",
    role: "Solo engineer",
    contribution:
      "Built end-to-end—AWS serverless pipeline, Python Lambdas, React/Tailwind frontend, and Amplify deployment.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Python",
      "AWS Lambda",
      "API Gateway",
      "S3",
      "SQS",
      "DynamoDB",
      "Rekognition",
      "Textract",
      "Comprehend",
      "CloudFront",
      "AWS Amplify",
    ],
    tags: ["cloud", "serverless", "fullstack"],
    features: [
      "Social Share mode with face/license plate blurring and optional VIP whitelist",
      "Document/screenshot PII redaction via Textract and Comprehend",
      "Unsafe-content quarantine and automatic EXIF/GPS stripping",
      "Before/after comparison slider and SHA-256 audit receipts",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/zeroleak.png",
      alt: "ZeroLeak image sanitization interface",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/ZeroLeak",
      liveDemo: "https://main.d39fnv5yp8ah5j.amplifyapp.com/",
    },
    featured: true,
  },
  {
    slug: "semest",
    title: "Semest",
    type: "solo",
    diskTone: "beige",
    summary:
      "University GPA tracker with custom degree presets, semester logs, and degree classification bands.",
    overview:
      "Lets students organize modules by semester and track cumulative GPA against degree thresholds, backed by Supabase Auth and PostgreSQL.",
    role: "Solo engineer",
    contribution:
      "Built the full-stack React/TypeScript app, Supabase schema/auth, degree preset logic, and Vercel deployment.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Vercel",
    ],
    tags: ["fullstack", "education"],
    features: [
      "Semester-by-semester module and GPA tracking",
      "Custom university degree presets and credit structures",
      "Automated degree classification band calculations",
      "Cloud sync and authentication via Supabase",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/semest.png",
      alt: "Semest GPA and academic progress tracker",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/Semest",
      liveDemo: "https://semest.vercel.app",
    },
    featured: true,
  },
  {
    slug: "recruiter-ai",
    title: "Recruiter-AI",
    type: "team",
    diskTone: "slate",
    summary:
      "Full-stack AI recruitment platform with four role dashboards, CV/video processing, subscription billing, and Cloud Run deployment.",
    overview:
      "Combines a C#/.NET backend, Python CV/video utilities, and a responsive React frontend containerized with Docker on Google Cloud Run.",
    role: "Team engineer",
    contribution:
      "Built the Admin subscription workflow, PayPal/card checkout modals with receipts, Org Chart paywall, mobile dashboard responsiveness, and chatbot/notification UI fixes.",
    stack: [
      "C#",
      ".NET",
      "JavaScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Python",
      "Docker",
      "Google Cloud Run",
    ],
    tags: ["fullstack", "ai", "cloud"],
    features: [
      "Four responsive role-based recruitment dashboards",
      "Subscription billing with PayPal Sandbox, card checkout, and receipts",
      "Automated CV/video processing utilities and chatbot UI",
      "Containerized deployment on Google Cloud Run",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/recruiter-ai.png",
      alt: "Recruiter-AI recruitment dashboards",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/Recruiter-AI",
      liveDemo: "https://recruiter-ai-1082676273883.us-central1.run.app/",
    },
    featured: true,
  },
  {
    slug: "pathfinder",
    title: "PathFinder",
    type: "solo",
    diskTone: "terracotta",
    summary:
      "Interactive maze generator and pathfinding visualizer built in Python/Pygame and compiled to WebAssembly.",
    overview:
      "Built as a CS50x final project, it visualizes procedural maze generation and graph search algorithms step by step directly in the browser via Pygbag.",
    role: "Solo engineer",
    contribution:
      "Built the maze generator, pathfinding solvers, Pygame UI, documentation, and WebAssembly build.",
    stack: [
      "Python",
      "Pygame",
      "HTML",
      "WebAssembly",
      "Pygbag",
      "Graph Algorithms",
    ],
    tags: ["python", "algorithms"],
    features: [
      "Procedural maze generation engine",
      "Step-by-step pathfinding algorithm visualization",
      "Browser-playable WebAssembly build via Pygbag",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/pathfinder.png",
      alt: "PathFinder maze and pathfinding visualizer",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/PathFinder",
      liveDemo: "https://mchithna.github.io/PathFinder/",
    },
    featured: false,
  },
  {
    slug: "nasa-sdk",
    title: "nasa-sdk",
    type: "solo",
    diskTone: "slate",
    summary:
      "Modular TypeScript SDK wrapping 10 NASA open APIs behind a single typed client.",
    overview:
      "Eliminates HTTP boilerplate across NASA services—including APOD, Mars Rover, NEO, DONKI, EONET, EPIC, SSD, POWER, Media, and TechPort.",
    role: "Solo engineer",
    contribution:
      "Designed and implemented the TypeScript client, all 10 API service modules, and the playground script.",
    stack: ["TypeScript", "Node.js", "REST APIs", "SDK Design"],
    tags: ["sdk", "typescript"],
    features: [
      "Unified TypeScript client covering 10 NASA open APIs",
      "Modular per-service architecture (APOD, Mars Rover, NEO, DONKI, EONET, EPIC, SSD, POWER, Media, TechPort)",
      "Strongly typed requests/responses with a local playground runner",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/nasa-sdk.jpg",
      alt: "nasa-sdk TypeScript client",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/nasa-sdk",
    },
    featured: false,
  },
  {
    slug: "smartnest",
    title: "SmartNest",
    type: "team",
    diskTone: "teal",
    summary:
      "Trilingual (English, Sinhala, Tamil) preschool management mobile app with Parent, Teacher, and Admin portals plus an AI Teacher Copilot.",
    overview:
      "Built by a 7-member team using Flutter, Firebase, and Gemini (Vertex AI) to support child development tracking and adult-reviewed AI assistance in Sri Lankan preschools.",
    role: "Team engineer",
    contribution:
      "Built the Gemini AI backend with usage guardrails, integrated live AI tools/chatbot into Teacher and Parent dashboards, and implemented dark mode and the language selector.",
    stack: [
      "Dart",
      "Flutter",
      "Firebase Auth",
      "Cloud Firestore",
      "Firebase Cloud Functions",
      "Node.js",
      "TypeScript",
      "Google Gemini",
      "Vertex AI",
      "i18n",
    ],
    tags: ["mobile", "ai", "team"],
    features: [
      "Trilingual support (English, Sinhala, Tamil) with in-app switching",
      "Dedicated Parent, Teacher, and Administration portals",
      "Child Development and Growth Passport tracking",
      "Adult-reviewed Gemini AI Teacher Copilot and Parent Coach",
    ],
    preview: {
      kind: "screenshot",
      alt: "SmartNest preschool management app",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/Y-Udayanga/SmartNest",
    },
    featured: false,
  },
  {
    slug: "shakya-platform",
    title: "Shakya Platform (Fwoms)",
    type: "team",
    diskTone: "beige",
    summary:
      "Full-stack operations management platform with .NET Clean Architecture, role-based access, and audit logging.",
    overview:
      "Pairs a C#/.NET Clean Architecture backend and SQL database with a React/TypeScript frontend, automated seeding, unit tests, and GitHub Actions CI.",
    role: "Team engineer",
    contribution:
      "Built the .NET backend foundation (auth, site policies, EF Core migrations, allocation services, filtered audit logs API) and CI workflow.",
    stack: [
      "C#",
      ".NET",
      "Clean Architecture",
      "EF Core",
      "TypeScript",
      "React",
      "Vite",
      "SQL",
      "Vitest",
      "GitHub Actions",
    ],
    tags: ["fullstack", "dotnet", "team"],
    features: [
      "Role-based authentication, account recovery, and site access policies",
      "Resource allocation command services with conflict handling",
      "Paginated and filterable audit logs API",
      "Automated database seeding and GitHub Actions CI",
    ],
    preview: {
      kind: "screenshot",
      alt: "Shakya Platform operations dashboard",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/shakya-platform",
    },
    featured: false,
  },
  {
    slug: "suwadaru",
    title: "Suwadaru",
    type: "hackathon",
    diskTone: "terracotta",
    summary:
      "Multilingual child health web app for tracking growth, vaccinations, nutrition, appointments, and AI care guidance.",
    overview:
      "Combines validated WHO growth curves and a deterministic EPI immunization engine with an AI nutrition assistant and appointment manager.",
    role: "Hackathon engineer",
    contribution:
      "Scaffolded the frontend, built the health database/services, implemented the EPI schedule and WHO growth engines, and integrated the AI nutrition assistant.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Tailwind CSS",
      "Supabase",
      "Node.js",
      "AI Integration",
      "i18n",
      "Vercel",
    ],
    tags: ["hackathon", "fullstack", "ai"],
    features: [
      "Validated WHO child growth tracking and reference curves",
      "Deterministic EPI vaccination schedule engine",
      "AI-assisted nutrition guidance and health report tracking",
      "Multilingual interface and appointment management",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/suwadaru.png",
      alt: "Suwadaru child health and wellness app",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/Y-Udayanga/Suwadaru",
      liveDemo: "https://suwadaru.vercel.app",
    },
    featured: false,
  },
  {
    slug: "crisis-copilot",
    title: "CrisisCopilot",
    type: "hackathon",
    diskTone: "slate",
    summary:
      "Disaster-coordination platform linking victims, volunteers, and dispatchers with missing-person reports and live triage dashboards.",
    overview:
      "Streamlines emergency response with fast victim reporting, volunteer workflows, and a live map-based dispatcher dashboard with SLA tracking.",
    role: "Hackathon engineer",
    contribution:
      "Built the MapView and SLATimer dashboard components, auth/role and volunteer flows, dispatch logging, and API routing fixes.",
    stack: [
      "TypeScript",
      "JavaScript",
      "React",
      "Vite",
      "Node.js",
      "Supabase",
      "PostgreSQL",
      "Vercel",
    ],
    tags: ["hackathon", "fullstack"],
    features: [
      "Role-based interfaces for victims, volunteers, and dispatchers",
      "Live map view and SLA response timers on the triage dashboard",
      "Missing-person reporting and real-time dispatch logging",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/crisis-copilot.png",
      alt: "CrisisCopilot emergency coordination dashboard",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/Y-Udayanga/CrisisCopilot",
      liveDemo: "https://crisiscopilot.vercel.app",
    },
    featured: false,
  },
  {
    slug: "nova-explorer",
    title: "Nova Explorer (NASA Space Apps)",
    type: "team",
    diskTone: "teal",
    summary:
      "Interactive space-exploration web app with playable NASA missions, explorer journals, achievements, and an AI guide.",
    overview:
      "Turns NASA missions (including an InSight chapter) into browser simulations with Supabase progress tracking, Playwright E2E tests, and an edge-hosted Nova AI chat.",
    role: "Team engineer",
    contribution:
      "Built the mission registry, shared contracts, UI tokens, Supabase auth setup, Edge Function chat fix, and the InSight mission chapter.",
    stack: [
      "TypeScript",
      "React",
      "Vite",
      "Supabase",
      "Playwright",
      "AI Integration",
      "Vercel",
    ],
    tags: ["team", "ai", "fullstack"],
    features: [
      "Playable mission chapters with interactive simulations (including InSight)",
      "Explorer journal and achievements backed by Supabase",
      "Edge-hosted Nova AI chat assistant",
      "End-to-end Playwright test suite",
    ],
    preview: {
      kind: "screenshot",
      src: "/projects/nova.jpg",
      alt: "Nova Explorer space mission platform",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/NASASpaceApps",
      liveDemo: "https://novaexplorer.vercel.app",
    },
    featured: false,
  },
  {
    slug: "fixit-web-app",
    title: "FixIt (SpringBoot WebApp)",
    type: "team",
    diskTone: "beige",
    summary:
      "Multi-role service booking web app with separate customer, service-provider, and admin dashboards.",
    overview:
      "Connects customers with local service providers through categorized listings, booking workflows, and role-based administration in Spring Boot.",
    role: "Team engineer",
    contribution:
      "Built the AdminController, Admin and Provider dashboards, service catalog/category entities, registration DTOs, and documentation.",
    stack: ["Java", "Spring Boot", "Maven", "JavaScript", "HTML", "CSS"],
    tags: ["team", "fullstack"],
    features: [
      "Separate dashboards for customers, service providers, and admins",
      "Categorized service catalog and booking management",
      "Role-based registration and admin controls",
    ],
    preview: {
      kind: "screenshot",
      alt: "FixIt service booking dashboards",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/SpringBoot_WebApp",
    },
    featured: false,
  },
]);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
