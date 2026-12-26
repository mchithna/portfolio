import { z } from "zod";

export const projectTypeSchema = z.enum(["team", "solo", "hackathon"]);

export const profileSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  location: z.string().min(1),
  timezone: z.string().min(1),
  utcLabel: z.string().min(1),
  status: z.string().min(1),
  headline: z.string().min(1),
  bio: z.string().min(1),
  email: z.string().min(1),
  githubUrl: z.string().min(1),
  linkedinUrl: z.string().min(1),
  resumePath: z.string().min(1),
  availability: z.string().min(1),
});

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  year: z.string().min(1),
  type: projectTypeSchema,
  summary: z.string().min(1),
  role: z.string().min(1),
  contribution: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  tags: z.array(z.string().min(1)).min(1),
  preview: z.object({
    kind: z.enum(["screenshot", "architecture"]),
    src: z.string().optional(),
    alt: z.string().min(1),
  }),
  links: z.object({
    caseStudy: z.boolean(),
    github: z.string().optional(),
    liveDemo: z.string().optional(),
  }),
  featured: z.boolean(),
  architecture: z
    .object({
      diagramId: z.string().min(1),
      tradeoffs: z.array(z.string().min(1)).min(1),
    })
    .optional(),
  event: z
    .object({
      name: z.string().min(1),
      result: z.string().min(1),
    })
    .optional(),
  certificateUrl: z.string().optional(),
});

export const certificationSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  issuer: z.string().min(1),
  date: z.string().min(1),
  verifyUrl: z.string().min(1),
  featured: z.boolean(),
});

export const educationSchema = z.object({
  degree: z.object({
    institution: z.string().min(1),
    program: z.string().min(1),
    period: z.string().min(1),
    modules: z.array(z.string().min(1)).min(1),
  }),
  clubs: z
    .array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        period: z.string().min(1),
        summary: z.string().min(1),
      }),
    )
    .min(1),
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type Education = z.infer<typeof educationSchema>;
export type ProjectType = z.infer<typeof projectTypeSchema>;

export function defineContent<T>(schema: z.ZodType<T>, data: unknown): T {
  return schema.parse(data);
}
