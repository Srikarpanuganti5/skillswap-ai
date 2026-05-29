import Link from "next/link";
import { AISummaryBox } from "@/components/AISummaryBox";
import { DashboardStatCard } from "@/components/DashboardStatCard";
import { MatchesList } from "@/components/MatchesList";
import { Navbar } from "@/components/Navbar";
import { SkillTag } from "@/components/SkillTag";
import { requireProfile } from "@/lib/auth";
import { createClient } from "@/lib/supabaseServer";
import type { ConnectionRequest, Skill } from "@/lib/types";

export default async function DashboardPage() {
  const { user, profile } = await requireProfile();
  const supabase = await createClient();
  const { data: skills = [] } = await supabase.from("skills").select("*").eq("user_id", user.id);
  const teachSkills = (skills as Skill[]).filter((skill) => skill.skill_type === "teach");
  const learnSkills = (skills as Skill[]).filter((skill) => skill.skill_type === "learn");
  const { data: requests = [] } = await supabase
    .from("connection_requests")
    .select("*")
    .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`);
  const pendingCount = (requests as ConnectionRequest[]).filter((request) => request.status === "pending").length;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold">Welcome, {profile.full_name}</h1>
          </div>
          <div className="flex gap-2">
            <Link href="/matches" className="btn-primary">
              View all matches
            </Link>
            <Link href="/profile" className="btn-secondary">
              Edit profile
            </Link>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <DashboardStatCard label="Skills you can teach" value={teachSkills.length} />
          <DashboardStatCard label="Skills you want to learn" value={learnSkills.length} />
          <DashboardStatCard label="Pending requests" value={pendingCount} />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            <AISummaryBox summary={profile.ai_summary} />
            <section className="card p-5">
              <h2 className="font-semibold">Your skills</h2>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="mb-2 text-sm font-medium text-neutral-600">Can teach</p>
                  <div className="flex flex-wrap gap-2">{teachSkills.map((skill) => <SkillTag key={skill.id || skill.skill_name} skill={skill} />)}</div>
                </div>
                <div>
                  <p className="mb-2 text-sm font-medium text-neutral-600">Wants to learn</p>
                  <div className="flex flex-wrap gap-2">{learnSkills.map((skill) => <SkillTag key={skill.id || skill.skill_name} skill={skill} />)}</div>
                </div>
              </div>
            </section>
          </div>
          <section>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-xl font-semibold">Top recommended matches</h2>
              <Link href="/connections" className="text-sm font-medium text-teal-700 hover:text-teal-800">
                Requests
              </Link>
            </div>
            <MatchesList limit={3} />
          </section>
        </div>
      </main>
    </>
  );
}
