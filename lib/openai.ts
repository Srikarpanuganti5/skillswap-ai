import OpenAI from "openai";
import type { OnboardingPayload, ProfileWithSkills } from "./types";
import { skillNames } from "./utils";

const fallback = {
  reason: "You are matched because your learning goals overlap with this student's teachable skills.",
  suggested_session:
    "Start with a 30-minute introduction session where each person explains their goals and shares one beginner-friendly concept.",
  suggested_message:
    "Hey, I saw that our skills match well. Would you be interested in doing a skill-swap session sometime this week?"
};

function client() {
  if (!process.env.OPENAI_API_KEY) return null;
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function generateProfileSummary(input: OnboardingPayload) {
  const openai = client();
  const fallbackSummary = `${input.full_name} is a ${input.year_level} ${input.major} student at ${input.university} who can teach ${skillNames(input.teachSkills) || "peer skills"} and wants to learn ${skillNames(input.learnSkills) || "new topics"}. A useful partner would share practical examples, clear goals, and availability that fits ${input.availability || "their schedule"}.`;

  if (!openai) return fallbackSummary;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Create concise, truthful copy for a student peer learning platform. Do not invent experience."
        },
        {
          role: "user",
          content: `Create a short professional student profile summary for a peer learning platform. Do not exaggerate. Do not invent experience. Mention what the student can teach, what they want to learn, and what kind of skill-swap partner would be useful.

Student:
Name: ${input.full_name}
University: ${input.university}
Major: ${input.major}
Year: ${input.year_level}
Bio: ${input.bio}
Availability: ${input.availability}
Can teach: ${skillNames(input.teachSkills)}
Wants to learn: ${skillNames(input.learnSkills)}`
        }
      ],
      temperature: 0.5,
      max_tokens: 150
    });

    return response.choices[0]?.message.content?.trim() || fallbackSummary;
  } catch {
    return fallbackSummary;
  }
}

export async function generateMatchCopy(current: ProfileWithSkills, candidate: ProfileWithSkills) {
  const openai = client();
  if (!openai) return fallback;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "Return valid JSON with keys reason, suggested_session, suggested_message. Be concise, friendly, and truthful."
        },
        {
          role: "user",
          content: `Explain why these two students are a good skill-swap match. Be concise and friendly. Do not invent skills. Use only the skills provided. Also suggest one useful first session plan and one short first message the current user can send.

Current user:
Name: ${current.full_name}
Major: ${current.major}
University: ${current.university}
Availability: ${current.availability}
Can teach: ${skillNames(current.teachSkills)}
Wants to learn: ${skillNames(current.learnSkills)}

Matched student:
Name: ${candidate.full_name}
Major: ${candidate.major}
University: ${candidate.university}
Availability: ${candidate.availability}
Can teach: ${skillNames(candidate.teachSkills)}
Wants to learn: ${skillNames(candidate.learnSkills)}`
        }
      ],
      temperature: 0.6,
      max_tokens: 260
    });

    const raw = response.choices[0]?.message.content;
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as typeof fallback;
    return {
      reason: parsed.reason || fallback.reason,
      suggested_session: parsed.suggested_session || fallback.suggested_session,
      suggested_message: parsed.suggested_message || fallback.suggested_message
    };
  } catch {
    return fallback;
  }
}

export const fallbackMatchCopy = fallback;
