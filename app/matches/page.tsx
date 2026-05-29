import { MatchesList } from "@/components/MatchesList";
import { Navbar } from "@/components/Navbar";
import { requireProfile } from "@/lib/auth";

export default async function MatchesPage() {
  await requireProfile();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">AI matches</p>
          <h1 className="mt-2 text-3xl font-semibold">Recommended students</h1>
          <p className="mt-2 text-neutral-600">Each card includes a score, match reason, first-session plan, and suggested message.</p>
        </div>
        <MatchesList />
      </main>
    </>
  );
}
