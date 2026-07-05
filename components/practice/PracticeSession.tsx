"use client";

import { AnswerPanel } from "@/components/practice/AnswerPanel";
import { QuestionPanel } from "@/components/practice/QuestionPanel";
import type { Question } from "@/lib/database.types";
import { useCallback, useEffect, useRef, useState } from "react";

interface PracticeSessionProps {
  domainSlug: string;
  domainName: string;
}

export function PracticeSession({
  domainSlug,
  domainName,
}: PracticeSessionProps) {
  const [questionNumber, setQuestionNumber] = useState(1);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(
    null
  );
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sessionTopicsRef = useRef<string[]>([]);
  const sessionQuestionIdsRef = useRef<string[]>([]);
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchQuestion = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/questions/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domainSlug,
          sessionTopics: sessionTopicsRef.current,
          sessionQuestionIds: sessionQuestionIdsRef.current,
        }),
      });

      const data = (await response.json()) as {
        question?: Question;
        error?: string;
      };

      if (!response.ok || !data.question) {
        throw new Error(data.error ?? "Could not load question.");
      }

      const question = data.question;
      setCurrentQuestion(question);
      sessionTopicsRef.current = Array.from(
        new Set([...sessionTopicsRef.current, ...question.topic_tags])
      );
      sessionQuestionIdsRef.current = [
        ...sessionQuestionIdsRef.current,
        question.id,
      ];
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not load question."
      );
    } finally {
      setLoading(false);
    }
  }, [domainSlug]);

  useEffect(() => {
    void fetchQuestion();
  }, [fetchQuestion]);

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  async function loadNextQuestion() {
    setSubmitted(false);
    setAnswer("");
    setQuestionNumber((n) => n + 1);
    await fetchQuestion();
  }

  async function handleSubmit() {
    if (!currentQuestion || !answer.trim() || submitting) return;

    setSubmitting(true);

    console.log("Practice answer submitted:", {
      questionId: currentQuestion.id,
      questionNumber,
      domainSlug,
      answer: answer.trim(),
      difficulty: currentQuestion.difficulty,
      topicTags: currentQuestion.topic_tags,
    });

    setSubmitted(true);
    setSubmitting(false);

    advanceTimerRef.current = setTimeout(() => {
      void loadNextQuestion();
    }, 900);
  }

  return (
    <div className="mx-auto max-w-prose px-[var(--page-padding-x)] py-10 lg:py-14">
      <QuestionPanel
        domainSlug={domainSlug}
        domainName={domainName}
        questionNumber={questionNumber}
        question={currentQuestion}
        loading={loading}
        error={error}
      />
      <AnswerPanel
        value={answer}
        onChange={setAnswer}
        onSubmit={handleSubmit}
        disabled={loading || submitting}
        submitting={submitting}
        submitted={submitted}
        hasQuestion={!!currentQuestion}
      />
    </div>
  );
}
