"use client";

import { useMemo, useState } from "react";
import type {
  Education,
  EducationMilestone,
  MilestoneBranch,
} from "../../content/schema";
import { formatIndex } from "@/lib/content-helpers";

const branchMeta: Record<MilestoneBranch, { label: string; legend: string }> = {
  main: { label: "main", legend: "main · Academic" },
  leadership: { label: "leadership", legend: "leadership · Campus & Community" },
  technical: { label: "technical", legend: "technical · Milestones" },
};

function buildMilestones(education: Education): EducationMilestone[] {
  if (education.milestones && education.milestones.length > 0) {
    return education.milestones;
  }

  const derived: EducationMilestone[] = [
    {
      id: "degree-main",
      branch: "main",
      date: education.degree.period,
      title: education.degree.program,
      organization: education.degree.institution,
      summary: "Core undergraduate coursework and academic foundation.",
      highlights: education.degree.modules,
    },
    ...education.clubs.map((club, index) => ({
      id: `club-${index + 1}`,
      branch: "leadership" as const,
      date: club.period,
      title: club.role,
      organization: club.name,
      summary: club.summary,
    })),
  ];

  return derived;
}

function InspectorBody({
  milestone,
  index,
}: {
  milestone: EducationMilestone;
  index: number;
}) {
  const highlightsLabel =
    milestone.branch === "main" ? "Relevant modules" : "Highlights & contributions";

  return (
    <div className="inspector-body">
      <div className="inspector-meta">
        <span>NODE {formatIndex(index)}</span>
        <span aria-hidden="true">·</span>
        <span
          className="history-branch-pill"
          style={{
            borderColor:
              milestone.branch === "main"
                ? "var(--retro-orange)"
                : milestone.branch === "leadership"
                  ? "var(--retro-teal)"
                  : "var(--retro-green)",
            color:
              milestone.branch === "main"
                ? "var(--retro-orange)"
                : milestone.branch === "leadership"
                  ? "var(--retro-teal)"
                  : "var(--retro-green)",
          }}
        >
          {branchMeta[milestone.branch].label}
        </span>
        {milestone.status ? (
          <>
            <span aria-hidden="true">·</span>
            <span>{milestone.status}</span>
          </>
        ) : null}
      </div>

      <h3 className="inspector-title">{milestone.title}</h3>
      {milestone.organization ? (
        <p className="inspector-org">{milestone.organization}</p>
      ) : null}
      <p
        style={{
          margin: 0,
          fontFamily: "var(--font-mono), monospace",
          fontSize: "0.78rem",
          color: "var(--retro-light-muted)",
        }}
      >
        {milestone.date}
      </p>

      <p className="inspector-summary">{milestone.summary}</p>

      {milestone.highlights && milestone.highlights.length > 0 ? (
        <div>
          <h4 className="inspector-list-head">{highlightsLabel}</h4>
          <ul className="inspector-list">
            {milestone.highlights.map((item, itemIndex) => (
              <li key={`${milestone.id}-h-${itemIndex}`}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

export function EducationTimeline({ education }: { education: Education }) {
  const milestones = useMemo(() => buildMilestones(education), [education]);
  const [selectedId, setSelectedId] = useState<string>(milestones[0]?.id ?? "");

  const presentBranches = useMemo(() => {
    const set = new Set<MilestoneBranch>();
    milestones.forEach((m) => set.add(m.branch));
    return (["main", "leadership", "technical"] as MilestoneBranch[]).filter((b) =>
      set.has(b),
    );
  }, [milestones]);

  const activeIndex = useMemo(() => {
    const found = milestones.findIndex((m) => m.id === selectedId);
    return found >= 0 ? found : 0;
  }, [milestones, selectedId]);

  const activeMilestone = milestones[activeIndex];

  return (
    <div className="history-shell">
      <div className="history-toolbar">
        <span className="history-cmd">$ git log --graph --all</span>
        <div className="history-legend" aria-label="Branch legend">
          {presentBranches.map((branch) => (
            <span key={branch} className="history-legend-item">
              <span
                className="branch-glyph"
                data-branch={branch}
                aria-hidden="true"
              />
              <span>{branchMeta[branch].legend}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="history-layout">
        <div className="history-graph-pane">
          <ol className="history-list" aria-label="Education and leadership timeline">
            {milestones.map((milestone, index) => {
              const isSelected = milestone.id === activeMilestone?.id;
              return (
                <li
                  key={milestone.id}
                  className="history-item"
                  data-branch={milestone.branch}
                  data-selected={isSelected ? "true" : "false"}
                >
                  <span className="history-rail" aria-hidden="true">
                    <span className="history-node" />
                  </span>

                  <div className="history-row-wrap">
                    <button
                      type="button"
                      className="history-row-btn"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(milestone.id)}
                    >
                      <span className="history-row-top">
                        <span>{milestone.date}</span>
                        <span className="history-branch-pill">
                          {branchMeta[milestone.branch].label}
                        </span>
                      </span>
                      <span className="history-row-title">{milestone.title}</span>
                      {milestone.organization ? (
                        <span className="history-row-org">
                          {milestone.organization}
                        </span>
                      ) : null}
                      <span className="history-row-summary">
                        {milestone.summary}
                      </span>
                    </button>

                    {isSelected ? (
                      <div className="history-inline-inspector">
                        <InspectorBody milestone={milestone} index={index} />
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <aside
          className="history-desktop-inspector"
          aria-label="Selected milestone details"
          aria-live="polite"
        >
          {activeMilestone ? (
            <InspectorBody milestone={activeMilestone} index={activeIndex} />
          ) : null}
        </aside>
      </div>
    </div>
  );
}
