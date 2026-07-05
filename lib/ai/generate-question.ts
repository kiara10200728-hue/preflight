import type { QuestionDifficulty, SkillLevel } from "@/lib/database.types";

export interface GenerateQuestionInput {
  domainSlug: string;
  domainName: string;
  domainDescription: string;
  calibrationText: string;
  skillLevel: SkillLevel;
  sessionTopics: string[];
}

export interface GeneratedQuestionPayload {
  question_text: string;
  difficulty: QuestionDifficulty;
  topic_tags: string[];
}

const DIFFICULTY_BY_LEVEL: Record<
  SkillLevel,
  { primary: QuestionDifficulty; range: string }
> = {
  beginner: {
    primary: "easy",
    range: "easy to medium — foundational with one clear follow-up angle",
  },
  intermediate: {
    primary: "medium",
    range: "medium — requires structured explanation under mild pressure",
  },
  advanced: {
    primary: "hard",
    range: "medium to hard — open-ended, expects tradeoffs and edge cases unprompted",
  },
};

const DOMAIN_GUIDANCE: Record<string, string> = {
  dsa:
    "Focus on algorithms, data structures, complexity, and problem-solving process. Prefer concrete scenarios (inputs, constraints, expected behavior). Code-adjacent reasoning is fine but do not ask them to write full code in the answer.",
  "system-design":
    "Focus on architecture, scaling, reliability, and tradeoffs. Frame as a design discussion with realistic constraints (QPS, latency, storage). Ask for components, data flow, and failure modes.",
  frontend:
    "Focus on browsers, rendering, JavaScript/TypeScript, React or framework internals, performance, and accessibility. Prefer questions grounded in how things actually work, not trivia.",
  backend:
    "Focus on APIs, databases, caching, concurrency, idempotency, and service reliability. Prefer production-shaped scenarios over textbook definitions.",
  behavioral:
    "Use STAR-format behavioral prompts about collaboration, conflict, failure, ownership, and influence. Only use behavioral framing here — no coding or system design.",
  javascript:
    "Focus on JavaScript language mechanics: closures, prototypes, event loop, async, modules, and TypeScript interop where relevant. Prefer precise, spec-adjacent questions.",
  python:
    "Focus on Python's data model, concurrency, standard library patterns, and CPython-specific behavior where it matters in interviews.",
};

function buildSystemPrompt(domainSlug: string): string {
  const domainGuide =
    DOMAIN_GUIDANCE[domainSlug] ??
    "Ask a rigorous technical interview question appropriate to the domain.";

  const behavioralNote =
    domainSlug === "behavioral"
      ? "This is a behavioral domain. Questions must elicit a specific past experience with situation, action, and result."
      : "Do not ask generic behavioral questions like 'tell me about a challenge' unless the domain is behavioral.";

  return `You are a senior engineer conducting a real technical interview for Preflight, a mock interview practice product.

Your job is to generate one interview question that sounds like it came from a thoughtful interviewer — specific, technically grounded, and appropriate to the candidate's level.

Domain guidance:
${domainGuide}

${behavioralNote}

Rules:
- Write one main question. You may include one short embedded sub-question if it clarifies scope.
- The question should be speakable aloud in 15–30 seconds. No bullet lists in the question text.
- Match difficulty to the candidate's calibration and skill level.
- Do NOT repeat or closely paraphrase topics listed in "Topics already covered this session".
- Avoid clichés, trick questions, and LeetCode-style "implement function X" unless domain is dsa and level is intermediate+.
- Return ONLY valid JSON with exactly these keys: question_text (string), difficulty ("easy"|"medium"|"hard"), topic_tags (array of 1–4 lowercase kebab-case strings).
- No markdown, no code fences, no preamble.`;
}

function buildUserPrompt(input: GenerateQuestionInput): string {
  const { range, primary } = DIFFICULTY_BY_LEVEL[input.skillLevel];
  const topicsLine =
    input.sessionTopics.length > 0
      ? input.sessionTopics.join(", ")
      : "none yet";

  return `Domain: ${input.domainName} (${input.domainSlug})
Domain scope: ${input.domainDescription}

Candidate calibration (their own words):
"${input.calibrationText}"

Skill level: ${input.skillLevel}
Target difficulty: ${primary} (${range})

Topics already covered this session (avoid these):
${topicsLine}

Generate the next interview question as JSON.`;
}

export function buildQuestionPrompts(input: GenerateQuestionInput) {
  return {
    system: buildSystemPrompt(input.domainSlug),
    user: buildUserPrompt(input),
  };
}

export function parseGeneratedQuestion(
  raw: string
): GeneratedQuestionPayload {
  const trimmed = raw.trim();
  const jsonMatch = trimmed.match(/\{[\s\S]*\}/);
  const jsonStr = jsonMatch ? jsonMatch[0] : trimmed;

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonStr);
  } catch {
    throw new Error("Model response was not valid JSON.");
  }

  if (!parsed || typeof parsed !== "object") {
    throw new Error("Model response was not a JSON object.");
  }

  const obj = parsed as Record<string, unknown>;
  const question_text = obj.question_text;
  const difficulty = obj.difficulty;
  const topic_tags = obj.topic_tags;

  if (typeof question_text !== "string" || question_text.trim().length < 20) {
    throw new Error("question_text must be a non-trivial string.");
  }

  if (
    difficulty !== "easy" &&
    difficulty !== "medium" &&
    difficulty !== "hard"
  ) {
    throw new Error("difficulty must be easy, medium, or hard.");
  }

  if (!Array.isArray(topic_tags) || topic_tags.length === 0) {
    throw new Error("topic_tags must be a non-empty array.");
  }

  const tags = topic_tags.map((tag) => {
    if (typeof tag !== "string" || !tag.trim()) {
      throw new Error("Each topic tag must be a non-empty string.");
    }
    return tag.trim().toLowerCase().replace(/\s+/g, "-");
  });

  return {
    question_text: question_text.trim(),
    difficulty,
    topic_tags: tags,
  };
}
