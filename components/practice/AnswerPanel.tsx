"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

interface AnswerPanelProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  submitting: boolean;
  submitted: boolean;
  hasQuestion: boolean;
}

export function AnswerPanel({
  value,
  onChange,
  onSubmit,
  disabled,
  submitting,
  submitted,
  hasQuestion,
}: AnswerPanelProps) {
  return (
    <section aria-labelledby="answer-heading" className="mt-10">
      <label
        id="answer-heading"
        htmlFor="practice-answer"
        className="font-body text-body-sm font-medium text-ink"
      >
        Your answer
      </label>
      <textarea
        id="practice-answer"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={disabled || !hasQuestion}
        rows={10}
        placeholder="Talk through your answer as you would in the interview. A few sentences is fine; most answers run a paragraph or more."
        className={cn(
          "mt-3 w-full min-h-[12rem] resize-y rounded-md border border-mist bg-paper px-4 py-3 font-body text-body text-ink",
          "placeholder:text-stone",
          "transition-colors",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
          "disabled:cursor-not-allowed disabled:opacity-40"
        )}
      />

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        {submitted && (
          <p className="font-body text-body-sm text-stone" role="status">
            Answer recorded. Loading next question…
          </p>
        )}
        <Button
          type="button"
          size="lg"
          className="sm:ml-auto"
          disabled={
            disabled || !hasQuestion || submitting || !value.trim() || submitted
          }
          onClick={onSubmit}
        >
          {submitting ? "Submitting…" : "Submit answer"}
        </Button>
      </div>
    </section>
  );
}
