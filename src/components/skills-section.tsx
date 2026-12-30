"use client";

import { useMemo, useState } from "react";
import type { Skill, SkillCategory } from "../../content/schema";
import { PcTower } from "./pc-tower";
import { SkillIcon } from "./skill-icons";

const categoryOrder: SkillCategory[] = [
  "cloud",
  "languages",
  "frameworks",
  "tools",
];

const categoryLabels: Record<SkillCategory, string> = {
  cloud: "Cloud & DevOps",
  languages: "Languages",
  frameworks: "Frameworks",
  tools: "Tools & Systems",
};

export function SkillsSection({ skills }: { skills: Skill[] }) {
  const [filter, setFilter] = useState<"all" | SkillCategory>("all");
  const [lockedId, setLockedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeId = hoveredId ?? lockedId;

  const presentCategories = useMemo(
    () =>
      categoryOrder.filter((cat) =>
        skills.some((skill) => skill.category === cat),
      ),
    [skills],
  );

  const visibleGroups = useMemo(() => {
    const categoriesToShow =
      filter === "all" ? presentCategories : [filter];
    return categoriesToShow
      .map((category) => ({
        category,
        items: skills.filter((skill) => skill.category === category),
      }))
      .filter((group) => group.items.length > 0);
  }, [filter, presentCategories, skills]);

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
          <span>{skills.length} SKILLS · CORE = LARGE STICKER</span>
        </div>

        {presentCategories.length > 1 ? (
          <div
            className="skills-filters"
            role="group"
            aria-label="Filter skills by category"
          >
            <button
              type="button"
              className="cred-filter-btn"
              aria-pressed={filter === "all"}
              onClick={() => setFilter("all")}
            >
              All <span className="os-filter-count">({skills.length})</span>
            </button>
            {presentCategories.map((category) => {
              const count = skills.filter((s) => s.category === category).length;
              return (
                <button
                  key={category}
                  type="button"
                  className="cred-filter-btn"
                  aria-pressed={filter === category}
                  onClick={() => setFilter(category)}
                >
                  {categoryLabels[category]}{" "}
                  <span className="os-filter-count">({count})</span>
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="skills-groups">
          {visibleGroups.map(({ category, items }) => (
            <div key={category} className="skills-group">
              <h3 className="skills-group-title">{categoryLabels[category]}</h3>
              <ul className="skills-chip-list">
                {items.map((skill) => {
                  const isActive = activeId === skill.id;
                  const isLocked = lockedId === skill.id;
                  return (
                    <li key={skill.id}>
                      <button
                        type="button"
                        className="skill-chip"
                        data-tier={skill.tier}
                        data-active={isActive ? "true" : "false"}
                        aria-pressed={isLocked}
                        onClick={() => handleSelect(skill.id)}
                        onMouseEnter={() => setHoveredId(skill.id)}
                        onMouseLeave={() => setHoveredId(null)}
                        onFocus={() => setHoveredId(skill.id)}
                        onBlur={() => setHoveredId(null)}
                      >
                        <span className="skill-chip-icon" aria-hidden="true">
                          <SkillIcon icon={skill.icon} variant="badge" />
                        </span>
                        <span className="skill-chip-name">{skill.name}</span>
                        {skill.tier === "core" ? (
                          <span className="skill-core-tag">Core</span>
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="skills-footer">
          <span>SELECT A SKILL OR STICKER TO HIGHLIGHT</span>
          {lockedId ? (
            <button
              type="button"
              className="skills-clear-btn"
              onClick={() => setLockedId(null)}
            >
              Clear selection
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
