"use client";

import { useEffect, useState } from "react";
import type { MatchResult } from "@/lib/types";
import { EmptyState } from "./EmptyState";
import { LoadingSpinner } from "./LoadingSpinner";
import { MatchCard } from "./MatchCard";

export function MatchesList({ limit }: { limit?: number }) {
  const [matches, setMatches] = useState<MatchResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function load() {
      const response = await fetch("/api/generate-matches", { method: "POST" });
      const body = await response.json();
      if (!response.ok) setError(body.error || "Could not load matches.");
      else setMatches(body.matches || []);
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="card p-8">
        <LoadingSpinner label="Generating recommended matches" />
      </div>
    );
  }

  if (error) return <EmptyState title="Matches unavailable" body={error} actionHref="/profile" actionLabel="Review profile" />;
  if (!matches.length) return <EmptyState title="No matches yet" body="Add a few teachable skills and learning goals to unlock stronger recommendations." actionHref="/profile" actionLabel="Edit profile" />;

  return (
    <div className="space-y-5">
      {matches.slice(0, limit).map((match) => (
        <MatchCard key={match.profile.id} match={match} />
      ))}
    </div>
  );
}
