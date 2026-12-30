import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "../../../../content/projects";
import { MediaPlaceholder } from "@/components/media-placeholder";
import { isVerifiedUrl } from "@/lib/content-helpers";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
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

  if (!project) notFound();

  const hasGithub = isVerifiedUrl(project.links.github);
  const hasLiveDemo = isVerifiedUrl(project.links.liveDemo);
  const previewSrc = isVerifiedUrl(project.preview.src, { allowRelative: true })
    ? project.preview.src
    : null;

  return (
    <main id="main" className="case-main page-wrap">
      <p className="stamp">
        <Link href="/projects">← Projects</Link>
      </p>
      <h1>{project.title}</h1>
      <p className="hero-bio">{project.overview ?? project.summary}</p>

      <div className="project-frame case-preview">
        {previewSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={previewSrc} alt={project.preview.alt} />
        ) : (
          <MediaPlaceholder />
        )}
      </div>

      <div className="role-block">
        <p>
          <span className="stamp">Role</span>
          <br />
          {project.role}
        </p>
        <p>
          <span className="stamp">My contribution</span>
          <br />
          {project.contribution}
        </p>
      </div>

      {project.features && project.features.length > 0 ? (
        <section>
          <h2>Key features</h2>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h2>Technology stack</h2>
        <div className="tag-row">
          {project.stack.map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <div className="card-links">
        {hasGithub ? (
          <a
            className="btn-ghost"
            href={project.links.github}
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        ) : null}
        {hasLiveDemo ? (
          <a
            className="btn-ghost"
            href={project.links.liveDemo}
            target="_blank"
            rel="noreferrer"
          >
            Live demo ↗
          </a>
        ) : null}
      </div>
    </main>
  );
}
