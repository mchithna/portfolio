import { defineContent, profileSchema } from "./schema";

export const profile = defineContent(profileSchema, {
  name: "Minal Chithna",
  shortName: "Minal",
  location: "Colombo, LK",
  timezone: "Asia/Colombo",
  utcLabel: "UTC+5:30",
  status: "Open to SWE & Cloud Internships",
  headline:
    "Designing cloud-native systems, security-first backends, and clean architectures—from spec to shipped product.",
  bio: "I work spec-first: database schemas, security boundaries, and service contracts before UI. I also lead multi-developer builds from architecture through a shipped product. [TODO: replace this bio with your real two-sentence summary.]",
  email: "[TODO] email",
  githubUrl: "[TODO] github-url",
  linkedinUrl: "[TODO] linkedin-url",
  resumePath: "/resume.pdf",
  availability:
    "Available for software engineering and cloud internships. [TODO: add dates or constraints.]",
});
