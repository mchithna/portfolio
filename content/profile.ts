import { defineContent, profileSchema } from "./schema";

export const profile = defineContent(profileSchema, {
  name: "Minal Chithna",
  shortName: "Minal C.",
  location: "Colombo, Sri Lanka",
  timezone: "Asia/Colombo",
  utcLabel: "UTC+5:30",
  status: "Open to SWE & Cloud Internships",
  role: "Cloud and fullstack engineer",
  headline:
    "Computer Science undergraduate building cloud, API, and applied AI systems.",
  bio: "I'm a Computer Science undergraduate at NSBM Green University, working across cloud platforms, containers, and applied AI. I like getting the architecture right first, then shipping something people can actually use.",
  email: "mchithna@gmail.com",
  githubUrl: "https://github.com/mchithna",
  linkedinUrl: "https://www.linkedin.com/in/minal-chithna",
  resumePath: "/resume.pdf",
});
