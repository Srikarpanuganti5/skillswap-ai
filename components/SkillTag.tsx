import type { Skill } from "@/lib/types";

export function SkillTag({ skill }: { skill: Pick<Skill, "skill_name" | "level"> }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 px-3 py-1 text-xs font-medium text-neutral-700">
      {skill.skill_name}
      <span className="text-neutral-400">{skill.level}</span>
    </span>
  );
}
