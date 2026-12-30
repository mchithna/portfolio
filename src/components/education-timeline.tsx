import Image from "next/image";
import type {
  Education,
  EducationMilestone,
  MilestoneBranch,
} from "../../content/schema";

const branchMeta: Record<MilestoneBranch, { label: string; legend: string }> = {
  main: { label: "main", legend: "main · Academic" },
  leadership: { label: "leadership", legend: "leadership · Campus & Community" },
  technical: { label: "technical", legend: "technical · Milestones" },
};

function buildMilestones(education: Education): EducationMilestone[] {
  if (education.milestones && education.milestones.length > 0) {
    return education.milestones;
  }

  return [
    {
      id: "degree-main",
      branch: "main",
      date: education.degree.period,
      title: education.degree.program,
      organization: education.degree.institution,
      summary: "Core undergraduate coursework and academic foundation.",
      highlights: education.degree.modules,
      logoSrc: education.degree.logoSrc,
      logoAlt: education.degree.logoAlt,
      logoTone: education.degree.logoTone,
      logoShape: education.degree.logoShape,
    },
    ...education.clubs.map((club, index) => ({
      id: `club-${index + 1}`,
      branch: "leadership" as const,
      date: club.period,
      title: club.role,
      organization: club.name,
      summary: club.summary,
      logoSrc: club.logoSrc,
      logoAlt: club.logoAlt,
      logoTone: club.logoTone,
      logoShape: club.logoShape,
    })),
  ];
}

export function EducationTimeline({ education }: { education: Education }) {
  const milestones = buildMilestones(education);

  const presentBranches = (["main", "leadership", "technical"] as MilestoneBranch[]).filter(
    (branch) => milestones.some((milestone) => milestone.branch === branch),
  );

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

      <div className="history-graph-pane">
        <ol className="history-list" aria-label="Education and leadership timeline">
          {milestones.map((milestone) => {
            const highlightsLabel =
              milestone.branch === "main"
                ? "Relevant modules"
                : "Highlights & contributions";

            return (
              <li
                key={milestone.id}
                className="history-item"
                data-branch={milestone.branch}
              >
                <span className="history-rail" aria-hidden="true">
                  <span className="history-node" />
                </span>

                <article className="history-row">
                  <div className="history-row-main">
                    <span className="history-row-top">
                      <span>{milestone.date}</span>
                      <span
                        className="history-branch-pill"
                        data-branch={milestone.branch}
                      >
                        {branchMeta[milestone.branch].label}
                      </span>
                      {milestone.status ? <span>{milestone.status}</span> : null}
                    </span>
                    <div className="history-identity">
                      {milestone.logoSrc ? (
                        <span
                          className="history-logo"
                          data-tone={milestone.logoTone ?? "dark"}
                          data-shape={milestone.logoShape ?? "square"}
                        >
                          <Image
                            src={milestone.logoSrc}
                            alt=""
                            fill
                            sizes="48px"
                            className="history-logo-img"
                          />
                        </span>
                      ) : null}
                      <div className="history-identity-copy">
                        <h3 className="history-row-title">{milestone.title}</h3>
                        {milestone.organization ? (
                          <p className="history-row-org">{milestone.organization}</p>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="history-row-detail">
                    <p className="history-row-summary">{milestone.summary}</p>
                    {milestone.highlights && milestone.highlights.length > 0 ? (
                      <div>
                        <h4 className="history-list-head">{highlightsLabel}</h4>
                        <ul className="history-highlights">
                          {milestone.highlights.map((item, itemIndex) => (
                            <li key={`${milestone.id}-h-${itemIndex}`}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
