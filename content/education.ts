import { defineContent, educationSchema } from "./schema";

export const education = defineContent(educationSchema, {
  degree: {
    institution: "NSBM Green University",
    program: "Bachelor's Degree in Computer Science",
    period: "2024 – Present",
    logoSrc: "/logos/education/nsbm.png",
    logoAlt: "NSBM Green University logo",
    logoTone: "light",
    logoShape: "wide",
  },
  clubs: [
    {
      name: "NSBM IEEE Student Branch",
      role: "Volunteer",
      period: "2026",
      summary:
        "Volunteering in university IEEE Day 2026 with teamwork and community collaboration.",
      logoSrc: "/logos/education/ieee.jpg",
      logoAlt: "NSBM IEEE Student Branch logo",
      logoTone: "light",
    },
    {
      name: "NSBM Artificial Intelligence Association",
      role: "Executive Committee",
      period: "2026 – Present",
      summary:
        "Serving on the Executive Committee of the NSBM Artificial Intelligence Association, supporting campus AI initiatives and community events.",
      logoSrc: "/logos/education/naia.png",
      logoAlt: "NSBM Artificial Intelligence Association logo",
      logoTone: "dark",
    },
    {
      name: "AWS Student Builder Group",
      role: "Committee Member",
      period: "2026 – Present",
      summary:
        "Active committee member at NSBM Green University, contributing to cloud-focused student workshops and community programs.",
      logoSrc: "/logos/education/aws-sbg.png",
      logoAlt: "AWS Student Builder Group logo",
      logoTone: "dark",
    },
  ],
  milestones: [
    {
      id: "bsc-computer-science",
      branch: "main",
      date: "2024 – Present",
      title: "Bachelor's Degree in Computer Science",
      organization: "NSBM Green University",
      summary:
        "Pursuing an undergraduate degree in Computer Science. Current GPA: 3.96.",
      status: "In progress",
      logoSrc: "/logos/education/nsbm.png",
      logoAlt: "NSBM Green University logo",
      logoTone: "light",
      logoShape: "wide",
    },
    {
      id: "ieee-day-2026",
      branch: "leadership",
      date: "2026",
      title: "Volunteering",
      organization: "NSBM IEEE Student Branch",
      summary:
        "Volunteering in university IEEE Day 2026 with teamwork and community collaboration.",
      logoSrc: "/logos/education/ieee.jpg",
      logoAlt: "NSBM IEEE Student Branch logo",
      logoTone: "light",
    },
    {
      id: "ai-association-exec",
      branch: "leadership",
      date: "2026 – Present",
      title: "Executive Committee",
      organization: "NSBM AI Association",
      summary:
        "Serving on the Executive Committee of the NSBM Artificial Intelligence Association, supporting campus AI initiatives and community events.",
      status: "Active",
      logoSrc: "/logos/education/naia.png",
      logoAlt: "NSBM Artificial Intelligence Association logo",
      logoTone: "dark",
    },
    {
      id: "aws-sbg-committee",
      branch: "leadership",
      date: "2026 – Present",
      title: "Committee Member",
      organization: "AWS Student Builder Group",
      summary:
        "Active committee member at NSBM Green University, contributing to cloud-focused student workshops and community programs.",
      status: "Active",
      logoSrc: "/logos/education/aws-sbg.png",
      logoAlt: "AWS Student Builder Group logo",
      logoTone: "dark",
    },
    {
      id: "al-physical-sciences",
      branch: "main",
      date: "2014 – 2022",
      title: "Advanced Level — Physical Sciences",
      organization: "Dharmaraja College, Kandy",
      summary: "Completed secondary education in the Physical Sciences stream.",
      logoSrc: "/logos/education/dharmaraja.png",
      logoAlt: "Dharmaraja College crest",
      logoTone: "light",
    },
  ],
});
