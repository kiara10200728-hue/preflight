import { cn } from "@/lib/cn";

const linkFocus =
  "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper";

export function FinalCTA() {
  return (
    <section
      id="get-started"
      aria-labelledby="cta-heading"
      className="bg-paper"
    >
      <div className="mx-auto max-w-wide px-[var(--page-padding-x)] py-16 lg:py-24">
        <div className="max-w-prose">
          <h2 id="cta-heading" className="font-heading text-h2 text-ink">
            Try one question. See what you missed.
          </h2>
          <p className="mt-3 font-body text-body text-stone">
            No setup required for your first session — pick a domain and answer
            one question to get scored feedback.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="/onboarding/domain"
              className={cn(
                "inline-flex h-12 items-center justify-center rounded-md bg-signal px-6 font-body text-body font-medium text-slate transition-colors hover:bg-signal-hover active:bg-signal-hover",
                linkFocus
              )}
            >
              Start a free session
            </a>
            <a
              href="#domains-heading"
              className={`font-body text-body-sm text-stone underline-offset-4 hover:text-ink hover:underline ${linkFocus}`}
            >
              View all domains →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
