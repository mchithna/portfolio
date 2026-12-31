"use client";

import { useMemo, useState } from "react";
import type { Skill, SkillCategory, SkillTier } from "../../content/schema";
import { PcTower } from "./pc-tower";
import { SkillIcon } from "./skill-icons";

const categoryOrder: SkillCategory[] = [
  "languages",
  "frontend",
  "backend",
  "cloud",
];

const categoryLabels: Record<SkillCategory, string> = {
  languages: "Languages",
  frontend: "Frontend & Mobile",
  backend: "Backend & Databases",
  cloud: "Cloud, DevOps & AI",
};

const categoryFullNames: Record<SkillCategory, string> = {
  languages: "Languages",
  frontend: "Frontend & Mobile",
  backend: "Backend & Databases",
  cloud: "Cloud, DevOps & AI",
};

const tierLabels: Record<SkillTier, string> = {
  core: "Core",
  proficient: "Proficient",
  familiar: "Familiar",
};

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const [lockedId, setLockedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? lockedId;
  const activeSkill = useMemo(
    () => skills.find((skill) => skill.id === activeId) ?? null,
    [activeId, skills],
  );

  const groups = useMemo(
    () =>
      categoryOrder
        .map((category) => ({
          category,
          items: skills.filter((skill) => skill.category === category),
        }))
        .filter((group) => group.items.length > 0),
    [skills],
  );

  function handleSelect(id: string) {
    setLockedId((current) => (current === id ? null : id));
  }

  return (
    <div className="skills-layout">
      <div className="skills-registry">
        <div className="skills-toolbar">
          <div className="cred-toolbar-group">
            <i className="os-led os-led-teal" aria-hidden="true" />
            <span>STACK.CFG</span>
          </div>
        </div>

        <div className="skills-rows">
          {groups.map(({ category, items }) => (
            <div key={category} className="skills-row">
              <h3 className="skills-row-label">{categoryLabels[category]}</h3>
              <ul className="skills-inline-list">
                {items.map((skill) => {
                  const isActive = activeId === skill.id;
                  const isLocked = lockedId === skill.id;
                  return (
                    <li key={skill.id} className="skills-inline-item">
                      <button
                        type="button"
                        className="skill-token"
                        data-tier={skill.tier}
                        data-active={isActive ? "true" : "false"}
                        aria-pressed={isLocked}
                        onClick={() => handleSelect(skill.id)}
                        onMouseEnter={() => setHoveredId(skill.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(skill.id)}
                        onBlur={() => setHoveredId(null)}
                      >
                        <span className="skill-token-icon" aria-hidden="true">
                          <SkillIcon
                            icon={skill.icon}
                            iconUrl={skill.iconUrl}
                            variant="badge"
                          />
                        </span>
                        <span className="skill-token-name">{skill.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="skills-inspector" role="status" aria-live="polite">
          {activeSkill ? (
            <span className="skills-inspector-detail">
              <strong className="skills-inspector-name">
                {activeSkill.name}
              </strong>
              <span aria-hidden="true">·</span>
              <span>{categoryFullNames[activeSkill.category]}</span>
              <span aria-hidden="true">·</span>
              <span
                className="skills-inspector-tier"
                data-tier={activeSkill.tier}
              >
                {tierLabels[activeSkill.tier]}
              </span>
            </span>
          ) : (
            <span className="skills-inspector-idle">
              {skills.length} skills · select or hover for details
            </span>
          )}
          {lockedId ? (
            <button
              type="button"
              className="skills-clear-btn"
              onClick={() => setLockedId(null)}
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      <PcTower
        skills={skills}
        activeId={activeId}
        onSelect={handleSelect}
        onHover={setHoveredId}
      />
    </div>
  );
}
