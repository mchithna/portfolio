import { z } from "zod";

export const projectTypeSchema = z.enum(["team", "solo", "hackathon"]);
export const diskToneSchema = z.enum(["beige", "slate", "teal", "terracotta"]);
export const certificationCategorySchema = z.enum([
  "certification",
  "course",
  "badge",
]);
export const milestoneBranchSchema = z.enum(["main", "leadership", "technical"]);
export const logoToneSchema = z.enum(["light", "dark"]);
export const logoShapeSchema = z.enum(["square", "wide"]);
export const skillCategorySchema = z.enum([
  "languages",
  "frontend",
  "backend",
  "cloud",
]);
export const skillTierSchema = z.enum(["core", "proficient", "familiar"]);

export const profileSchema = z.object({
  name: z.string().min(1),
  shortName: z.string().min(1),
  location: z.string().min(1),
  timezone: z.string().min(1),
  utcLabel: z.string().min(1),
  status: z.string().min(1),
  headline: z.string().min(1),
  bio: z.object({
    bullets: z.array(z.string().min(1)).min(1),
    closing: z.string().min(1),
  }),
  role: z.string().min(1),
  email: z.string().min(1),
  githubUrl: z.string().min(1),
  linkedinUrl: z.string().min(1),
  resumePath: z.string().min(1),
});

export const projectSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(1),
  year: z.string().min(1).optional(),
  type: projectTypeSchema,
  category: z.string().min(1).optional(),
  status: z.string().min(1).optional(),
  filename: z.string().min(1).optional(),
  diskTone: diskToneSchema.optional(),
  summary: z.string().min(1),
  overview: z.string().min(1).optional(),
  role: z.string().min(1),
  contribution: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  stackGroups: z
    .array(
      z.object({
        label: z.string().min(1),
        items: z.array(z.string().min(1)).min(1),
      }),
    )
    .optional(),
  tags: z.array(z.string().min(1)).min(1),
  features: z.array(z.string().min(1)).optional(),
  challenges: z.array(z.string().min(1)).optional(),
  screenshots: z
    .array(
      z.object({
        src: z.string().min(1),
        alt: z.string().min(1),
        caption: z.string().optional(),
      }),
    )
    .optional(),
  preview: z.object({
    kind: z.enum(["screenshot", "architecture"]),
    src: z.string().optional(),
    alt: z.string().min(1),
  }),
  links: z.object({
    caseStudy: z.boolean(),
    github: z.string().optional(),
    liveDemo: z.string().optional(),
    docs: z.string().optional(),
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
  expiryDate: z.string().min(1).optional(),
  category: certificationCategorySchema.optional(),
  credentialId: z.string().min(1).optional(),
  summary: z.string().min(1).optional(),
  imageSrc: z.string().min(1).optional(),
  imageAlt: z.string().min(1).optional(),
  logoSrc: z.string().min(1).optional(),
  logoAlt: z.string().min(1).optional(),
  logoTone: logoToneSchema.optional(),
  verifyUrl: z.string().optional(),
  featured: z.boolean(),
});

export const educationMilestoneSchema = z.object({
  id: z.string().min(1),
  branch: milestoneBranchSchema,
  date: z.string().min(1),
  title: z.string().min(1),
  organization: z.string().min(1).optional(),
  summary: z.string().min(1),
  highlights: z.array(z.string().min(1)).optional(),
  status: z.string().min(1).optional(),
  logoSrc: z.string().min(1).optional(),
  logoAlt: z.string().min(1).optional(),
  logoTone: logoToneSchema.optional(),
  logoShape: logoShapeSchema.optional(),
});

export const educationSchema = z.object({
  degree: z.object({
    institution: z.string().min(1),
    program: z.string().min(1),
    period: z.string().min(1),
    modules: z.array(z.string().min(1)).optional(),
    logoSrc: z.string().min(1).optional(),
    logoAlt: z.string().min(1).optional(),
    logoTone: logoToneSchema.optional(),
    logoShape: logoShapeSchema.optional(),
  }),
  clubs: z
    .array(
      z.object({
        name: z.string().min(1),
        role: z.string().min(1),
        period: z.string().min(1),
        summary: z.string().min(1),
        logoSrc: z.string().min(1).optional(),
        logoAlt: z.string().min(1).optional(),
        logoTone: logoToneSchema.optional(),
        logoShape: logoShapeSchema.optional(),
      }),
    )
    .min(1),
  milestones: z.array(educationMilestoneSchema).optional(),
});

export const skillStickerSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  scale: z.number().min(0.5).max(1.8).default(1),
  rotate: z.number().min(-45).max(45).default(0),
  zIndex: z.number().int().min(1).max(50).optional(),
});

export const skillSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  category: skillCategorySchema,
  tier: skillTierSchema,
  icon: z.string().min(1),
  iconUrl: z.string().min(1).optional(),
  sticker: skillStickerSchema.optional(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Certification = z.infer<typeof certificationSchema>;
export type CertificationCategory = z.infer<typeof certificationCategorySchema>;
export type Education = z.infer<typeof educationSchema>;
export type EducationMilestone = z.infer<typeof educationMilestoneSchema>;
export type MilestoneBranch = z.infer<typeof milestoneBranchSchema>;
export type LogoTone = z.infer<typeof logoToneSchema>;
export type LogoShape = z.infer<typeof logoShapeSchema>;
export type ProjectType = z.infer<typeof projectTypeSchema>;
export type DiskTone = z.infer<typeof diskToneSchema>;
export type Skill = z.infer<typeof skillSchema>;
export type SkillCategory = z.infer<typeof skillCategorySchema>;
export type SkillTier = z.infer<typeof skillTierSchema>;
export type SkillSticker = z.infer<typeof skillStickerSchema>;

export function defineContent<T>(schema: z.ZodType<T>, data: unknown): T {
  return schema.parse(data);
}
