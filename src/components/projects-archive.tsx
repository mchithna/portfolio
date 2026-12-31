"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { DiskTone, Project, ProjectType } from "../../content/schema";
import {
  formatIndex,
  isPlaceholder,
  isVerifiedUrl,
  toExecutableLabel,
} from "@/lib/content-helpers";
import { MediaPlaceholder } from "./media-placeholder";
import { SpecimenPlate } from "./specimen-plate";

const typeLabels: Record<ProjectType, string> = {
  team: "Team Project",
  solo: "Solo Build",
  hackathon: "Hackathon",
};

const defaultToneByType: Record<ProjectType, DiskTone> = {
  team: "teal",
  solo: "beige",
  hackathon: "terracotta",
};

function ProjectTypeIcon({ type }: { type: ProjectType }) {
  if (type === "team") {
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="2.5" y="3.5" width="15" height="10.5" rx="1" />
        <path d="M6.5 17h7M10 14v3M6 8.5h8" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "hackathon") {
    return (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M11 2L4.5 11H10l-1 7 6.5-9H10l1-7z" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <path d="M4.5 6.5L8 10l-3.5 3.5M10.5 13.5h5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="3.5" width="16" height="13" rx="1" />
    </svg>
  );
}

export function ProjectsArchive({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<"all" | ProjectType>("all");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const [visibleStart, setVisibleStart] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);

  const trackRef = useRef<HTMLUListElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const triggerMapRef = useRef<Map<string, HTMLButtonElement | null>>(new Map());
  const lastTriggerKeyRef = useRef<string | null>(null);
  const dialogTitleId = useId();

  const availableTypes = useMemo(() => {
    const present = new Set<ProjectType>();
    projects.forEach((p) => present.add(p.type));
    return (["team", "solo", "hackathon"] as ProjectType[]).filter((t) =>
      present.has(t),
    );
  }, [projects]);

  const visibleProjects = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.type === filter),
    [filter, projects],
  );

  const spineProjects = useMemo(
    () => visibleProjects.slice(3),
    [visibleProjects],
  );

  const selectedProject = useMemo(
    () => projects.find((project) => project.slug === selectedSlug) ?? null,
    [projects, selectedSlug],
  );

  function syncCarouselWindow() {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.firstElementChild as HTMLElement | null;
    if (!firstSlide) return;

    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const slideWidth = firstSlide.getBoundingClientRect().width;
    const step = slideWidth + gap;
    if (step <= 0) return;

    const count = Math.max(
      1,
      Math.min(3, Math.round((track.clientWidth + gap) / step)),
    );
    const maxStart = Math.max(0, visibleProjects.length - count);
    const nextStart = Math.max(
      0,
      Math.min(maxStart, Math.round(track.scrollLeft / step)),
    );

    setVisibleCount(count);
    setVisibleStart(nextStart);
  }

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const observer = new ResizeObserver(() => {
      syncCarouselWindow();
    });
    observer.observe(track);
    return () => {
      observer.disconnect();
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleProjects.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
      closeBtnRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    if (!lightboxImage) return;
    const lightbox = lightboxRef.current;
    if (lightbox && !lightbox.open) {
      lightbox.showModal();
    }
    return () => {
      if (lightbox?.open) {
        lightbox.close();
      }
    };
  }, [lightboxImage]);

  function handleFilterChange(nextFilter: "all" | ProjectType) {
    setFilter(nextFilter);
    setVisibleStart(0);
    trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }

  function handleTrackScroll() {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
    }
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      syncCarouselWindow();
    });
  }

  function scrollBySlide(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    const firstSlide = track.firstElementChild as HTMLElement | null;
    if (!firstSlide) return;

    const styles = window.getComputedStyle(track);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || "0") || 0;
    const step = firstSlide.getBoundingClientRect().width + gap;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }

  function openProject(slug: string, triggerKey: string) {
    lastTriggerKeyRef.current = triggerKey;
    setSelectedSlug(slug);
  }

  function handleDialogClose() {
    setLightboxImage(null);
    setSelectedSlug(null);
    const returnKey = lastTriggerKeyRef.current;
    if (returnKey) {
      window.requestAnimationFrame(() => {
        triggerMapRef.current.get(returnKey)?.focus();
      });
    }
  }

  const verifiedShots = useMemo(() => {
    if (!selectedProject) return [];
    const list = (selectedProject.screenshots ?? []).filter((shot) =>
      isVerifiedUrl(shot.src, { allowRelative: true }),
    );
    if (
      list.length === 0 &&
      selectedProject.preview.kind === "screenshot" &&
      isVerifiedUrl(selectedProject.preview.src, { allowRelative: true })
    ) {
      list.push({
        src: selectedProject.preview.src!,
        alt: selectedProject.preview.alt,
      });
    }
    return list;
  }, [selectedProject]);

  const hasGithub = isVerifiedUrl(selectedProject?.links.github);
  const hasLiveDemo = isVerifiedUrl(selectedProject?.links.liveDemo);
  const hasDocs = isVerifiedUrl(selectedProject?.links.docs);
  const hasCert = isVerifiedUrl(selectedProject?.certificateUrl);
  const hasAnyExternalLink = hasGithub || hasLiveDemo || hasDocs || hasCert;
  const challenges =
    selectedProject?.challenges && selectedProject.challenges.length > 0
      ? selectedProject.challenges
      : selectedProject?.architecture?.tradeoffs ?? [];

  const total = visibleProjects.length;
  const clampedStart = Math.min(visibleStart, Math.max(0, total - 1));
  const clampedEnd = Math.min(total, clampedStart + visibleCount);
  const canPrev = total > visibleCount && clampedStart > 0;
  const canNext = total > visibleCount && clampedEnd < total;

  const rangeLabel =
    total === 0
      ? "00 OF 00"
      : `${String(clampedStart + 1).padStart(2, "0")}–${String(clampedEnd).padStart(2, "0")} OF ${String(total).padStart(2, "0")}`;

  return (
    <div className="archive-shell">
      <div className="archive-toolbar">
        {availableTypes.length > 1 ? (
          <div
            className="archive-filter-group"
            role="group"
            aria-label="Filter project archive by category"
          >
            <button
              type="button"
              className="os-filter-pill"
              aria-pressed={filter === "all"}
              onClick={() => handleFilterChange("all")}
            >
              All <span className="os-filter-count">({projects.length})</span>
            </button>
            {availableTypes.map((type) => {
              const count = projects.filter((p) => p.type === type).length;
              return (
                <button
                  key={type}
                  type="button"
                  className="os-filter-pill"
                  aria-pressed={filter === type}
                  onClick={() => handleFilterChange(type)}
                >
                  {typeLabels[type]}{" "}
                  <span className="os-filter-count">({count})</span>
                </button>
              );
            })}
          </div>
        ) : (
          <div />
        )}

        <div className="archive-controls">
          <span className="archive-counter" role="status" aria-live="polite">
            {rangeLabel}
          </span>
          <div className="archive-nav-btns" role="group" aria-label="Carousel navigation">
            <button
              type="button"
              className="archive-nav-btn"
              disabled={!canPrev}
              onClick={() => scrollBySlide(-1)}
              aria-label="Previous project disk"
            >
              ← Prev
            </button>
            <button
              type="button"
              className="archive-nav-btn"
              disabled={!canNext}
              onClick={() => scrollBySlide(1)}
              aria-label="Next project disk"
            >
              Next →
            </button>
          </div>
          <span className="archive-sep" aria-hidden="true">
            ·
          </span>
          <Link className="section-meta-link archive-index-link" href="/projects">
            All projects index →
          </Link>
        </div>
      </div>

      <ul
        ref={trackRef}
        className="disk-carousel"
        aria-label="Project archive carousel"
        onScroll={handleTrackScroll}
      >
        {visibleProjects.map((project, index) => {
          const tone = project.diskTone ?? defaultToneByType[project.type];
          const categoryLabel = project.category ?? typeLabels[project.type];
          const yearClean = !isPlaceholder(project.year) ? project.year : null;
          const statusClean =
            project.status && !isPlaceholder(project.status)
              ? project.status
              : null;
          const footerMeta =
            yearClean && statusClean
              ? `${yearClean} · ${statusClean}`
              : statusClean ?? yearClean ?? `DISK ${formatIndex(index)}`;
          const triggerKey = `disk:${project.slug}`;

          return (
            <li key={project.slug} className="disk-slide">
              <button
                ref={(node) => {
                  triggerMapRef.current.set(triggerKey, node);
                }}
                type="button"
                className="floppy-disk"
                data-tone={tone}
                aria-label={`Open project: ${project.title}`}
                onClick={() => openProject(project.slug, triggerKey)}
              >
                <span className="floppy-shutter-well" aria-hidden="true">
                  <span className="floppy-shutter">
                    <span className="floppy-shutter-slot" />
                  </span>
                </span>
                <span className="floppy-corner-note" aria-hidden="true">
                  HD · 1.44
                </span>

                <span className="floppy-label">
                  <span className="floppy-label-stripe">
                    <span>
                      {formatIndex(index)} / {categoryLabel}
                    </span>
                    <span className="floppy-icon" aria-hidden="true">
                      <ProjectTypeIcon type={project.type} />
                    </span>
                  </span>

                  <span className="floppy-title">{project.title}</span>
                  <span className="floppy-summary">{project.summary}</span>
                  <span className="floppy-stack">{project.stack.join(" · ")}</span>

                  <span className="floppy-footer">
                    <span>{footerMeta}</span>
                    <span className="floppy-cta">Inspect disk ↗</span>
                  </span>
                </span>

                <span className="floppy-write-notch" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>

      {spineProjects.length > 0 ? (
        <div className="disk-spine-tray">
          <div className="disk-spine-tray-head">
            <span>MORE IN ARCHIVE</span>
            <span>{String(spineProjects.length).padStart(2, "0")} ADDITIONAL DISKS</span>
          </div>
          <ul className="disk-spine-list" aria-label="Additional projects in archive">
            {spineProjects.map((project, offset) => {
              const realIndex = offset + 3;
              const tone = project.diskTone ?? defaultToneByType[project.type];
              const categoryLabel = project.category ?? typeLabels[project.type];
              const inTray =
                realIndex >= clampedStart && realIndex < clampedEnd;
              const triggerKey = `spine:${project.slug}`;

              return (
                <li key={project.slug} className="disk-spine-item">
                  <button
                    ref={(node) => {
                      triggerMapRef.current.set(triggerKey, node);
                    }}
                    type="button"
                    className="disk-spine-btn"
                    data-tone={tone}
                    data-in-tray={inTray ? "true" : "false"}
                    aria-label={`Open project: ${project.title}`}
                    onClick={() => openProject(project.slug, triggerKey)}
                  >
                    <span className="disk-spine-index">
                      {formatIndex(realIndex)}
                    </span>
                    <span className="disk-spine-main">
                      <span className="disk-spine-title">{project.title}</span>
                      <span className="disk-spine-summary">{project.summary}</span>
                    </span>
                    <span className="disk-spine-stack">
                      {project.stack.join(" · ")}
                    </span>
                    <span className="disk-spine-cat">{categoryLabel}</span>
                    <span className="disk-spine-action">
                      {inTray ? (
                        <span className="disk-spine-intray">● In tray</span>
                      ) : null}
                      <span className="disk-spine-inspect">Inspect ↗</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <dialog
        ref={dialogRef}
        className="project-dialog"
        aria-labelledby={dialogTitleId}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            dialogRef.current.close();
          }
        }}
      >
        {selectedProject ? (
          <>
            <div className="project-dialog-bar">
              <div className="project-dialog-bar-title">
                <i className="os-led os-led-orange" aria-hidden="true" />
                <span>
                  {selectedProject.filename ?? toExecutableLabel(selectedProject.slug)}
                </span>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="project-dialog-close"
                onClick={() => dialogRef.current?.close()}
                aria-label={`Close ${selectedProject.title} details`}
              >
                Close [×]
              </button>
            </div>

            <div className="project-dialog-body">
              <header className="project-dialog-head">
                <div className="project-dialog-badges">
                  <span className="retro-chip retro-chip-teal">
                    {selectedProject.category ?? typeLabels[selectedProject.type]}
                  </span>
                  {selectedProject.status ? (
                    <span className="retro-chip retro-chip-orange">
                      {selectedProject.status}
                    </span>
                  ) : null}
                  {!isPlaceholder(selectedProject.year) ? (
                    <span className="retro-chip">{selectedProject.year}</span>
                  ) : null}
                  {selectedProject.event ? (
                    <span className="retro-chip">
                      {selectedProject.event.name} · {selectedProject.event.result}
                    </span>
                  ) : null}
                </div>
                <h3 id={dialogTitleId} className="project-dialog-title">
                  {selectedProject.title}
                </h3>
              </header>

              <div className="project-dialog-grid">
                {verifiedShots.length > 0 ||
                selectedProject.preview.kind === "architecture" ||
                selectedProject.preview.kind === "screenshot" ? (
                  <div className="project-dialog-visual">
                    <p className="project-dialog-label">
                      {verifiedShots.length > 0
                        ? "Visual preview"
                        : selectedProject.preview.kind === "architecture"
                          ? "Architecture plate"
                          : "Visual preview"}
                    </p>
                    {verifiedShots.length > 0 ? (
                      verifiedShots.map((shot) => (
                        <figure key={shot.src} style={{ margin: 0 }}>
                          <button
                            type="button"
                            className="project-dialog-shot-btn"
                            aria-label={`Enlarge screenshot: ${shot.alt}`}
                            onClick={() =>
                              setLightboxImage({ src: shot.src, alt: shot.alt })
                            }
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              className="project-dialog-shot"
                              src={shot.src}
                              alt={shot.alt}
                              loading="lazy"
                            />
                          </button>
                          {shot.caption ? (
                            <figcaption className="project-dialog-pending" style={{ marginTop: "0.35rem" }}>
                              {shot.caption}
                            </figcaption>
                          ) : null}
                        </figure>
                      ))
                    ) : selectedProject.preview.kind === "architecture" ? (
                      <SpecimenPlate />
                    ) : (
                      <MediaPlaceholder />
                    )}
                  </div>
                ) : null}

                <div className="project-dialog-section">
                  <div>
                    <h4 className="project-dialog-label">Project overview</h4>
                    <p className="project-dialog-text" style={{ marginTop: "0.3rem" }}>
                      {selectedProject.overview ?? selectedProject.summary}
                    </p>
                  </div>

                  <div style={{ marginTop: "0.85rem" }}>
                    <h4 className="project-dialog-label">Role</h4>
                    <p className="project-dialog-text" style={{ marginTop: "0.25rem" }}>
                      {selectedProject.role}
                    </p>
                  </div>

                  <div style={{ marginTop: "0.85rem" }}>
                    <h4 className="project-dialog-label">My contribution</h4>
                    <p className="project-dialog-text" style={{ marginTop: "0.25rem" }}>
                      {selectedProject.contribution}
                    </p>
                  </div>
                </div>
              </div>

              <div className="project-dialog-section">
                <h4 className="project-dialog-label">Technology stack</h4>
                {selectedProject.stackGroups &&
                selectedProject.stackGroups.length > 0 ? (
                  <div className="project-dialog-stack-groups">
                    {selectedProject.stackGroups.map((group) => (
                      <div key={group.label}>
                        <p className="project-dialog-pending" style={{ marginBottom: "0.3rem" }}>
                          {group.label}
                        </p>
                        <div className="project-dialog-chips">
                          {group.items.map((item) => (
                            <span key={item} className="retro-chip">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="project-dialog-chips">
                    {selectedProject.stack.map((item) => (
                      <span key={item} className="retro-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {selectedProject.features && selectedProject.features.length > 0 ? (
                <div className="project-dialog-section">
                  <h4 className="project-dialog-label">Key features</h4>
                  <ul className="project-dialog-list">
                    {selectedProject.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {challenges.length > 0 ? (
                <div className="project-dialog-section">
                  <h4 className="project-dialog-label">
                    Technical challenges &amp; engineering decisions
                  </h4>
                  <ul className="project-dialog-list">
                    {challenges.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            <footer className="project-dialog-footer">
              {selectedProject.links.caseStudy ? (
                <Link
                  className="project-dialog-link"
                  href={`/projects/${selectedProject.slug}`}
                >
                  Read case study →
                </Link>
              ) : null}
              {hasGithub ? (
                <a
                  className="project-dialog-link project-dialog-link-secondary"
                  href={selectedProject.links.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub repository ↗
                </a>
              ) : null}
              {hasLiveDemo ? (
                <a
                  className="project-dialog-link project-dialog-link-secondary"
                  href={selectedProject.links.liveDemo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live demo ↗
                </a>
              ) : null}
              {hasDocs ? (
                <a
                  className="project-dialog-link project-dialog-link-secondary"
                  href={selectedProject.links.docs}
                  target="_blank"
                  rel="noreferrer"
                >
                  Documentation ↗
                </a>
              ) : null}
              {hasCert ? (
                <a
                  className="project-dialog-link project-dialog-link-secondary"
                  href={selectedProject.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  Event certificate ↗
                </a>
              ) : null}
              {!hasAnyExternalLink && !selectedProject.links.caseStudy ? (
                <p className="project-dialog-pending">
                  External repository and live demo links pending in content/projects.ts.
                </p>
              ) : !hasAnyExternalLink ? (
                <p className="project-dialog-pending">
                  External links will appear here once verified URLs are added.
                </p>
              ) : null}
            </footer>
          </>
        ) : null}
      </dialog>

      {lightboxImage ? (
        <dialog
          ref={lightboxRef}
          className="lightbox-backdrop"
          aria-label="Enlarged project screenshot"
          onClose={() => setLightboxImage(null)}
          onClick={(event) => {
            if (event.target === lightboxRef.current) {
              lightboxRef.current.close();
            }
          }}
        >
          <div
            className="lightbox-frame"
            onClick={(event) => event.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={lightboxImage.src} alt={lightboxImage.alt} />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "1rem",
                alignItems: "center",
              }}
            >
              <span className="project-dialog-bar-title">{lightboxImage.alt}</span>
              <button
                type="button"
                className="project-dialog-close"
                onClick={() => lightboxRef.current?.close()}
              >
                Close [×]
              </button>
            </div>
          </div>
        </dialog>
      ) : null}
    </div>
  );
}
