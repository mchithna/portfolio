"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "../../content/schema";
import { isVerifiedUrl } from "@/lib/content-helpers";
import { MediaPlaceholder } from "./media-placeholder";
import { SpecimenPlate } from "./specimen-plate";

export function ProjectCard({
  project,
  variant = "compact",
}: {
  project: Project;
  variant?: "featured" | "compact";
}) {
  const [showArch, setShowArch] = useState(false);
  const featured = variant === "featured";
  const previewSrc = isVerifiedUrl(project.preview.src, { allowRelative: true })
    ? project.preview.src
    : null;
  const showPlate =
    project.preview.kind === "architecture" || (featured && showArch);
  const hasGithub = isVerifiedUrl(project.links.github);
  const hasLiveDemo = isVerifiedUrl(project.links.liveDemo);
  const hasCert = isVerifiedUrl(project.certificateUrl);

  return (
    <article
      className={featured ? "project-card project-card-featured" : "project-card"}
    >
      {showPlate || previewSrc || project.preview.kind === "screenshot" ? (
        <div className="project-frame" data-motion="project-frame">
          {showPlate ? (
            <SpecimenPlate />
          ) : previewSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={previewSrc} alt={project.preview.alt} />
          ) : (
            <MediaPlaceholder />
          )}
        </div>
      ) : null}
      <div className="project-copy">
        {featured && project.architecture ? (
          <div className="view-toggle" role="group" aria-label="Project view">
            <button
              className="pill"
              type="button"
              aria-pressed={!showArch}
              onClick={() => setShowArch(false)}
            >
              Overview
            </button>
            <button
              className="pill"
              type="button"
              aria-pressed={showArch}
              onClick={() => setShowArch(true)}
            >
              Architecture
            </button>
          </div>
        ) : null}
        <div className="project-meta">
          {project.year ? <span className="stamp">{project.year}</span> : null}
          <span className="badge">{project.type}</span>
          {project.event ? (
            <span className="badge">
              {project.event.name} · {project.event.result}
            </span>
          ) : null}
        </div>
        <h3>{project.title}</h3>
        {featured && showArch && project.architecture ? (
          <ul>
            {project.architecture.tradeoffs.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p>{project.summary}</p>
        )}
        {featured ? (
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
        ) : null}
        <div className="tag-row">
          {project.stack.map((item) => (
            <span className="tag" key={item}>
              {item}
            </span>
          ))}
        </div>
        <div className="card-links">
          {project.links.caseStudy ? (
            <Link className="btn" href={`/projects/${project.slug}`}>
              Case Study →
            </Link>
          ) : null}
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
          {hasCert ? (
            <a
              className="btn-ghost"
              href={project.certificateUrl}
              target="_blank"
              rel="noreferrer"
            >
              View Cert ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
