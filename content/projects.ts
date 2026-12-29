import { defineContent, projectSchema } from "./schema";
import { z } from "zod";

export const projects = defineContent(z.array(projectSchema).min(1), [
  {
    slug: "todo-flagship",
    title: "[TODO] Flagship project",
    year: "[TODO]",
    type: "team",
    diskTone: "teal",
    summary:
      "[TODO] One or two sentences on the problem, the system, and what shipped.",
    role: "[TODO] Your role",
    contribution:
      "[TODO] What you personally designed, built, or led. Keep this specific.",
    stack: ["[TODO] Stack"],
    tags: ["cloud", "backend"],
    preview: {
      kind: "architecture",
      alt: "[TODO] Architecture diagram for the flagship project",
    },
    links: {
      caseStudy: true,
      github: "[TODO] github-url",
      liveDemo: "[TODO] live-demo-url",
    },
    featured: true,
    architecture: {
      diagramId: "flagship-plate",
      tradeoffs: [
        "[TODO] Trade-off 1: what you chose and what you gave up.",
        "[TODO] Trade-off 2: security, consistency, or operational constraint.",
      ],
    },
  },
  {
    slug: "todo-solo",
    title: "[TODO] Solo project",
    year: "[TODO]",
    type: "solo",
    diskTone: "beige",
    summary: "[TODO] Short summary of the solo build and who it is for.",
    role: "[TODO] Solo engineer",
    contribution: "[TODO] Scope you owned end to end.",
    stack: ["[TODO] Stack"],
    tags: ["fullstack"],
    preview: {
      kind: "screenshot",
      alt: "[TODO] 16:9 product screenshot",
    },
    links: {
      caseStudy: false,
      github: "[TODO] github-url",
    },
    featured: false,
  },
  {
    slug: "todo-hackathon",
    title: "[TODO] Hackathon project",
    year: "[TODO]",
    type: "hackathon",
    diskTone: "terracotta",
    summary: "[TODO] What the team built during the event and the constraint.",
    role: "[TODO] Your hackathon role",
    contribution: "[TODO] The part you shipped under the time limit.",
    stack: ["[TODO] Stack"],
    tags: ["hackathon"],
    preview: {
      kind: "screenshot",
      alt: "[TODO] 16:9 hackathon screenshot",
    },
    links: {
      caseStudy: false,
      github: "[TODO] github-url",
    },
    featured: false,
    event: {
      name: "[TODO] Event name",
      result: "[TODO] Placement or result",
    },
    certificateUrl: "[TODO] certificate-url",
  },
]);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
