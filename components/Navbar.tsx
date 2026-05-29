import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { createClient } from "@/lib/supabaseServer";

export async function Navbar() {
  const user = await getCurrentUser();
  const supabase = await createClient().catch(() => null);
  const { data: profile } = user && supabase ? await supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle() : { data: null };

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-700 text-white">
            <GraduationCap size={20} aria-hidden />
          </span>
          SkillSwap AI
        </Link>
        <div className="hidden items-center gap-5 text-sm font-medium text-neutral-700 md:flex">
          {user ? (
            <>
              <Link href="/dashboard" className="hover:text-teal-700">
                Dashboard
              </Link>
              <Link href="/matches" className="hover:text-teal-700">
                Matches
              </Link>
              <Link href="/connections" className="hover:text-teal-700">
                Connections
              </Link>
              <Link href="/profile" className="hover:text-teal-700">
                {profile?.full_name || "Profile"}
              </Link>
            </>
          ) : (
            <Link href="/auth" className="btn-primary">
              Get Started
            </Link>
          )}
        </div>
        <div className="md:hidden">
          <Link href={user ? "/dashboard" : "/auth"} className="btn-secondary">
            {user ? "App" : "Start"}
          </Link>
        </div>
      </nav>
    </header>
  );
}
