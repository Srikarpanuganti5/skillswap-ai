"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import type { MatchResult } from "@/lib/types";
import { SkillTag } from "./SkillTag";
import { LoadingSpinner } from "./LoadingSpinner";

export function MatchCard({ match }: { match: MatchResult }) {
  const [requested, setRequested] = useState(Boolean(match.alreadyRequested));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function connect() {
    setLoading(true);
    setError("");
    const response = await fetch("/api/connection-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        receiver_id: match.profile.id,
        message: match.suggested_message
      })
    });
    const body = await response.json();
    setLoading(false);
    if (!response.ok) {
      setError(body.error || "Could not send request.");
      return;
    }
    setRequested(true);
  }

  return (
    <article className="card overflow-hidden">
      <div className="flex flex-col gap-4 border-b border-neutral-200 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold">{match.profile.full_name}</h3>
          <p className="text-sm text-neutral-600">
            {match.profile.major} · {match.profile.university}
          </p>
        </div>
        <div className="rounded-lg bg-teal-50 px-4 py-3 text-center">
          <p className="text-2xl font-semibold text-teal-800">{match.score}</p>
          <p className="text-xs font-medium uppercase tracking-wide text-teal-700">Match score</p>
        </div>
      </div>
      <div className="grid gap-5 p-5 lg:grid-cols-[1fr_1.1fr]">
        <div className="space-y-4">
          <div>
            <p className="mb-2 text-sm font-semibold">Can teach</p>
            <div className="flex flex-wrap gap-2">{match.teachSkills.map((skill) => <SkillTag key={`${match.profile.id}-${skill.skill_name}-teach`} skill={skill} />)}</div>
          </div>
          <div>
            <p className="mb-2 text-sm font-semibold">Wants to learn</p>
            <div className="flex flex-wrap gap-2">{match.learnSkills.map((skill) => <SkillTag key={`${match.profile.id}-${skill.skill_name}-learn`} skill={skill} />)}</div>
          </div>
        </div>
        <div className="space-y-4 text-sm leading-6 text-neutral-700">
          <div>
            <p className="font-semibold text-neutral-900">Why this match works</p>
            <p>{match.reason}</p>
          </div>
          <div>
            <p className="font-semibold text-neutral-900">Suggested session</p>
            <p>{match.suggested_session}</p>
          </div>
          <div className="rounded-lg bg-neutral-50 p-4">
            <p className="font-semibold text-neutral-900">First message</p>
            <p className="mt-1">{match.suggested_message}</p>
          </div>
          {error ? <p className="rounded-lg bg-red-50 px-3 py-2 text-red-700">{error}</p> : null}
          <button className="btn-primary gap-2" onClick={connect} disabled={requested || loading || match.profile.id.startsWith("demo-")}>
            {loading ? <LoadingSpinner label="Sending" /> : requested ? "Request sent" : match.profile.id.startsWith("demo-") ? "Demo match" : <><Send size={16} aria-hidden /> Connect</>}
          </button>
        </div>
      </div>
    </article>
  );
}
