"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "../../content/schema";
import { isHttpUrl } from "@/lib/content-links";
import { OsWindow } from "./os-window";
import { SpecimenPlate } from "./specimen-plate";

function ProjectScreen({ project }: { project: Project }) {
  const featured = Boolean(project.links.caseStudy);
  const cloud = project.tags.some((tag) => /cloud|aws/i.test(tag));

  return (
    <article className={featured ? "monitor-screen is-featured" : "monitor-screen"}>
      <p className="os-label">
        {project.year} · {project.type}
        {project.event ? ` · ${project.event.name}` : ""}
      </p>
      <h3>{project.title}</h3>
      <p className="monitor-problem">{project.summary}</p>
      {featured ? (
        <div className="monitor-plate">
          <SpecimenPlate />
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
        {isHttpUrl(project.links.liveDemo) ? (
          <a className="btn-ghost" href={project.links.liveDemo} target="_blank" rel="noreferrer">
            Live
          </a>
        ) : (
          <span className="btn-ghost is-pending">Live pending</span>
        )}
        {isHttpUrl(project.links.github) ? (
          <a className="btn-ghost" href={project.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        ) : (
          <span className="btn-ghost is-pending">GitHub pending</span>
        )}
      </div>
    </article>
  );
}

export function ProjectsMonitor({ projects }: { projects: Project[] }) {
  const pinRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const project = projects[active] ?? projects[0];

  useEffect(() => {
    const node = pinRef.current;
    if (!node || projects.length === 0) return;

    let revert: (() => void) | undefined;
    let cancelled = false;

    async function setup() {
      const gsapModule = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled || !pinRef.current) return;

      const gsap = gsapModule.default;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia();
      media.add(
        "(min-width: 840px) and (prefers-reduced-motion: no-preference)",
        () => {
          setPinned(true);
          const trigger = ScrollTrigger.create({
            trigger: pinRef.current,
            start: "top top+=72",
            end: () => `+=${Math.max(projects.length, 1) * Math.round(window.innerHeight * 0.7)}`,
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            onUpdate: (self) => {
              const next = Math.min(
                projects.length - 1,
                Math.floor(self.progress * projects.length),
              );
              setActive(next);
            },
          });
          ScrollTrigger.refresh();
          return () => {
            trigger.kill();
            setPinned(false);
            setActive(0);
          };
        },
      );

      revert = () => media.revert();
    }

    void setup();
    return () => {
      cancelled = true;
      revert?.();
    };
  }, [projects.length]);

  if (!project) return null;

  return (
    <div className="projects-monitor">
      <div
        className="projects-pin"
        ref={pinRef}
        data-pinned={pinned}
        aria-hidden={!pinned}
      >
        <OsWindow title="projects.exe" labelledBy="projects-window-title">
          <div className="monitor-layout">
            <div className="monitor-bezel">
              <div className="monitor-glass">
                <ProjectScreen project={project} />
              </div>
            </div>
            <div className="cartridge-row" role="tablist" aria-label="Load project">
              {projects.map((item, index) => (
                <button
                  key={item.slug}
                  className="cartridge"
                  type="button"
                  role="tab"
                  aria-selected={index === active}
                  onClick={() => {
                    setActive(index);
                    const node = pinRef.current;
                    if (!node || !pinned) return;
                    const start = node.getBoundingClientRect().top + window.scrollY - 72;
                    const span = Math.max(projects.length, 1) * window.innerHeight * 0.85;
                    const nextTop = start + (index / projects.length) * span + 8;
                    window.scrollTo({ top: nextTop, behavior: "auto" });
                  }}
                >
                  <span className="cartridge-label">{item.title}</span>
                </button>
              ))}
            </div>
          </div>
        </OsWindow>
      </div>

      <div className="projects-stack" aria-hidden={pinned}>
        {projects.map((item) => (
          <OsWindow key={item.slug} title={`${item.slug}.exe`}>
            <ProjectScreen project={item} />
          </OsWindow>
        ))}
      </div>
    </div>
  );
}
