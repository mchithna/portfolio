import { defineContent, certificationSchema } from "./schema";
import { z } from "zod";

export const certifications = defineContent(z.array(certificationSchema), [
  {
    id: "cs50x",
    name: "CS50x: Introduction to Computer Science",
    issuer: "Harvard University",
    date: "Apr 2026",
    category: "course",
    credentialId: "7a8d97f4-3839-4ba8-a815-2e4bc093ea13",
    summary: "Computer science foundations, including C programming.",
    verifyUrl:
      "https://certificates.cs50.io/7a8d97f4-3839-4ba8-a815-2e4bc093ea13.pdf?size=letter",
    featured: true,
  },
  {
    id: "cs50p",
    name: "CS50P: Introduction to Programming with Python",
    issuer: "Harvard University",
    date: "Jan 2025",
    category: "course",
    credentialId: "ae9bd06c-3aa2-4465-8d77-06519a2c7abe",
    summary: "Programming foundations with Python.",
    verifyUrl:
      "https://certificates.cs50.io/ae9bd06c-3aa2-4465-8d77-06519a2c7abe.pdf?size=letter",
    featured: false,
  },
  {
    id: "oci-ai-foundations",
    name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issuer: "Oracle",
    date: "Aug 2025",
    category: "certification",
    summary: "Artificial intelligence foundations on Oracle Cloud Infrastructure.",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=EC7C111EF35A694B257E63FA95C73C849E44C1A25BF55BB01AE3AAC56FB4EEAB",
    featured: false,
  },
  {
    id: "docker-foundations",
    name: "Docker Foundations Professional Certificate",
    issuer: "Docker, Inc.",
    date: "Jan 2026",
    category: "certification",
    summary: "Docker products and containerization fundamentals.",
    verifyUrl:
      "https://www.linkedin.com/learning/certificates/6b98765cdce8cd5e07764be6765ac922337b13d9e002252c4ba7e63d82bbd5e8/",
    featured: true,
  },
  {
    id: "postman-api-student-expert",
    name: "Postman API Fundamentals Student Expert",
    issuer: "Postman",
    date: "Sep 2025",
    category: "badge",
    credentialId: "Ylss5_O_QmGQF5_YZ1kJ1Q",
    summary: "API development fundamentals with Postman.",
    verifyUrl: "https://badgr.com/public/assertions/Ylss5_O_QmGQF5_YZ1kJ1Q",
    featured: false,
  },
  {
    id: "oracle-data-platform-foundations",
    name: "Oracle Data Platform 2025 Certified Foundations Associate",
    issuer: "Oracle",
    date: "Nov 2025",
    category: "certification",
    summary: "Data migration and Oracle Database foundations.",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=A583976DD83825331B68B623618F50CBE1BEE8C4304B088C62D4A863E98D726A",
    featured: false,
  },
  {
    id: "gemini-university-student",
    name: "Gemini Certified University Student",
    issuer: "Google for Education",
    date: "Nov 2025",
    category: "badge",
    credentialId: "43401666-d55d-48be-ad61-4382cbe92e74",
    summary: "University student credential covering artificial intelligence.",
    verifyUrl:
      "https://edu.google.accredible.com/43401666-d55d-48be-ad61-4382cbe92e74",
    featured: false,
  },
  {
    id: "oci-genai-professional",
    name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issuer: "Oracle",
    date: "Oct 2025",
    category: "certification",
    summary: "Generative AI on Oracle Cloud Infrastructure.",
    verifyUrl:
      "https://catalog-education.oracle.com/ords/certview/sharebadge?id=02BFAC9537A6A3080C15DEAB6A6606AE102652957F94502CCBC5F77012AE680F",
    featured: true,
  },
  {
    id: "aviatrix-multicloud-network",
    name: "Multicloud Network Associate",
    issuer: "Aviatrix",
    date: "Oct 2025",
    category: "certification",
    credentialId: "824051d8-94d2-4d74-ac03-29d1155790cf",
    summary: "Networking and cloud computing across multicloud environments.",
    verifyUrl:
      "https://www.credly.com/badges/824051d8-94d2-4d74-ac03-29d1155790cf/linked_in_profile",
    featured: false,
  },
  {
    id: "aws-educate-ml-foundations",
    name: "AWS Educate Machine Learning Foundations",
    issuer: "Amazon Web Services (AWS)",
    date: "Sep 2025",
    category: "badge",
    credentialId: "59548470-c9dd-497b-8d61-7f29b31ab060",
    summary: "Training badge covering machine learning foundations.",
    verifyUrl:
      "https://www.credly.com/badges/59548470-c9dd-497b-8d61-7f29b31ab060/linked_in_profile",
    featured: false,
  },
]);
