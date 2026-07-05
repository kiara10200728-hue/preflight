import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-6">
      <h2 className="font-heading text-h2 text-ink">{title}</h2>
      {children}
    </section>
  );
}

function ColorSwatch({
  name,
  token,
  hex,
  usage,
}: {
  name: string;
  token: string;
  hex: string;
  usage: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div
        className="h-14 w-14 shrink-0 rounded-md border border-mist shadow-subtle"
        style={{ backgroundColor: hex }}
      />
      <div>
        <p className="font-body text-body-sm font-medium text-ink">{name}</p>
        <p className="font-mono text-mono text-stone">
          {token} · {hex}
        </p>
        <p className="mt-1 font-body text-caption text-stone">{usage}</p>
      </div>
    </div>
  );
}

export default function StylePreviewPage() {
  return (
    <div className="mx-auto max-w-wide px-[var(--page-padding-x)] py-12">
      <div className="mb-16 max-w-prose">
        <h1 className="font-heading text-display text-ink">Style Preview</h1>
        <p className="mt-4 font-body text-body-lg text-stone">
          Preflight design system — type scale, palette, and base components.
        </p>
      </div>

      <div className="space-y-16">
        <Section title="Colors">
          <div className="grid gap-6 sm:grid-cols-2">
            <ColorSwatch
              name="Ink"
              token="--color-ink"
              hex="#141210"
              usage="Primary text, headings"
            />
            <ColorSwatch
              name="Paper"
              token="--color-paper"
              hex="#F5F2EB"
              usage="Page background"
            />
            <ColorSwatch
              name="Signal"
              token="--color-signal"
              hex="#2D6A6A"
              usage="Accent, CTAs, focus, scores"
            />
            <ColorSwatch
              name="Stone"
              token="--color-stone"
              hex="#6B6560"
              usage="Secondary text, labels"
            />
            <ColorSwatch
              name="Mist"
              token="--color-mist"
              hex="#E5E0D6"
              usage="Borders, dividers"
            />
            <ColorSwatch
              name="Slate"
              token="--color-slate"
              hex="#FAFAF7"
              usage="Elevated surfaces, cards"
            />
          </div>
        </Section>

        <Section title="Typography">
          <div className="space-y-8">
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Display · Libre Baskerville
              </p>
              <p className="font-heading text-display text-ink">
                Run the checks before you fly.
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                H1
              </p>
              <p className="font-heading text-h1 text-ink">
                System design fundamentals
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                H2
              </p>
              <p className="font-heading text-h2 text-ink">
                Binary search and beyond
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                H3
              </p>
              <p className="font-heading text-h3 text-ink">
                Time complexity analysis
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Body Large · Source Sans 3
              </p>
              <p className="font-body text-body-lg text-ink">
                Walk through your approach out loud. Clarify constraints before
                you write a single line of code.
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Body
              </p>
              <p className="font-body text-body text-ink">
                Given an array of integers, return the indices of the two numbers
                that add up to a specific target.
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Body Small
              </p>
              <p className="font-body text-body-sm text-stone">
                Last practiced 3 days ago · 42 min avg session
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Caption
              </p>
              <p className="font-body text-caption text-stone">
                O(n) time · O(1) space · Arrays
              </p>
            </div>
            <div>
              <p className="mb-2 font-body text-caption uppercase tracking-wide text-stone">
                Mono · JetBrains Mono
              </p>
              <pre className="rounded-md border border-mist bg-slate p-4 font-mono text-mono text-ink">
                {`function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) return [seen.get(complement)!, i];
    seen.set(nums[i], i);
  }
  return [];
}`}
              </pre>
            </div>
          </div>
        </Section>

        <Section title="Buttons">
          <div className="space-y-8">
            <div>
              <p className="mb-4 font-body text-body-sm text-stone">Primary</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" size="sm">
                  Start session
                </Button>
                <Button variant="primary" size="md">
                  Start session
                </Button>
                <Button variant="primary" size="lg">
                  Start session
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
            </div>
            <div>
              <p className="mb-4 font-body text-body-sm text-stone">Secondary</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="secondary" size="sm">
                  Review notes
                </Button>
                <Button variant="secondary" size="md">
                  Review notes
                </Button>
                <Button variant="secondary" size="lg">
                  Review notes
                </Button>
                <Button variant="secondary" disabled>
                  Disabled
                </Button>
              </div>
            </div>
            <div>
              <p className="mb-4 font-body text-body-sm text-stone">Ghost</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="ghost" size="sm">
                  Skip for now
                </Button>
                <Button variant="ghost" size="md">
                  Skip for now
                </Button>
                <Button variant="ghost" size="lg">
                  Skip for now
                </Button>
                <Button variant="ghost" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Cards">
          <div className="grid gap-6 sm:grid-cols-2">
            <Card>
              <h3 className="font-heading text-h3 text-ink">Two Sum</h3>
              <p className="mt-2 font-body text-body-sm text-stone">
                Classic hash map problem. Good warm-up before tree questions.
              </p>
            </Card>
            <Card>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-heading text-h3 text-ink">
                    LRU Cache
                  </h3>
                  <p className="mt-2 font-body text-body-sm text-stone">
                    Design a data structure with O(1) get and put.
                  </p>
                </div>
                <Badge variant="hard">Hard</Badge>
              </div>
              <div className="mt-6 flex gap-2">
                <Button variant="primary" size="sm">
                  Begin
                </Button>
                <Button variant="ghost" size="sm">
                  View solution
                </Button>
              </div>
            </Card>
          </div>
        </Section>

        <Section title="Badges">
          <div className="space-y-4">
            <div>
              <p className="mb-3 font-body text-body-sm text-stone">
                Difficulty
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="easy">Easy</Badge>
                <Badge variant="medium">Medium</Badge>
                <Badge variant="hard">Hard</Badge>
              </div>
            </div>
            <div>
              <p className="mb-3 font-body text-body-sm text-stone">Domain</p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="domain">Arrays</Badge>
                <Badge variant="domain">Dynamic Programming</Badge>
                <Badge variant="domain">System Design</Badge>
                <Badge variant="domain">Graphs</Badge>
              </div>
            </div>
          </div>
        </Section>

        <Section title="Inputs">
          <div className="grid max-w-prose gap-6">
            <Input label="Email" placeholder="you@example.com" />
            <Input
              label="Session code"
              placeholder="Enter 6-digit code"
              defaultValue="PF-2841"
            />
            <Input
              label="Username"
              placeholder="Choose a username"
              error="Username is already taken"
              defaultValue="candidate_42"
            />
            <Input
              label="Disabled field"
              placeholder="Not editable"
              disabled
            />
          </div>
        </Section>
      </div>
    </div>
  );
}
