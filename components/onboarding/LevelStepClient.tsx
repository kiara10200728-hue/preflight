"use client";

import { Button } from "@/components/ui/Button";
import type { Domain } from "@/lib/database.types";
import {
  getStatementById,
  getStatementsForDomain,
} from "@/lib/onboarding/statements";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/cn";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const linkFocus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

interface LevelStepClientProps {
  domain: Domain;
}

export function LevelStepClient({ domain }: LevelStepClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialStatement = searchParams.get("statement") ?? "";

  const statements = getStatementsForDomain(domain.slug);
  const [selectedId, setSelectedId] = useState(initialStatement);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const syncUrl = useCallback(
    (statementId: string) => {
      const params = new URLSearchParams({ domain: domain.slug });
      if (statementId) params.set("statement", statementId);
      router.replace(`/onboarding/level?${params.toString()}`, { scroll: false });
    },
    [domain.slug, router]
  );

  useEffect(() => {
    if (initialStatement) {
      setSelectedId(initialStatement);
      return;
    }
    const stored = sessionStorage.getItem(`onboarding:${domain.slug}`);
    if (stored && getStatementById(domain.slug, stored)) {
      setSelectedId(stored);
      syncUrl(stored);
    }
  }, [domain.slug, initialStatement, syncUrl]);

  function handleSelect(statementId: string) {
    setSelectedId(statementId);
    syncUrl(statementId);
    sessionStorage.setItem(`onboarding:${domain.slug}`, statementId);
  }

  async function handleSubmit() {
    const statement = getStatementById(domain.slug, selectedId);
    if (!statement) return;

    setError(null);
    setSubmitting(true);

    const supabase = createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      router.push(
        `/login?next=${encodeURIComponent(`/onboarding/level?domain=${domain.slug}`)}`
      );
      return;
    }

    const { error: insertError } = await supabase
      .from("user_domain_profiles")
      .upsert(
        {
          user_id: user.id,
          domain_id: domain.id,
          self_rated_level: statement.level,
          self_assessment_statement: statement.text,
        },
        { onConflict: "user_id,domain_id" }
      );

    if (insertError) {
      setError(insertError.message);
      setSubmitting(false);
      return;
    }

    router.push(`/practice/${domain.slug}`);
    sessionStorage.removeItem(`onboarding:${domain.slug}`);
    router.refresh();
  }

  return (
    <div>
      <Link
        href={`/onboarding/domain?domain=${encodeURIComponent(domain.slug)}`}
        className={cn(
          "font-body text-body-sm text-stone underline-offset-2 hover:text-ink hover:underline",
          linkFocus
        )}
      >
        ← Back
      </Link>

      <div className="mt-6 max-w-prose">
        <p className="font-mono text-caption text-signal">
          {domain.name}
        </p>
        <h1 className="mt-2 font-heading text-h1 text-ink">
          Where are you right now?
        </h1>
        <p className="mt-3 font-body text-body text-stone">
          Pick the statement closest to your experience. This calibrates
          question difficulty — it is not a permanent label.
        </p>
      </div>

      <fieldset className="mt-10">
        <legend className="sr-only">Self-assessment statements</legend>
        <ul className="space-y-3" role="list">
          {statements.map((statement) => {
            const isSelected = selectedId === statement.id;

            return (
              <li key={statement.id}>
                <button
                  type="button"
                  onClick={() => handleSelect(statement.id)}
                  aria-pressed={isSelected}
                  className={cn(
                    "w-full rounded-md border px-4 py-4 text-left transition-colors",
                    linkFocus,
                    isSelected
                      ? "border-signal bg-signal/5 ring-1 ring-signal/30"
                      : "border-mist bg-slate hover:border-stone/30 hover:bg-paper"
                  )}
                >
                  <p className="font-body text-body text-ink">{statement.text}</p>
                </button>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {error && (
        <p className="mt-4 font-body text-body-sm text-error" role="alert">
          {error}
        </p>
      )}

      <div className="mt-10 flex justify-end">
        <Button
          type="button"
          size="lg"
          disabled={!selectedId || submitting}
          onClick={handleSubmit}
        >
          {submitting ? "Starting session…" : "Start session"}
        </Button>
      </div>
    </div>
  );
}
