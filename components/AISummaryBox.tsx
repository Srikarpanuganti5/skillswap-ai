import { Sparkles } from "lucide-react";

export function AISummaryBox({ summary }: { summary?: string | null }) {
  return (
    <section className="card p-5">
      <div className="mb-3 flex items-center gap-2">
        <Sparkles className="text-teal-700" size={18} aria-hidden />
        <h2 className="font-semibold">AI profile summary</h2>
      </div>
      <p className="text-sm leading-6 text-neutral-700">
        {summary || "Complete your profile to generate a concise AI summary for better matches."}
      </p>
    </section>
  );
}
