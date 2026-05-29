import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabaseServer";
import { buildMatches, demoProfiles, groupSkills } from "@/lib/matching";
import { generateMatchCopy } from "@/lib/openai";
import type { MatchResult, Profile, ProfileWithSkills, Skill } from "@/lib/types";

export async function POST() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const { data: profile, error: profileError } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  if (profileError || !profile) return NextResponse.json({ error: "Complete onboarding before generating matches." }, { status: 400 });

  const { data: ownSkills = [] } = await supabase.from("skills").select("*").eq("user_id", user.id);
  const current = groupSkills(ownSkills as Skill[], profile as Profile);

  const { data: profiles = [] } = await supabase.from("profiles").select("*").neq("id", user.id);
  const { data: skills = [] } = await supabase.from("skills").select("*");
  const realCandidates = (profiles as Profile[]).map((candidate) =>
    groupSkills((skills as Skill[]).filter((skill) => skill.user_id === candidate.id), candidate)
  );

  const candidates: ProfileWithSkills[] = realCandidates.length >= 3 ? realCandidates : [...realCandidates, ...demoProfiles];
  const baseMatches = buildMatches(current, candidates).slice(0, 8);

  const { data: requests = [] } = await supabase.from("connection_requests").select("receiver_id").eq("sender_id", user.id);
  const requestedIds = new Set((requests as { receiver_id: string }[]).map((request) => request.receiver_id));

  const enriched: MatchResult[] = [];
  for (const match of baseMatches.slice(0, 5)) {
    const copy = await generateMatchCopy(current, {
      ...match.profile,
      teachSkills: match.teachSkills,
      learnSkills: match.learnSkills
    });
    enriched.push({ ...match, ...copy, alreadyRequested: requestedIds.has(match.profile.id) });

    if (!match.profile.id.startsWith("demo-")) {
      await supabase.from("matches").upsert(
        {
          user_id: user.id,
          matched_user_id: match.profile.id,
          score: match.score,
          reason: copy.reason,
          suggested_session: copy.suggested_session,
          suggested_message: copy.suggested_message
        },
        { onConflict: "user_id,matched_user_id" }
      );
    }
  }

  return NextResponse.json({ matches: enriched });
}
