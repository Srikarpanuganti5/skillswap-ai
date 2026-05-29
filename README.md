# SkillSwap AI

SkillSwap AI is an AI-powered peer learning MVP for students. Students create profiles with skills they can teach, skills they want to learn, university details, availability, and bio. The app generates AI profile summaries, recommends compatible students, explains each match, suggests a first session, and creates a first message for connection requests.

Tagline: Find students who can teach what you want to learn — and learn what you can teach.

## Features

- Supabase email/password authentication
- Protected onboarding, dashboard, matches, profile, and connections pages
- Student profiles with university, major, year level, location, bio, and availability
- Multi-skill tag input with teach/learn type and Beginner/Intermediate/Advanced levels
- OpenAI-generated profile summaries
- Matching engine scored out of 100 using skill overlap, university, availability, and major similarity
- AI-generated match reason, suggested session plan, and first message
- Connection request creation, pending/sent/received views, and accept/reject actions
- Demo fallback matches, so the product works even with one real user
- Responsive SaaS-style UI built with Tailwind CSS

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Auth and PostgreSQL
- OpenAI API
- Vercel-ready deployment

## Screenshots

Add screenshots here after deploying or running locally:

- Landing page
- Onboarding
- Dashboard
- Matches
- Connections

## Environment Variables

Create `.env.local` from `.env.example`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
OPENAI_API_KEY=
```

The OpenAI key is only used in server routes. If it is missing or a request fails, the app falls back to simple non-AI text.

## Supabase Setup

1. Create a Supabase project.
2. Enable email/password authentication in Authentication settings.
3. Open the SQL editor and run `supabase/schema.sql`.
4. Copy your project URL and anon key into `.env.local`.
5. Optional: create demo auth users and adapt `supabase/seed.sql`. The app already includes fallback demo students in code, so this is not required for the MVP to work.

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Useful checks:

```bash
npm run typecheck
npm run build
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the project in Vercel.
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `OPENAI_API_KEY` in Vercel project settings.
4. Deploy.
5. Run the Supabase schema in your Supabase SQL editor before testing authenticated flows.

## Matching Formula

`calculateMatchScore(currentUser, candidateUser)` returns a score out of 100:

- 40 points: candidate can teach skills the current user wants to learn
- 30 points: current user can teach skills the candidate wants to learn
- 15 points: same university
- 10 points: overlapping availability keywords
- 5 points: similar major or related field

Skill matching is case-insensitive and supports partial matches, so `React.js` can match `React`, and `AWS Cloud` can match `AWS`.

## Future Improvements

- Real-time chat after a connection is accepted
- Calendar integration for scheduling skill-swap sessions
- Better skill taxonomy and semantic matching
- Notifications for new requests
- Admin moderation tools
- Profile photos and university verification

## Resume Bullet Points

1. Built SkillSwap AI, an AI-powered peer learning platform using Next.js, TypeScript, Supabase, PostgreSQL, and OpenAI API to match students based on teachable skills, learning goals, availability, and profile similarity.
2. Implemented an AI-assisted matching engine that generates profile summaries, explains match compatibility, recommends first-session plans, and creates personalized connection messages.
3. Designed and deployed a full-stack SaaS-style application with authentication, onboarding, protected dashboards, database-backed user profiles, connection requests, and responsive UI.
