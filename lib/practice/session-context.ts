import type { SkillLevel } from "@/lib/database.types";

interface AttemptSummary {
  score: number;
  feedback_summary: string;
  topic_tags: string[];
}

interface BuildCalibrationInput {
  selfAssessmentStatement: string | null;
  selfRatedLevel: SkillLevel;
  recentAttempts: AttemptSummary[];
}

export function buildCalibrationContext({
  selfAssessmentStatement,
  selfRatedLevel,
  recentAttempts,
}: BuildCalibrationInput): { text: string; skillLevel: SkillLevel } {
  if (recentAttempts.length >= 3) {
    const avgScore = Math.round(
      recentAttempts.reduce((sum, a) => sum + a.score, 0) /
        recentAttempts.length
    );
    const topics = Array.from(
      new Set(recentAttempts.flatMap((a) => a.topic_tags))
    ).slice(0, 6);
    const gaps = recentAttempts
      .map((a) => a.feedback_summary)
      .filter(Boolean)
      .slice(0, 3);

    const text = [
      `Recent performance in this domain: average score ${avgScore}/100 over ${recentAttempts.length} attempts.`,
      topics.length ? `Topics recently attempted: ${topics.join(", ")}.` : "",
      gaps.length
        ? `Recent feedback themes: ${gaps.join(" | ")}`
        : "",
    ]
      .filter(Boolean)
      .join(" ");

    const skillLevel = scoreToLevel(avgScore);
    return { text, skillLevel };
  }

  const fallbackStatement =
    selfAssessmentStatement ??
    `Self-rated as ${selfRatedLevel} in this domain.`;

  return {
    text: fallbackStatement,
    skillLevel: selfRatedLevel,
  };
}

function scoreToLevel(score: number): SkillLevel {
  if (score >= 75) return "advanced";
  if (score >= 50) return "intermediate";
  return "beginner";
}
