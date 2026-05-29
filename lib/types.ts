export type SkillLevel = "Beginner" | "Intermediate" | "Advanced";
export type SkillType = "teach" | "learn";
export type ConnectionStatus = "pending" | "accepted" | "rejected";

export type Skill = {
  id?: string;
  user_id?: string;
  skill_name: string;
  skill_type: SkillType;
  level: SkillLevel;
  created_at?: string;
};

export type Profile = {
  id: string;
  full_name: string;
  university: string;
  major: string;
  year_level: string;
  bio: string;
  location: string;
  availability: string;
  ai_summary: string | null;
  created_at?: string;
  updated_at?: string;
};

export type ProfileWithSkills = Profile & {
  teachSkills: Skill[];
  learnSkills: Skill[];
};

export type Match = {
  id?: string;
  user_id: string;
  matched_user_id: string;
  score: number;
  reason: string;
  suggested_session: string;
  suggested_message: string;
  created_at?: string;
  matched_profile?: Profile;
  matched_skills?: Skill[];
};

export type ConnectionRequest = {
  id: string;
  sender_id: string;
  receiver_id: string;
  status: ConnectionStatus;
  message: string | null;
  created_at: string;
  sender?: Profile;
  receiver?: Profile;
};

export type MatchResult = {
  profile: Profile;
  teachSkills: Skill[];
  learnSkills: Skill[];
  score: number;
  reason: string;
  suggested_session: string;
  suggested_message: string;
  alreadyRequested?: boolean;
};

export type OnboardingPayload = Omit<Profile, "id" | "ai_summary"> & {
  teachSkills: Skill[];
  learnSkills: Skill[];
};
