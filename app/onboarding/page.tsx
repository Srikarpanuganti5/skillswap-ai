import { redirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { OnboardingForm } from "@/components/OnboardingForm";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabaseServer";

export default async function OnboardingPage() {
  const user = await requireUser();
  const supabase = await createClient();
  const { data: profile } = await supabase.from("profiles").select("id").eq("id", user.id).maybeSingle();
  if (profile) redirect("/dashboard");

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold">Build your SkillSwap profile</h1>
          <p className="mt-2 text-neutral-600">Tell other students what you can teach, what you want to learn, and when you are available.</p>
        </div>
        <OnboardingForm />
      </main>
    </>
  );
}
