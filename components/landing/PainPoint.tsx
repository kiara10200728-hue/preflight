export function PainPoint() {
  return (
    <section
      aria-labelledby="pain-point-heading"
      className="border-b border-mist bg-slate"
    >
      <div className="mx-auto max-w-wide px-[var(--page-padding-x)] py-16 lg:py-24">
        <div className="max-w-prose border-l-4 border-signal pl-6 sm:pl-8">
          <h2 id="pain-point-heading" className="sr-only">
            The problem
          </h2>
          <p className="font-body text-body-lg text-ink">
            You&apos;ve read the solutions. You&apos;ve watched the walkthroughs.
            But when you&apos;re alone talking through an LRU Cache out loud,
            nobody stops you to say you never addressed O(1) for both{" "}
            <code className="rounded-sm bg-mist/60 px-1 font-mono text-mono">
              get
            </code>{" "}
            and{" "}
            <code className="rounded-sm bg-mist/60 px-1 font-mono text-mono">
              put
            </code>{" "}
            — or that &ldquo;I&apos;d use a hash map&rdquo; isn&apos;t an answer.
          </p>
          <p className="mt-6 font-body text-body-lg text-stone">
            Rehearsing alone gives you confidence without calibration. You
            don&apos;t know what &ldquo;good&rdquo; sounds like until someone
            scores what you actually said — and tells you exactly what you left
            out.
          </p>
        </div>
      </div>
    </section>
  );
}
