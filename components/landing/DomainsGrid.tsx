import { Card } from "@/components/ui/Card";

const domains = [
  {
    slug: "// data-structures",
    title: "Data Structures & Algorithms",
    sample: "Design a LRU cache with O(1) get and put.",
    count: "186 questions",
  },
  {
    slug: "// system-design",
    title: "System Design",
    sample: "Design a rate limiter for a public API.",
    count: "94 questions",
  },
  {
    slug: "// frontend",
    title: "Frontend",
    sample: "Walk through React reconciliation — what triggers a re-render?",
    count: "112 questions",
  },
  {
    slug: "// backend",
    title: "Backend",
    sample: "Explain idempotency keys in a payment API.",
    count: "88 questions",
  },
  {
    slug: "// behavioral",
    title: "Behavioral",
    sample: "Tell me about a time you disagreed with a technical decision.",
    count: "64 questions",
  },
  {
    slug: "track: python",
    title: "Python",
    sample: "What is the GIL, and when does it actually matter?",
    count: "52 questions",
  },
  {
    slug: "track: typescript",
    title: "TypeScript",
    sample: "Explain structural vs nominal typing with a concrete example.",
    count: "48 questions",
  },
  {
    slug: "track: go",
    title: "Go",
    sample: "How do goroutines differ from OS threads?",
    count: "41 questions",
  },
];

export function DomainsGrid() {
  return (
    <section
      aria-labelledby="domains-heading"
      className="border-b border-mist bg-paper"
    >
      <div className="mx-auto max-w-wide px-[var(--page-padding-x)] py-16 lg:py-24">
        <div className="max-w-prose">
          <h2 id="domains-heading" className="font-heading text-h2 text-ink">
            Question banks by domain
          </h2>
          <p className="mt-3 font-body text-body text-stone">
            Each track pulls from real interview patterns — not a generic trivia
            list shuffled into categories.
          </p>
        </div>

        <ul className="mt-12 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((domain) => (
            <li key={domain.slug} className="min-w-0">
              <Card padding="md" className="h-full">
                <p className="font-mono text-caption text-signal">
                  {domain.slug}
                </p>
                <h3 className="mt-2 font-heading text-h3 text-ink">
                  {domain.title}
                </h3>
                <p className="mt-3 break-words font-mono text-mono text-stone">
                  &ldquo;{domain.sample}&rdquo;
                </p>
                <p className="mt-4 font-body text-caption text-stone">
                  {domain.count}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
