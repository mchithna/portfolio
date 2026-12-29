"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "../../content/schema";
import { isHttpUrl } from "@/lib/content-links";
import { OsWindow } from "./os-window";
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
  const showPlate =
    project.preview.kind === "architecture" || (featured && showArch);
  const cloud = project.tags.some((tag) => /cloud|aws/i.test(tag));

  return (
    <OsWindow
      title={`${project.slug}.exe`}
      className={featured ? "project-card project-card-featured" : "project-card"}
    >
      <div className="project-frame" data-motion="project-frame">
        {showPlate ? (
          <SpecimenPlate />
        ) : (
          <div className="project-frame-placeholder">{project.preview.alt}</div>
        )}
      </div>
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
          <span className="stamp">{project.year}</span>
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
          {cloud ? <span className="tag tag-cloud">built with cloud services</span> : null}
        </div>
        <div className="card-links">
          {project.links.caseStudy ? (
            <Link className="btn" href={`/projects/${project.slug}`}>
              Case study
            </Link>
          ) : null}
          {isHttpUrl(project.links.github) ? (
            <a className="btn-ghost" href={project.links.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          ) : (
            <span className="btn-ghost is-pending">GitHub pending</span>
          )}
          {isHttpUrl(project.links.liveDemo) ? (
            <a className="btn-ghost" href={project.links.liveDemo} target="_blank" rel="noreferrer">
              Live
            </a>
          ) : project.links.liveDemo ? (
            <span className="btn-ghost is-pending">Live pending</span>
          ) : null}
          {isHttpUrl(project.certificateUrl) ? (
            <a className="btn-ghost" href={project.certificateUrl} target="_blank" rel="noreferrer">
              View certificate
            </a>
          ) : project.certificateUrl ? (
            <span className="btn-ghost is-pending">Certificate pending</span>
          ) : null}
        </div>
      </div>
    </OsWindow>
  );
}
