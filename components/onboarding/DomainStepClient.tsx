"use client";

import { Button } from "@/components/ui/Button";
import { formatDomainSlug } from "@/lib/domains/display-slug";
import type { Domain } from "@/lib/database.types";
import { cn } from "@/lib/cn";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const linkFocus =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

interface DomainStepClientProps {
  domains: Domain[];
}

export function DomainStepClient({ domains }: DomainStepClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("domain") ?? "";

  const [selectedSlug, setSelectedSlug] = useState(initialSlug);

  useEffect(() => {
    if (initialSlug) {
      setSelectedSlug(initialSlug);
    }
  }, [initialSlug]);

  const syncUrl = useCallback(
    (slug: string) => {
      const params = new URLSearchParams();
      if (slug) params.set("domain", slug);
      const query = params.toString();
      router.replace(query ? `/onboarding/domain?${query}` : "/onboarding/domain", {
        scroll: false,
      });
    },
    [router]
  );

  function handleSelect(slug: string) {
    setSelectedSlug(slug);
    syncUrl(slug);
  }

  function handleContinue() {
    if (!selectedSlug) return;
    const stored =
      typeof window !== "undefined"
        ? sessionStorage.getItem(`onboarding:${selectedSlug}`)
        : null;
    const query = new URLSearchParams({ domain: selectedSlug });
    if (stored) query.set("statement", stored);
    router.push(`/onboarding/level?${query.toString()}`);
  }

  return (
    <div>
      <div className="max-w-prose">
        <h1 className="font-heading text-h1 text-ink">Pick a domain</h1>
        <p className="mt-3 font-body text-body text-stone">
          One track to start. You can add others later.
        </p>
      </div>

      <ul
        className="mt-10 grid list-none gap-3 sm:grid-cols-2"
        role="listbox"
        aria-label="Interview domains"
      >
        {domains.map((domain) => {
          const isSelected = selectedSlug === domain.slug;

          return (
            <li key={domain.id} className="min-w-0">
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => handleSelect(domain.slug)}
                className={cn(
                  "w-full rounded-md border p-6 text-left transition-colors",
                  linkFocus,
                  isSelected
                    ? "border-signal bg-signal/5 ring-1 ring-signal/30"
                    : "border-mist bg-slate shadow-subtle hover:border-stone/30 hover:bg-paper"
                )}
              >
                <p className="font-mono text-caption text-signal">
                  {formatDomainSlug(domain.slug)}
                </p>
                <h2 className="mt-2 font-heading text-h3 text-ink">
                  {domain.name}
                </h2>
                <p className="mt-2 font-body text-body-sm text-stone">
                  {domain.description}
                </p>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-10 flex justify-end">
        <Button
          type="button"
          size="lg"
          disabled={!selectedSlug}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
