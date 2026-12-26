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
        <p className="stamp">
          <Link href="/#projects">← Home</Link>
        </p>
        <div className="section-head">
          <p className="section-index">Projects</p>
          <h1 className="showcase-title">Solo, team, and hackathon work.</h1>
        </div>
        <ProjectList projects={projects} />
      </section>
    </main>
  );
}
