import type { MatchResult, Profile, ProfileWithSkills, Skill } from "./types";
import { fallbackMatchCopy } from "./openai";
import { normalizeSkill, splitKeywords } from "./utils";

function skillsOverlap(source: Skill[], target: Skill[]) {
  let matches = 0;
  const sourceNames = source.map((skill) => normalizeSkill(skill.skill_name));

  for (const skill of target) {
    const wanted = normalizeSkill(skill.skill_name);
    if (sourceNames.some((name) => name.includes(wanted) || wanted.includes(name))) {
      matches += 1;
    }
  }

  return target.length ? matches / target.length : 0;
}

function availabilityOverlap(a: string, b: string) {
  const aWords = splitKeywords(a);
  const bWords = splitKeywords(b);
  return [...aWords].some((word) => bWords.has(word));
}

function similarMajor(a: string, b: string) {
  const aWords = splitKeywords(a);
  const bWords = splitKeywords(b);
  const related = [
    ["computer", "software", "information", "cybersecurity", "engineering"],
    ["data", "analytics", "statistics", "machine"],
    ["design", "arts", "branding", "ui"],
    ["business", "marketing", "finance", "analytics"]
  ];

  if ([...aWords].some((word) => bWords.has(word))) return true;

  return related.some((group) => group.some((word) => aWords.has(word)) && group.some((word) => bWords.has(word)));
}

export function calculateMatchScore(currentUser: ProfileWithSkills, candidateUser: ProfileWithSkills) {
  let score = 0;
  score += Math.round(skillsOverlap(candidateUser.teachSkills, currentUser.learnSkills) * 40);
  score += Math.round(skillsOverlap(currentUser.teachSkills, candidateUser.learnSkills) * 30);

  if (
    currentUser.university &&
    candidateUser.university &&
    currentUser.university.trim().toLowerCase() === candidateUser.university.trim().toLowerCase()
  ) {
    score += 15;
  }

  if (availabilityOverlap(currentUser.availability || "", candidateUser.availability || "")) {
    score += 10;
  }

  if (similarMajor(currentUser.major || "", candidateUser.major || "")) {
    score += 5;
  }

  return Math.min(100, score);
}

export const demoProfiles: ProfileWithSkills[] = [
  {
    id: "demo-alex",
    full_name: "Alex Kumar",
    university: "University of Florida",
    major: "Computer Science",
    year_level: "Junior",
    location: "Gainesville, FL",
    bio: "Front-end developer interested in mobile apps.",
    availability: "Weekday evenings and Sunday afternoons",
    ai_summary: "Alex can teach React, JavaScript, and AWS, and is looking for a mobile development partner.",
    teachSkills: ["React", "JavaScript", "AWS"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Advanced" })),
    learnSkills: ["Flutter", "Mobile App Development"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-maya",
    full_name: "Maya Patel",
    university: "University of Florida",
    major: "Data Science",
    year_level: "Senior",
    location: "Gainesville, FL",
    bio: "Data science student who likes practical notebooks and explainable models.",
    availability: "Friday afternoons and weekends",
    ai_summary: "Maya can teach Python, Pandas, and machine learning while learning web development.",
    teachSkills: ["Python", "Pandas", "Machine Learning"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Advanced" })),
    learnSkills: ["Web Development", "React"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-daniel",
    full_name: "Daniel Lee",
    university: "University of Florida",
    major: "Information Systems",
    year_level: "Sophomore",
    location: "Gainesville, FL",
    bio: "Analytics-focused student building stronger programming habits.",
    availability: "Tuesday and Thursday evenings",
    ai_summary: "Daniel can teach SQL, Excel, and Tableau and wants to learn Python and backend development.",
    teachSkills: ["SQL", "Excel", "Tableau"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Intermediate" })),
    learnSkills: ["Python", "Backend Development"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-sophia",
    full_name: "Sophia Chen",
    university: "University of Florida",
    major: "Computer Engineering",
    year_level: "Junior",
    location: "Gainesville, FL",
    bio: "Systems-minded builder who enjoys algorithms and clean UI.",
    availability: "Weekends and Monday mornings",
    ai_summary: "Sophia can teach C++, data structures, and algorithms, and wants to learn UI design and React.",
    teachSkills: ["C++", "Data Structures", "Algorithms"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Advanced" })),
    learnSkills: ["UI Design", "React"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-chris",
    full_name: "Chris Johnson",
    university: "University of Florida",
    major: "Business Analytics",
    year_level: "Senior",
    location: "Gainesville, FL",
    bio: "Business analytics student focused on dashboards and storytelling.",
    availability: "Wednesday evenings and Saturday mornings",
    ai_summary: "Chris can teach Power BI, SQL, and presentation skills while learning Python and AI tools.",
    teachSkills: ["Power BI", "SQL", "Presentation Skills"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Intermediate" })),
    learnSkills: ["Python", "AI Tools"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-priya",
    full_name: "Priya Sharma",
    university: "University of Florida",
    major: "Computer Science",
    year_level: "Graduate",
    location: "Gainesville, FL",
    bio: "Backend developer learning modern full-stack tools.",
    availability: "Evenings after 6 and Sunday",
    ai_summary: "Priya can teach Java, Spring Boot, and backend APIs, and wants to learn Next.js and Tailwind CSS.",
    teachSkills: ["Java", "Spring Boot", "Backend APIs"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Advanced" })),
    learnSkills: ["Next.js", "Tailwind CSS"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-ethan",
    full_name: "Ethan Brown",
    university: "University of Florida",
    major: "Digital Arts",
    year_level: "Sophomore",
    location: "Gainesville, FL",
    bio: "Visual designer exploring interactive websites.",
    availability: "Friday mornings and Sunday evenings",
    ai_summary: "Ethan can teach Figma, UI design, and branding, and wants to learn JavaScript and web development.",
    teachSkills: ["Figma", "UI Design", "Branding"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Advanced" })),
    learnSkills: ["JavaScript", "Web Development"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  },
  {
    id: "demo-aisha",
    full_name: "Aisha Mohammed",
    university: "University of Florida",
    major: "Cybersecurity",
    year_level: "Junior",
    location: "Gainesville, FL",
    bio: "Security student who enjoys practical labs and automation.",
    availability: "Tuesday afternoons and weekends",
    ai_summary: "Aisha can teach Linux, networking, and cybersecurity basics, and wants to learn Python automation.",
    teachSkills: ["Linux", "Networking", "Cybersecurity Basics"].map((skill_name) => ({ skill_name, skill_type: "teach", level: "Intermediate" })),
    learnSkills: ["Python", "Automation"].map((skill_name) => ({ skill_name, skill_type: "learn", level: "Beginner" }))
  }
];

export function buildMatches(current: ProfileWithSkills, candidates: ProfileWithSkills[]): MatchResult[] {
  return candidates
    .filter((candidate) => candidate.id !== current.id)
    .map((candidate) => ({
      profile: candidate,
      teachSkills: candidate.teachSkills,
      learnSkills: candidate.learnSkills,
      score: calculateMatchScore(current, candidate),
      ...fallbackMatchCopy
    }))
    .filter((match) => match.score > 20)
    .sort((a, b) => b.score - a.score);
}

export function groupSkills(skills: Skill[], profile: Profile): ProfileWithSkills {
  return {
    ...profile,
    teachSkills: skills.filter((skill) => skill.skill_type === "teach"),
    learnSkills: skills.filter((skill) => skill.skill_type === "learn")
  };
}
