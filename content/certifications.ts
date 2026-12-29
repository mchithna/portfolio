import { defineContent, certificationSchema } from "./schema";
import { z } from "zod";

export const certifications = defineContent(z.array(certificationSchema), [
  {
    id: "todo-cert-1",
    name: "[TODO] Featured certification",
    issuer: "[TODO] Issuer",
    date: "[TODO] Date",
    category: "certification",
    verifyUrl: "[TODO] verify-url",
    featured: true,
  },
  {
    id: "todo-cert-2",
    name: "[TODO] Featured cloud credential",
    issuer: "[TODO] Issuer",
    date: "[TODO] Date",
    category: "certification",
    verifyUrl: "[TODO] verify-url",
    featured: true,
  },
  {
    id: "todo-course-1",
    name: "[TODO] Course completion",
    issuer: "[TODO] Issuer",
    date: "[TODO] Date",
    category: "course",
    verifyUrl: "[TODO] verify-url",
    featured: false,
  },
  {
    id: "todo-course-2",
    name: "[TODO] Course completion",
    issuer: "[TODO] Issuer",
    date: "[TODO] Date",
    category: "course",
    verifyUrl: "[TODO] verify-url",
    featured: false,
  },
  {
    id: "todo-badge-1",
    name: "[TODO] Learning badge",
    issuer: "[TODO] Issuer",
    date: "[TODO] Date",
    category: "badge",
    verifyUrl: "[TODO] verify-url",
    featured: false,
  },
]);
