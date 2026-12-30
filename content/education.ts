import { defineContent, educationSchema } from "./schema";

export const education = defineContent(educationSchema, {
  degree: {
    institution: "NSBM Green University",
    program: "Bachelor's Degree in Computer Science",
    period: "2024 – Present",
  },
  clubs: [
    {
      name: "NSBM IEEE Student Branch",
      role: "Volunteer",
      period: "2026",
      summary:
        "Volunteering in university IEEE Day 2026 with teamwork and community collaboration.",
    },
    {
      name: "NSBM Artificial Intelligence Association",
      role: "Executive Committee",
      period: "2025 – Present",
      summary:
        "Serving on the Executive Committee of the NSBM Artificial Intelligence Association, supporting campus AI initiatives and community events.",
    },
    {
      name: "AWS Student Builder Group",
      role: "Committee Member",
      period: "2025 – Present",
      summary:
        "Active committee member at NSBM Green University, contributing to cloud-focused student workshops and community programs.",
    },
  ],
  milestones: [
    {
      id: "ieee-day-2026",
      branch: "leadership",
      date: "2026",
      title: "Volunteering",
      organization: "NSBM IEEE Student Branch",
      summary:
        "Volunteering in university IEEE Day 2026 with teamwork and community collaboration.",
    },
    {
      id: "ai-association-exec",
      branch: "leadership",
      date: "2025 – Present",
      title: "Executive Committee",
      organization: "NSBM AI Association",
      summary:
        "Serving on the Executive Committee of the NSBM Artificial Intelligence Association, supporting campus AI initiatives and community events.",
      status: "Active",
    },
    {
      id: "aws-sbg-committee",
      branch: "leadership",
      date: "2025 – Present",
      title: "Committee Member",
      organization: "AWS Student Builder Group",
      summary:
        "Active committee member at NSBM Green University, contributing to cloud-focused student workshops and community programs.",
      status: "Active",
    },
    {
      id: "bsc-computer-science",
      branch: "main",
      date: "2024 – Present",
      title: "Bachelor's Degree in Computer Science",
      organization: "NSBM Green University",
      summary: "Pursuing an undergraduate degree in Computer Science.",
      status: "In progress",
    },
    {
      id: "al-physical-sciences",
      branch: "main",
      date: "2014 – 2022",
      title: "Advanced Level — Physical Sciences",
      organization: "Dharmaraja College, Kandy",
      summary: "Completed secondary education in the Physical Sciences stream.",
    },
  ],
});
