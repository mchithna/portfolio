import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FlagshipCaseStudy from "../../../../content/projects/todo-flagship.mdx";
import { getProject, projects } from "../../../../content/projects";
import { OsWindow } from "@/components/os-window";
import { SpecimenPlate } from "@/components/specimen-plate";

const caseStudies = {
  "todo-flagship": FlagshipCaseStudy,
};

export function generateStaticParams() {
  return projects
    .filter((project) => project.links.caseStudy)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project" };
  return {
    title: `${project.title} · Minal Chithna`,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  const CaseStudy = caseStudies[slug as keyof typeof caseStudies];

  if (!project || !CaseStudy) notFound();

  return (
    <main id="main" className="case-main page-wrap">
      <p className="os-label">
        <Link href="/projects">Back to archive</Link>
      </p>
      <OsWindow title={`${project.slug}.case`}>
        <h1>{project.title}</h1>
        <p className="hero-bio">{project.summary}</p>
        <div className="project-frame" data-motion="project-frame">
          <SpecimenPlate />
        </div>
        <CaseStudy />
      </OsWindow>
    </main>
  );
}
