import type { ProfileWithSkills } from "@/lib/types";
import { SkillTag } from "./SkillTag";

export function ProfileCard({ profile }: { profile: ProfileWithSkills }) {
  return (
    <section className="card p-6">
      <div>
        <h2 className="text-xl font-semibold">{profile.full_name}</h2>
        <p className="text-sm text-neutral-600">
          {profile.year_level} · {profile.major} · {profile.university}
        </p>
        <p className="mt-1 text-sm text-neutral-500">{profile.location}</p>
      </div>
      <p className="mt-4 text-sm leading-6 text-neutral-700">{profile.bio}</p>
      <p className="mt-3 text-sm text-neutral-600">
        <span className="font-medium text-neutral-800">Availability:</span> {profile.availability}
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <div>
          <h3 className="mb-2 text-sm font-semibold">Can teach</h3>
          <div className="flex flex-wrap gap-2">{profile.teachSkills.map((skill) => <SkillTag key={`${skill.skill_name}-teach`} skill={skill} />)}</div>
        </div>
        <div>
          <h3 className="mb-2 text-sm font-semibold">Wants to learn</h3>
          <div className="flex flex-wrap gap-2">{profile.learnSkills.map((skill) => <SkillTag key={`${skill.skill_name}-learn`} skill={skill} />)}</div>
        </div>
      </div>
    </section>
  );
}
