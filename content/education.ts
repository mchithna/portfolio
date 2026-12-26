import { defineContent, educationSchema } from "./schema";

export const education = defineContent(educationSchema, {
  degree: {
    institution: "[TODO] University",
    program: "[TODO] BSc Computer Science, third year",
    period: "[TODO] Start — Present",
    modules: [
      "[TODO] CS module",
      "[TODO] CS module",
      "[TODO] CS module",
      "[TODO] CS module",
    ],
  },
  clubs: [
    {
      name: "[TODO] Technical club or community",
      role: "[TODO] Organizing or leadership role",
      period: "[TODO] Period",
      summary: "[TODO] What you organized, led, or taught.",
    },
    {
      name: "[TODO] Technical club or community",
      role: "[TODO] Role",
      period: "[TODO] Period",
      summary: "[TODO] Technical contribution, not a design showcase.",
    },
  ],
});
