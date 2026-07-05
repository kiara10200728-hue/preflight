export type SkillLevel = "beginner" | "intermediate" | "advanced";
export type QuestionDifficulty = "easy" | "medium" | "hard";
export type QuestionSource = "ai" | "seed";

export interface Profile {
  id: string;
  display_name: string;
  created_at: string;
}

export interface Domain {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface UserDomainProfile {
  user_id: string;
  domain_id: string;
  self_rated_level: SkillLevel;
  self_assessment_statement: string | null;
  assessed_level: SkillLevel | null;
  created_at: string;
}

export interface Question {
  id: string;
  domain_id: string;
  difficulty: QuestionDifficulty;
  question_text: string;
  topic_tags: string[];
  generated_by: QuestionSource;
  created_at: string;
}

export interface FeedbackDetail {
  strengths?: string[];
  gaps?: string[];
  improved_answer?: string;
  [key: string]: unknown;
}

export interface Attempt {
  id: string;
  user_id: string;
  question_id: string;
  user_answer: string;
  score: number;
  feedback_summary: string;
  feedback_detail: FeedbackDetail;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: {
          id: string;
          display_name?: string;
          created_at?: string;
        };
        Update: {
          display_name?: string;
        };
      };
      domains: {
        Row: Domain;
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description: string;
        };
        Update: {
          slug?: string;
          name?: string;
          description?: string;
        };
      };
      user_domain_profiles: {
        Row: UserDomainProfile;
        Insert: {
          user_id: string;
          domain_id: string;
          self_rated_level: SkillLevel;
          self_assessment_statement?: string | null;
          assessed_level?: SkillLevel | null;
          created_at?: string;
        };
        Update: {
          self_rated_level?: SkillLevel;
          self_assessment_statement?: string | null;
          assessed_level?: SkillLevel | null;
        };
      };
      questions: {
        Row: Question;
        Insert: {
          id?: string;
          domain_id: string;
          difficulty: QuestionDifficulty;
          question_text: string;
          topic_tags?: string[];
          generated_by?: QuestionSource;
          created_at?: string;
        };
        Update: {
          domain_id?: string;
          difficulty?: QuestionDifficulty;
          question_text?: string;
          topic_tags?: string[];
          generated_by?: QuestionSource;
        };
      };
      attempts: {
        Row: Attempt;
        Insert: {
          id?: string;
          user_id: string;
          question_id: string;
          user_answer: string;
          score: number;
          feedback_summary: string;
          feedback_detail?: FeedbackDetail;
          created_at?: string;
        };
        Update: {
          user_answer?: string;
          score?: number;
          feedback_summary?: string;
          feedback_detail?: FeedbackDetail;
        };
      };
    };
  };
}
