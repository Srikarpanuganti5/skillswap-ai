"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ProfileWithSkills, Skill } from "@/lib/types";
import { createClient } from "@/lib/supabaseClient";
import { SkillInput } from "./SkillInput";
import { LoadingSpinner } from "./LoadingSpinner";

const blank = {
  full_name: "",
  university: "",
  major: "",
  year_level: "",
  location: "",
  bio: "",
  availability: ""
};

export function OnboardingForm({ existing }: { existing?: ProfileWithSkills }) {
  const [form, setForm] = useState(existing ?? blank);
  const [teachSkills, setTeachSkills] = useState<Skill[]>(existing?.teachSkills ?? []);
  const [learnSkills, setLearnSkills] = useState<Skill[]>(existing?.learnSkills ?? []);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  function update(field: keyof typeof blank, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!teachSkills.length || !learnSkills.length) {
      setError("Add at least one skill you can teach and one skill you want to learn.");
      return;
    }

    setLoading(true);
    const supabase = createClient();
    const {
      data: { user }
    } = await supabase.auth.getUser();

    if (!user) {
      router.push("/auth");
      return;
    }

    const summaryResponse = await fetch(existing ? "/api/regenerate-summary" : "/api/generate-summary", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, teachSkills, learnSkills })
    });
    const { summary } = await summaryResponse.json();

    const { error: profileError } = await supabase.from("profiles").upsert({
      id: user.id,
      ...form,
      ai_summary: summary,
      updated_at: new Date().toISOString()
    });

    if (profileError) {
      setLoading(false);
      setError(profileError.message);
      return;
    }

    await supabase.from("skills").delete().eq("user_id", user.id);
    const { error: skillsError } = await supabase.from("skills").insert(
      [...teachSkills, ...learnSkills].map((skill) => ({
        user_id: user.id,
        skill_name: skill.skill_name,
        skill_type: skill.skill_type,
        level: skill.level
      }))
    );

    setLoading(false);
    if (skillsError) {
      setError(skillsError.message);
      return;
    }

    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={submit} className="card space-y-6 p-6">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-1">
          <label>Full name</label>
          <input value={form.full_name} onChange={(event) => update("full_name", event.target.value)} required />
        </div>
        <div className="space-y-1">
          <label>University</label>
          <input value={form.university} onChange={(event) => update("university", event.target.value)} required />
        </div>
        <div className="space-y-1">
          <label>Major</label>
          <input value={form.major} onChange={(event) => update("major", event.target.value)} required />
        </div>
        <div className="space-y-1">
          <label>Year level</label>
          <select value={form.year_level} onChange={(event) => update("year_level", event.target.value)} required>
            <option value="">Select year</option>
            <option>Freshman</option>
            <option>Sophomore</option>
            <option>Junior</option>
            <option>Senior</option>
            <option>Graduate</option>
          </select>
        </div>
        <div className="space-y-1 md:col-span-2">
          <label>Location</label>
          <input value={form.location} onChange={(event) => update("location", event.target.value)} placeholder="Gainesville, FL" />
        </div>
        <div className="space-y-1 md:col-span-2">
          <label>Bio</label>
          <textarea value={form.bio} onChange={(event) => update("bio", event.target.value)} rows={4} required />
        </div>
        <div className="space-y-1 md:col-span-2">
          <label>Availability</label>
          <textarea value={form.availability} onChange={(event) => update("availability", event.target.value)} rows={3} placeholder="Weekday evenings, Friday afternoons..." required />
        </div>
      </div>
      <SkillInput title="Skills I can teach" type="teach" skills={teachSkills} setSkills={setTeachSkills} />
      <SkillInput title="Skills I want to learn" type="learn" skills={learnSkills} setSkills={setLearnSkills} />
      {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p> : null}
      <button className="btn-primary w-full sm:w-auto" disabled={loading}>
        {loading ? <LoadingSpinner label="Saving profile" /> : existing ? "Save profile and regenerate summary" : "Complete onboarding"}
      </button>
    </form>
  );
}
