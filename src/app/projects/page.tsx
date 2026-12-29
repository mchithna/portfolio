import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "../../../content/projects";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = {
  title: "Projects · Minal Chithna",
  description: "Solo, team, and hackathon work.",
};

export default function ProjectsPage() {
  return (
    <main id="main" className="showcase-main">
      <section className="section page-wrap">
        <p className="os-label">
          <Link href="/#projects">Back to desktop</Link>
        </p>
        <div className="section-head">
          <p className="section-index">Projects</p>
          <h1 className="showcase-title">Project archive.</h1>
        </div>
        <ProjectList projects={projects} />
      </section>
    </main>
  );
}
