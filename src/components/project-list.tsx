"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectType } from "../../content/schema";
import { ProjectCard } from "./project-card";

const filters: Array<"all" | ProjectType> = ["all", "team", "solo", "hackathon"];

export function ProjectList({
  projects,
  variant = "showcase",
}: {
  projects: Project[];
  variant?: "featured" | "showcase";
}) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.type === filter),
    [filter, projects],
  );

  if (variant === "featured") {
    return (
      <div className="project-featured-list">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} variant="featured" />
        ))}
      </div>
    );
  }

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
      {visible.length === 0 ? (
        <p className="empty-filter">No projects in this filter yet.</p>
      ) : (
        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </>
  );
}
