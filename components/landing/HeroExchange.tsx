import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

const linkFocus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export function HeroExchange() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-mist bg-paper"
    >
      <div className="mx-auto grid max-w-wide gap-12 px-[var(--page-padding-x)] py-16 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:items-start lg:gap-16 lg:py-24">
        <div className="flex min-w-0 flex-col justify-center">
          <h1
            id="hero-heading"
            className="font-heading text-h1 text-ink sm:text-display"
          >
            Mock interviews that score what you actually said.
          </h1>
          <p className="mt-4 font-body text-body-lg text-stone">
            Domain-specific questions. Specific feedback on gaps in your answer
            — not a pep talk.
          </p>
          <div className="mt-8">
            <a
              href="/onboarding/domain"
              className={cn(
                "inline-flex h-12 items-center justify-center rounded-md bg-signal px-6 font-body text-body font-medium text-slate transition-colors hover:bg-signal-hover active:bg-signal-hover",
                linkFocus
              )}
            >
              Start practicing
            </a>
          </div>
        </div>

        <Card padding="none" className="min-w-0 overflow-hidden">
          <div className="border-b border-mist px-4 py-3 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="medium">Data Structures</Badge>
              <span className="font-body text-caption text-stone">
                Mock session · 4 min elapsed
              </span>
            </div>
          </div>

          <div className="space-y-6 px-4 py-5 sm:px-6">
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Question
              </p>
              <p className="break-words font-mono text-mono text-ink">
                Explain how a hash table handles collisions. Compare chaining
                and open addressing, including when you&apos;d pick one over the
                other.
              </p>
            </div>

            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Your answer
              </p>
              <blockquote className="border-l-2 border-mist pl-4 font-body text-body-sm text-ink">
                When two keys hash to the same bucket, you can chain collisions
                with a linked list at each slot, or use open addressing to probe
                for the next empty slot. Chaining degrades gracefully as load
                increases — lookups stay O(1) average if lists stay short.
                Open addressing avoids pointer overhead but needs a low load
                factor; once the table fills, performance drops sharply unless
                you resize.
              </blockquote>
            </div>

            <div className="rounded-md border border-mist bg-paper p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-body text-caption uppercase tracking-wide text-stone">
                  Feedback
                </p>
                <p className="font-mono text-h3 text-signal">74 / 100</p>
              </div>
              <ul className="mt-4 space-y-2 font-body text-body-sm">
                <li className="text-success">
                  <span className="font-mono text-mono">✓</span> Named chaining
                  and open addressing with correct average-case behavior
                </li>
                <li className="text-success">
                  <span className="font-mono text-mono">✓</span> Identified
                  load factor as the deciding constraint for open addressing
                </li>
                <li className="text-ink">
                  <span className="font-mono text-mono text-stone">✗</span>{" "}
                  Didn&apos;t mention rehashing when load factor exceeds ~0.7
                </li>
                <li className="text-ink">
                  <span className="font-mono text-mono text-stone">✗</span>{" "}
                  Linear probing causes primary clustering — double hashing is
                  the usual fix
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
