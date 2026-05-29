import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-neutral-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 SkillSwap AI. Built for focused campus learning.</p>
        <div className="flex gap-4">
          <Link href="/auth" className="hover:text-teal-700">
            Sign in
          </Link>
          <Link href="/matches" className="hover:text-teal-700">
            Matches
          </Link>
        </div>
      </div>
    </footer>
  );
}
