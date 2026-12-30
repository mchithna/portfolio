import { defineContent, projectSchema } from "./schema";
import { z } from "zod";

export const projects = defineContent(z.array(projectSchema).min(1), [
  {
    slug: "zeroleak",
    title: "ZeroLeak",
    type: "solo",
    diskTone: "teal",
    summary:
      "Serverless image-sanitization and moderation platform that automatically blurs faces and license plates, redacts sensitive text, strips EXIF/GPS metadata, and issues SHA-256 audit receipts.",
    overview:
      "Built on an event-driven AWS serverless pipeline, ZeroLeak processes user-uploaded images asynchronously through private S3 buckets, SQS queues, and Lambda workers integrated with Amazon Rekognition, Textract, and Comprehend. It automatically deletes raw originals after sanitization and returns a clean image with an interactive before/after comparison slider and cryptographic verification receipt.",
    role: "Solo engineer",
    contribution:
      "Designed and built the entire application end-to-end, including the AWS serverless architecture, Python Lambda API and worker functions, React/Vite/Tailwind CSS frontend, and AWS Amplify deployment.",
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
      "Social Share mode with bystander face and license plate blurring plus optional VIP selfie whitelist",
      "Document and screenshot PII text redaction powered by Textract and Comprehend",
      "Unsafe-content quarantine flow and automatic EXIF/GPS metadata stripping",
      "Interactive before/after comparison slider and SHA-256 audit receipt generation",
    ],
    preview: {
      kind: "screenshot",
      alt: "ZeroLeak image sanitization interface",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/ZeroLeak",
    },
    featured: true,
  },
  {
    slug: "semest",
    title: "Semest",
    type: "solo",
    diskTone: "beige",
    summary:
      "University GPA and academic progress tracker supporting custom degree presets, semester tracking, and degree classification bands.",
    overview:
      "Semest helps university students organize modules across semesters, calculate cumulative GPA, and track progress toward degree classification thresholds using reusable degree presets backed by Supabase authentication and SQL storage.",
    role: "Solo engineer",
    contribution:
      "Designed and built the complete full-stack web application, Supabase authentication and database schema, custom degree preset logic, and Vercel deployment.",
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
      "User authentication and persistent cloud sync via Supabase",
    ],
    preview: {
      kind: "screenshot",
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
      "Full-stack AI recruitment platform with multi-role dashboards, automated CV and video processing utilities, subscription billing, and containerized cloud deployment.",
    overview:
      "Recruiter-AI streamlines hiring workflows across four role-specific dashboards, combining a C#/.NET backend, Python CV/video processing utilities, and a responsive React frontend packaged with Docker and deployed to Google Cloud Run.",
    role: "Team engineer",
    contribution:
      "Built the Admin subscription workflow, PayPal Sandbox and credit-card checkout modals with receipt downloads, Org Chart paywall, mobile responsiveness across all four dashboards, notification panel fixes, and chatbot UI refinements.",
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
      "Subscription management with PayPal Sandbox and credit-card checkout plus receipt downloads",
      "Automated CV and video processing utilities and integrated chatbot UI",
      "Containerized deployment on Google Cloud Run",
    ],
    preview: {
      kind: "screenshot",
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
      "Interactive maze generator and pathfinding algorithm visualizer built in Python and Pygame and compiled to run in the browser via WebAssembly.",
    overview:
      "Developed as a CS50x final project, PathFinder demonstrates how procedural maze generation and classic graph search algorithms explore grid spaces step by step, packaged with Pygbag so users can run the Python visualizer directly in a web browser.",
    role: "Solo engineer",
    contribution:
      "Built the entire maze generation engine, pathfinding solvers, interactive Pygame UI, algorithm documentation, and WebAssembly browser build.",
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
      alt: "PathFinder maze and pathfinding visualizer",
    },
    links: {
      caseStudy: true,
      github: "https://github.com/mchithna/PathFinder",
    },
    featured: false,
  },
  {
    slug: "nasa-sdk",
    title: "nasa-sdk",
    type: "solo",
    diskTone: "slate",
    summary:
      "Modular TypeScript SDK wrapping 10 NASA open APIs behind a unified, strongly typed client.",
    overview:
      "nasa-sdk provides a clean developer interface for querying multiple NASA datasets—including APOD, Mars Rover Photos, Near-Earth Objects (NEO), DONKI, EONET, EPIC, Solar System Dynamics (SSD), POWER, NASA Media, and TechPort—without repeating HTTP boilerplate or response parsing.",
    role: "Solo engineer",
    contribution:
      "Architected and implemented the TypeScript client, service modules for all 10 NASA APIs, and local playground runner.",
    stack: ["TypeScript", "Node.js", "REST APIs", "SDK Design"],
    tags: ["sdk", "typescript"],
    features: [
      "Unified TypeScript client covering 10 NASA open data services",
      "Modular per-service architecture (APOD, Mars Rover, NEO, DONKI, EONET, EPIC, SSD, POWER, Media, TechPort)",
      "Strongly typed request parameters and responses with an included playground script",
    ],
    preview: {
      kind: "screenshot",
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
      "Trilingual (English, Sinhala, Tamil) preschool management and child development mobile app with Parent, Teacher, and Admin portals, a Growth Passport, and an AI Teacher Copilot.",
    overview:
      "Built by a 7-member team for Sri Lankan preschools, SmartNest combines Flutter/Dart with Firebase and Google Gemini (Vertex AI) to streamline parent-teacher communication, developmental tracking, and adult-reviewed AI teaching assistance across three languages.",
    role: "Team engineer",
    contribution:
      "Built the Gemini AI backend integration (guarded parent coach, observation summaries, usage guardrails, and result persistence), integrated live AI teaching tools and chatbot UI into the Teacher and Parent dashboards, and implemented dark-mode theme management and the user-profile language selector.",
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
      "Trilingual support across English, Sinhala, and Tamil with in-app language switching",
      "Dedicated Parent, Teacher, and Administration portals",
      "Child Development and Growth Passport tracking",
      "Adult-reviewed Gemini AI Teacher Copilot and guarded Parent Coach with usage guardrails",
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
      "Full-stack operations management platform built with .NET Clean Architecture, role-based identity and access policies, allocation services, and filterable audit logging.",
    overview:
      "Shakya Platform is a full-stack enterprise web application pairing a Clean Architecture C#/.NET backend and SQL database with a React and TypeScript frontend, complete with automated database seeding, unit testing, and GitHub Actions CI workflows.",
    role: "Team engineer",
    contribution:
      "Built the core backend foundation (contracts, EF Core migrations, database seeding, authentication/authorization lifecycle, site access policies, account recovery and email services, allocation command services, and paginated/filtered audit logs API) and configured the GitHub Actions CI pipeline.",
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
      "Resource allocation command services with API conflict handling",
      "Paginated and filterable audit logs API",
      "Automated database seeding and GitHub Actions CI workflow",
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
      "Multilingual child health and wellness web app for tracking growth, vaccinations, nutrition, appointments, health reports, and AI-assisted care guidance.",
    overview:
      "Suwadaru gives parents a centralized digital companion for monitoring early childhood health, combining validated WHO growth standards and a deterministic immunization schedule engine with an AI nutrition assistant and appointment management.",
    role: "Hackathon engineer",
    contribution:
      "Scaffolded the frontend and shared contracts, built the health database and backend services, implemented the deterministic EPI vaccination schedule engine and validated WHO growth reference services, and integrated the AI nutrition assistant and appointments flow.",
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
      "AI-assisted nutrition guidance and health report management",
      "Multilingual interface and appointment tracking",
    ],
    preview: {
      kind: "screenshot",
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
      "Emergency response and disaster-coordination platform connecting victims, volunteers, and dispatchers with missing-person reporting and live triage dashboards.",
    overview:
      "CrisisCopilot coordinates real-time emergency workflows by giving victims a rapid reporting interface, volunteers structured response flows, and dispatchers a live map-driven triage dashboard with SLA tracking and dispatch logging.",
    role: "Hackathon engineer",
    contribution:
      "Built the dashboard MapView and SLATimer components, authentication and role-management/volunteer flows, dispatch logging, real-time update handling, and API routing fixes.",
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
      "Interactive space-exploration web platform featuring playable missions, explorer journals, achievements, and an integrated Nova AI assistant.",
    overview:
      "Built for NASA Space Apps, Nova Explorer turns real NASA mission concepts (including an interactive InSight mission chapter) into guided browser simulations with progress persistence, achievements, E2E Playwright coverage, and an edge-hosted AI guide.",
    role: "Team engineer",
    contribution:
      "Built the mission registry, shared contracts, UI design tokens, Supabase client and authentication configuration, Vercel Edge Function bundling fix for the Nova AI chat endpoint, and the interactive InSight mission chapter and simulations.",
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
      "Playable space mission chapters with interactive simulations (including InSight)",
      "Explorer journal and achievement tracking backed by Supabase",
      "Edge-hosted Nova AI chat assistant",
      "End-to-end test suite with Playwright",
    ],
    preview: {
      kind: "screenshot",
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
      "Multi-role service booking web application featuring dedicated user, service-provider, and admin dashboards.",
    overview:
      "FixIt connects customers with local service providers through a Spring Boot web application supporting categorized service listings, booking workflows, and administrative oversight across separate role-based dashboards.",
    role: "Team engineer",
    contribution:
      "Built the AdminController, Admin and Service Provider dashboards, service catalog and ServiceCategory entities, registration DTOs, and project documentation.",
    stack: ["Java", "Spring Boot", "Maven", "JavaScript", "HTML", "CSS"],
    tags: ["team", "fullstack"],
    features: [
      "Separate dashboards for customers, service providers, and administrators",
      "Categorized service catalog and booking management",
      "Role-based registration and administrative controls",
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
