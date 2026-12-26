"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project, ProjectType } from "../../content/schema";
import { SpecimenPlate } from "./specimen-plate";

const filters: Array<"all" | ProjectType> = ["all", "team", "solo", "hackathon"];

export function ProjectList({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");
  const [openArch, setOpenArch] = useState<string | null>(null);

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.type === filter),
    [filter, projects],
  );

  return (
    <>
      <div className="filter-bar" role="group" aria-label="Filter projects">
        {filters.map((item) => (
          <button
            key={item}
            className="pill"
            type="button"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="project-list">
        {visible.map((project) => {
          const showArch = openArch === project.slug;
          return (
            <article className="project-card" key={project.slug}>
              <div className="project-frame" data-motion="project-frame">
                {project.preview.kind === "architecture" || showArch ? (
                  <SpecimenPlate />
                ) : (
                  <div className="project-frame-placeholder">
                    [TODO] 16:9 screenshot
                  </div>
                )}
              </div>
              {project.featured && project.architecture ? (
                <div className="view-toggle" role="group" aria-label="Project view">
                  <button
                    className="pill"
                    type="button"
                    aria-pressed={!showArch}
                    onClick={() => setOpenArch(null)}
                  >
                    Overview
                  </button>
                  <button
                    className="pill"
                    type="button"
                    aria-pressed={showArch}
                    onClick={() => setOpenArch(project.slug)}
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
              {showArch && project.architecture ? (
                <ul>
                  {project.architecture.tradeoffs.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{project.summary}</p>
              )}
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
                {project.links.github ? (
                  <span className="btn-ghost">{project.links.github}</span>
                ) : null}
                {project.links.liveDemo ? (
                  <span className="btn-ghost">{project.links.liveDemo}</span>
                ) : null}
                {project.certificateUrl ? (
                  <span className="btn-ghost">View Cert ↗ · {project.certificateUrl}</span>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
