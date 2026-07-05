import { Badge } from "@/components/ui/Badge";
import type { Question, QuestionDifficulty } from "@/lib/database.types";
import { formatDomainSlug } from "@/lib/domains/display-slug";

const difficultyVariant: Record<
  QuestionDifficulty,
  "easy" | "medium" | "hard"
> = {
  easy: "easy",
  medium: "medium",
  hard: "hard",
};

interface QuestionPanelProps {
  domainSlug: string;
  domainName: string;
  questionNumber: number;
  question: Question | null;
  loading: boolean;
  error: string | null;
}

export function QuestionPanel({
  domainSlug,
  domainName,
  questionNumber,
  question,
  loading,
  error,
}: QuestionPanelProps) {
  return (
    <section aria-labelledby="current-question-heading" className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-mono text-caption text-signal">
          {formatDomainSlug(domainSlug)}
        </p>
        <p className="font-body text-caption text-stone">
          Question {questionNumber}
        </p>
      </div>

      <h1 id="current-question-heading" className="sr-only">
        {domainName} interview question {questionNumber}
      </h1>

      {error && (
        <p className="mt-6 font-body text-body-sm text-error" role="alert">
          {error}
        </p>
      )}

      {loading && !question && (
        <p className="mt-8 font-body text-body text-stone">
          Preparing your question…
        </p>
      )}

      {question && (
        <div className="mt-6 rounded-md border border-mist bg-slate p-6 shadow-subtle">
          <div className="flex flex-wrap gap-2">
            <Badge variant={difficultyVariant[question.difficulty]}>
              {question.difficulty}
            </Badge>
            {question.topic_tags.map((tag) => (
              <Badge key={tag} variant="domain">
                {tag}
              </Badge>
            ))}
          </div>
          <p className="mt-5 break-words font-mono text-mono text-ink">
            {question.question_text}
          </p>
        </div>
      )}
    </section>
  );
}
