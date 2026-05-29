import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function normalizeSkill(skill: string) {
  return skill.trim().toLowerCase().replace(/\.js\b/g, "").replace(/[^a-z0-9+#\s]/g, "");
}

export function skillNames(skills: { skill_name: string }[]) {
  return skills.map((skill) => skill.skill_name).filter(Boolean).join(", ");
}

export function splitKeywords(value: string) {
  return new Set(
    value
      .toLowerCase()
      .split(/[\s,;/|]+/)
      .map((word) => word.trim())
      .filter((word) => word.length > 2)
  );
}

export function friendlyDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric"
  }).format(new Date(value));
}
