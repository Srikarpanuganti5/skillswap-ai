"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";
import type { Skill, SkillLevel, SkillType } from "@/lib/types";
import { SkillTag } from "./SkillTag";

const levels: SkillLevel[] = ["Beginner", "Intermediate", "Advanced"];

export function SkillInput({
  title,
  type,
  skills,
  setSkills
}: {
  title: string;
  type: SkillType;
  skills: Skill[];
  setSkills: (skills: Skill[]) => void;
}) {
  const [name, setName] = useState("");
  const [level, setLevel] = useState<SkillLevel>("Beginner");

  function addSkill() {
    const skillName = name.trim();
    if (!skillName) return;
    setSkills([...skills, { skill_name: skillName, skill_type: type, level }]);
    setName("");
    setLevel("Beginner");
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      addSkill();
    }
  }

  return (
    <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_150px_auto]">
        <input value={name} onChange={(event) => setName(event.target.value)} onKeyDown={handleKeyDown} placeholder="React, Python, Figma..." />
        <select value={level} onChange={(event) => setLevel(event.target.value as SkillLevel)}>
          {levels.map((level) => (
            <option key={level}>{level}</option>
          ))}
        </select>
        <button type="button" className="btn-secondary gap-2" onClick={addSkill}>
          <Plus size={16} aria-hidden />
          Add
        </button>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span key={`${skill.skill_name}-${index}`} className="inline-flex items-center gap-1">
            <SkillTag skill={skill} />
            <button
              type="button"
              className="rounded-full p-1 text-neutral-400 hover:bg-white hover:text-red-600"
              aria-label={`Remove ${skill.skill_name}`}
              onClick={() => setSkills(skills.filter((_, skillIndex) => skillIndex !== index))}
            >
              <X size={14} aria-hidden />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
