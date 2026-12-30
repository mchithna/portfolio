"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Skill, SkillCategory, SkillTier } from "../../content/schema";
import { SkillIcon } from "./skill-icons";

const categoryNames: Record<SkillCategory, string> = {
  cloud: "Cloud & DevOps",
  languages: "Languages",
  frameworks: "Frameworks",
  tools: "Tools & Systems",
};

const tierNames: Record<SkillTier, string> = {
  core: "Core",
  proficient: "Proficient",
  familiar: "Familiar",
};

const tierBaseScale: Record<SkillTier, number> = {
  core: 1.08,
  proficient: 0.96,
  familiar: 0.84,
};

export function PcTower({
  skills,
  activeId,
  onSelect,
  onHover,
}: {
  skills: Skill[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onHover?: (id: string | null) => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageScale, setStageScale] = useState<number>(0.48);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;

    const update = () => {
      const width = node.getBoundingClientRect().width;
      if (width > 0) {
        setStageScale(width / 1000);
      }
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const stickeredSkills = skills.filter((skill) => Boolean(skill.sticker));
  const activeSkill =
    skills.find((skill) => skill.id === activeId) ?? null;

  return (
    <figure className="tower-figure">
      <div className="tower-stage" ref={stageRef}>
        <Image
          className="tower-photo tower-photo-light"
          src="/retro/tower_light.jpeg"
          alt=""
          width={2048}
          height={2048}
          sizes="(max-width: 839px) 92vw, 34rem"
        />
        <Image
          className="tower-photo tower-photo-dark"
          src="/retro/tower_dark.png"
          alt=""
          width={2048}
          height={2048}
          sizes="(max-width: 839px) 92vw, 34rem"
        />

        {/* Logical 1000x1000 overlay scaled to exact rendered tower width */}
        <div
          className="tower-overlay-scaler"
          style={{ transform: `scale(${stageScale})` }}
        >
          <div className="tower-panel-plane">
            {stickeredSkills.map((skill) => {
              const sticker = skill.sticker!;
              const isActive = activeId === skill.id;
              const isDimmed = Boolean(activeId && !isActive);
              const computedScale =
                (sticker.scale ?? 1) * tierBaseScale[skill.tier];

              return (
                <button
                  key={skill.id}
                  type="button"
                  className="tower-sticker"
                  data-tier={skill.tier}
                  data-active={isActive ? "true" : "false"}
                  data-dimmed={isDimmed ? "true" : "false"}
                  aria-pressed={isActive}
                  aria-label={`${skill.name} — ${categoryNames[skill.category]} (${tierNames[skill.tier]})`}
                  style={{
                    left: `${sticker.x}%`,
                    top: `${sticker.y}%`,
                    zIndex: isActive ? 30 : (sticker.zIndex ?? 2),
                    transform: `translate(-50%, -50%) rotate(${sticker.rotate}deg) scale(${computedScale})`,
                  }}
                  onClick={() => onSelect(skill.id)}
                  onMouseEnter={() => onHover?.(skill.id)}
                  onMouseLeave={() => onHover?.(null)}
                  onFocus={() => onHover?.(skill.id)}
                  onBlur={() => onHover?.(null)}
                >
                  <span className="tower-sticker-die">
                    <SkillIcon icon={skill.icon} variant="sticker" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="tower-readout" role="status" aria-live="polite">
        <span className="tower-readout-tag">MC-98 CHASSIS</span>
        {activeSkill ? (
          <span className="tower-readout-value">
            <strong>{activeSkill.name}</strong> ·{" "}
            {categoryNames[activeSkill.category]} · {tierNames[activeSkill.tier]}
          </span>
        ) : (
          <span className="tower-readout-muted">
            Select or hover a sticker to inspect · {stickeredSkills.length} stickers mounted
          </span>
        )}
      </div>

      <figcaption className="sr-only">
        Interactive retro MC-98 computer tower decorated with technology
        stickers representing core and proficient skills:{" "}
        {stickeredSkills.map((s) => s.name).join(", ")}.
      </figcaption>
    </figure>
  );
}
