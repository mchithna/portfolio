import { z } from "zod";
import { defineContent, skillSchema } from "./schema";

/**
 * Starter technical stack & MC-98 tower sticker layout.
 * Coordinates (x, y) are normalized 0–100% positions on the tower's flat side panel
 * so a future admin sticker editor can save positions directly without perspective math.
 */
export const skills = defineContent(z.array(skillSchema).min(1), [
  {
    id: "aws",
    name: "AWS",
    category: "cloud",
    tier: "core",
    icon: "aws",
    sticker: { x: 28, y: 17, scale: 1.24, rotate: -4, zIndex: 4 },
  },
  {
    id: "react",
    name: "React",
    category: "frameworks",
    tier: "core",
    icon: "react",
    sticker: { x: 75, y: 22, scale: 1.14, rotate: 6, zIndex: 3 },
  },
  {
    id: "python",
    name: "Python",
    category: "languages",
    tier: "core",
    icon: "python",
    sticker: { x: 24, y: 44, scale: 1.04, rotate: -6, zIndex: 3 },
  },
  {
    id: "java",
    name: "Java",
    category: "languages",
    tier: "proficient",
    icon: "java",
    sticker: { x: 52, y: 48, scale: 1.05, rotate: 2, zIndex: 5 },
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "languages",
    tier: "core",
    icon: "typescript",
    sticker: { x: 79, y: 54, scale: 1.08, rotate: 10, zIndex: 4 },
  },
  {
    id: "docker",
    name: "Docker",
    category: "cloud",
    tier: "proficient",
    icon: "docker",
    sticker: { x: 26, y: 74, scale: 1.08, rotate: -3, zIndex: 4 },
  },
  {
    id: "git",
    name: "Git",
    category: "tools",
    tier: "proficient",
    icon: "git",
    sticker: { x: 54, y: 75, scale: 0.94, rotate: -5, zIndex: 3 },
  },
  {
    id: "linux",
    name: "Linux",
    category: "tools",
    tier: "proficient",
    icon: "linux",
    sticker: { x: 78, y: 82, scale: 1.02, rotate: 5, zIndex: 3 },
  },
]);
