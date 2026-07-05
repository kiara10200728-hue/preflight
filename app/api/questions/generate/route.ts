import { generateQuestionWithAi } from "@/lib/ai/client";
import { resolveAiProvider } from "@/lib/ai/provider";
import type { Question } from "@/lib/database.types";
import { buildCalibrationContext } from "@/lib/practice/session-context";
import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

interface GenerateRequestBody {
  domainSlug?: string;
  sessionTopics?: string[];
  sessionQuestionIds?: string[];
}

export async function POST(request: Request) {
  try {
    resolveAiProvider();
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "AI provider not configured.",
      },
      { status: 503 }
    );
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let body: GenerateRequestBody;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const domainSlug = body.domainSlug?.trim();
  if (!domainSlug) {
    return NextResponse.json(
      { error: "domainSlug is required." },
      { status: 400 }
    );
  }

  const sessionTopics = Array.isArray(body.sessionTopics)
    ? body.sessionTopics.filter((t): t is string => typeof t === "string")
    : [];

  const { data: domain, error: domainError } = await supabase
    .from("domains")
    .select("id, slug, name, description")
    .eq("slug", domainSlug)
    .maybeSingle();

  if (domainError || !domain) {
    return NextResponse.json({ error: "Domain not found." }, { status: 404 });
  }

  const { data: profile, error: profileError } = await supabase
    .from("user_domain_profiles")
    .select("self_rated_level, self_assessment_statement")
    .eq("user_id", user.id)
    .eq("domain_id", domain.id)
    .maybeSingle();

  if (profileError || !profile) {
    return NextResponse.json(
      { error: "Complete onboarding for this domain first." },
      { status: 403 }
    );
  }

  const { data: recentAttempts } = await supabase
    .from("attempts")
    .select(
      "score, feedback_summary, questions ( topic_tags, domain_id )"
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  type QuestionJoin = { domain_id: string; topic_tags: string[] };

  const attemptSummaries =
    recentAttempts
      ?.filter((row) => {
        const question = row.questions as unknown as QuestionJoin | null;
        return question?.domain_id === domain.id;
      })
      .slice(0, 5)
      .map((row) => {
        const question = row.questions as unknown as QuestionJoin;
        return {
          score: row.score as number,
          feedback_summary: row.feedback_summary as string,
          topic_tags: question?.topic_tags ?? [],
        };
      }) ?? [];

  const { text: calibrationText, skillLevel } = buildCalibrationContext({
    selfAssessmentStatement: profile.self_assessment_statement,
    selfRatedLevel: profile.self_rated_level,
    recentAttempts: attemptSummaries,
  });

  let generated;
  try {
    generated = await generateQuestionWithAi({
      domainSlug: domain.slug,
      domainName: domain.name,
      domainDescription: domain.description,
      calibrationText,
      skillLevel,
      sessionTopics,
    });
  } catch (error) {
    console.error("Question generation failed:", error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to generate question.",
      },
      { status: 502 }
    );
  }

  const { data: inserted, error: insertError } = await supabase
    .from("questions")
    .insert({
      domain_id: domain.id,
      difficulty: generated.difficulty,
      question_text: generated.question_text,
      topic_tags: generated.topic_tags,
      generated_by: "ai",
    })
    .select("id, domain_id, difficulty, question_text, topic_tags, generated_by, created_at")
    .single();

  if (insertError || !inserted) {
    console.error("Question insert failed:", insertError);
    return NextResponse.json(
      { error: "Failed to store generated question." },
      { status: 500 }
    );
  }

  return NextResponse.json({ question: inserted as Question });
}
