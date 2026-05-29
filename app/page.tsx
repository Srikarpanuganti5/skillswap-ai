import Link from "next/link";
import { ArrowRight, CheckCircle2, Sparkles, Users, type LucideIcon } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="bg-[radial-gradient(circle_at_top_left,#ccfbf1,transparent_35%),linear-gradient(135deg,#ffffff,#eef2f7)]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:py-20">
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-teal-700">AI-powered peer learning</p>
              <h1 className="text-5xl font-semibold tracking-tight text-neutral-950 sm:text-6xl">SkillSwap AI</h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-700">
                Find students who can teach what you want to learn — and learn what you can teach.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/auth" className="btn-primary gap-2">
                  Get Started <ArrowRight size={16} aria-hidden />
                </Link>
                <Link href="/matches" className="btn-secondary">
                  View example matches
                </Link>
              </div>
            </div>
            <div className="card p-5">
              <div className="rounded-lg bg-neutral-950 p-5 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold">Maya Patel</h2>
                    <p className="text-sm text-neutral-300">Data Science · University of Florida</p>
                  </div>
                  <div className="rounded-lg bg-teal-500 px-3 py-2 text-center">
                    <p className="text-2xl font-semibold">88</p>
                    <p className="text-xs">score</p>
                  </div>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg bg-white/10 p-3">
                    <p className="text-xs text-neutral-300">Can teach</p>
                    <p className="mt-1 text-sm">Python, Pandas, ML</p>
                  </div>
                  <div className="rounded-lg bg-white/10 p-3">
                    <p className="text-xs text-neutral-300">Wants to learn</p>
                    <p className="mt-1 text-sm">React, Web Dev</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-6 text-neutral-200">
                  You can trade React help for practical Python guidance and start with a 30-minute project planning session.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-14">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              ["Create your profile", "Add your university, major, availability, and the skills you can teach or want to learn."],
              ["Generate AI context", "SkillSwap AI writes a concise summary and creates friendly match explanations."],
              ["Send a request", "Review suggested sessions and first messages before sending a connection request."]
            ].map(([title, body], index) => (
              <div className="card p-5" key={title}>
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 font-semibold text-teal-800">{index + 1}</span>
                <h2 className="mt-4 font-semibold">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white py-14">
          <div className="mx-auto max-w-6xl px-4">
            <div className="mb-8 max-w-2xl">
              <h2 className="text-3xl font-semibold">Built for campus skill swaps</h2>
              <p className="mt-3 text-neutral-600">A polished MVP with the core workflow students need before chat, calendars, or payments.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {([
                [Sparkles, "AI summaries and match copy"],
                [Users, "Connection request workflow"],
                [CheckCircle2, "Protected onboarding and dashboard"]
              ] as [LucideIcon, string][]).map(([Icon, text]) => (
                <div className="rounded-lg border border-neutral-200 p-5" key={String(text)}>
                  <Icon className="text-teal-700" size={22} aria-hidden />
                  <p className="mt-3 font-medium">{String(text)}</p>
                </div>
              ))}
            </div>
            <Link href="/auth" className="btn-primary mt-8">
              Get Started
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
