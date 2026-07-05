import { RevealOnScroll } from "@/components/landing/RevealOnScroll";

const steps = [
  {
    number: "01",
    title: "Pick a domain",
    description:
      "Choose a track — DSA, System Design, Frontend, Behavioral, or a language-specific bank. Questions match what you'll actually get asked.",
  },
  {
    number: "02",
    title: "Answer out loud",
    description:
      "Respond the way you would in a real interview. Preflight captures your answer and evaluates what you said, not what you meant to say.",
  },
  {
    number: "03",
    title: "Get scored feedback",
    description:
      "See a score plus a point-by-point breakdown: what you covered, what you skipped, and why the gap matters to an interviewer.",
  },
  {
    number: "04",
    title: "Track improvement",
    description:
      "Scores and recurring gaps persist across sessions so you can see whether you're fixing the same blind spots or just rehearsing comfort topics.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="border-b border-mist bg-slate"
    >
      <div className="mx-auto max-w-wide px-[var(--page-padding-x)] py-16 lg:py-24">
        <h2
          id="how-it-works-heading"
          className="font-heading text-h2 text-ink"
        >
          How it works
        </h2>

        <RevealOnScroll className="mt-12">
          <ol className="grid list-none gap-8 md:grid-cols-2 md:gap-x-12 md:gap-y-10">
            {steps.map((step) => (
              <li key={step.number} className="min-w-0">
                <div className="flex gap-4">
                  <span
                    aria-hidden
                    className="shrink-0 font-mono text-mono text-stone"
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-h3 text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-body text-body-sm text-stone">
                      {step.description}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </RevealOnScroll>
      </div>
    </section>
  );
}
