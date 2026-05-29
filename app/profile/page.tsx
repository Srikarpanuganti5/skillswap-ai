import { AISummaryBox } from "@/components/AISummaryBox";
import { Navbar } from "@/components/Navbar";
import { OnboardingForm } from "@/components/OnboardingForm";
import { ProfileCard } from "@/components/ProfileCard";
import { requireProfile } from "@/lib/auth";
import { groupSkills } from "@/lib/matching";
import { createClient } from "@/lib/supabaseServer";
import type { Skill } from "@/lib/types";

export default async function ProfilePage() {
  const { user, profile } = await requireProfile();
  const supabase = await createClient();
  const { data: skills = [] } = await supabase.from("skills").select("*").eq("user_id", user.id);
  const profileWithSkills = groupSkills(skills as Skill[], profile);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Profile</p>
          <h1 className="mt-2 text-3xl font-semibold">View and edit your profile</h1>
        </div>
        <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-6">
            <ProfileCard profile={profileWithSkills} />
            <AISummaryBox summary={profile.ai_summary} />
          </div>
          <OnboardingForm existing={profileWithSkills} />
        </div>
      </main>
    </>
  );
}
