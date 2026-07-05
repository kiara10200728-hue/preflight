import type { SkillLevel } from "@/lib/database.types";

export interface LevelStatement {
  id: string;
  level: SkillLevel;
  text: string;
}

export const DOMAIN_LEVEL_STATEMENTS: Record<string, LevelStatement[]> = {
  dsa: [
    {
      id: "dsa-1",
      level: "beginner",
      text: "I know arrays, loops, and hash maps, but I struggle to recognize which pattern fits a problem I haven't seen before.",
    },
    {
      id: "dsa-2",
      level: "beginner",
      text: "I can explain Big-O notation but freeze when asked to optimize further or walk through edge cases out loud.",
    },
    {
      id: "dsa-3",
      level: "intermediate",
      text: "I can solve most medium-difficulty problems with time, but I get stuck explaining my approach clearly under pressure.",
    },
    {
      id: "dsa-4",
      level: "advanced",
      text: "I'm comfortable explaining tradeoffs, complexity, and edge cases unprompted, and I rarely need hints on medium problems.",
    },
  ],
  "system-design": [
    {
      id: "system-design-1",
      level: "beginner",
      text: "I've read about caches, load balancers, and databases separately, but I haven't walked through a full design end to end out loud.",
    },
    {
      id: "system-design-2",
      level: "beginner",
      text: "I can name common components, but I lose the thread when asked to estimate throughput or reason about failure modes.",
    },
    {
      id: "system-design-3",
      level: "intermediate",
      text: "I can sketch a reasonable API and data model for a familiar product, but deep dives on consistency or sharding still trip me up.",
    },
    {
      id: "system-design-4",
      level: "advanced",
      text: "I can drive a full design — requirements, APIs, bottlenecks, and tradeoffs — and push back on vague constraints without prompting.",
    },
  ],
  frontend: [
    {
      id: "frontend-1",
      level: "beginner",
      text: "I can build UI from a spec, but I struggle to explain how the browser turns HTML, CSS, and JavaScript into what the user sees.",
    },
    {
      id: "frontend-2",
      level: "beginner",
      text: "I use React daily but have a shaky mental model of reconciliation, re-renders, and when state updates actually commit.",
    },
    {
      id: "frontend-3",
      level: "intermediate",
      text: "I can implement features and fix bugs, but performance, accessibility, and rendering tradeoffs are hard to articulate in an interview.",
    },
    {
      id: "frontend-4",
      level: "advanced",
      text: "I can explain rendering pipelines, framework internals, and performance decisions with concrete examples from production work.",
    },
  ],
  backend: [
    {
      id: "backend-1",
      level: "beginner",
      text: "I can write API handlers and SQL queries, but I struggle to reason about concurrency, idempotency, or what happens when a dependency fails.",
    },
    {
      id: "backend-2",
      level: "beginner",
      text: "I understand REST in practice but find it hard to talk through auth, rate limiting, or schema design without a diagram in front of me.",
    },
    {
      id: "backend-3",
      level: "intermediate",
      text: "I can design a service for a well-scoped feature, but discussing backpressure, caching invalidation, or distributed transactions still feels shaky.",
    },
    {
      id: "backend-4",
      level: "advanced",
      text: "I can walk through reliability, observability, and scaling decisions for a production service and defend the tradeoffs I made.",
    },
  ],
  behavioral: [
    {
      id: "behavioral-1",
      level: "beginner",
      text: "I have relevant stories, but they come out as rambling anecdotes instead of structured answers with a clear outcome.",
    },
    {
      id: "behavioral-2",
      level: "beginner",
      text: "I know the STAR format exists, but I forget to state my specific role and measurable impact when I'm put on the spot.",
    },
    {
      id: "behavioral-3",
      level: "intermediate",
      text: "I can tell a coherent story for common prompts, but follow-ups about conflict, failure, or influence still catch me off guard.",
    },
    {
      id: "behavioral-4",
      level: "advanced",
      text: "I can deliver tight stories with context, action, and result, and adapt the same experience to different question angles without rehearsing a script.",
    },
  ],
  javascript: [
    {
      id: "javascript-1",
      level: "beginner",
      text: "I write JavaScript regularly but would struggle to explain closures, the event loop, or prototype inheritance without looking things up.",
    },
    {
      id: "javascript-2",
      level: "beginner",
      text: "I can use async/await, but I get confused explaining microtasks, promise ordering, or why a callback fires when it does.",
    },
    {
      id: "javascript-3",
      level: "intermediate",
      text: "I understand the language well enough to ship code, but TypeScript types, memory characteristics, and spec edge cases are harder to discuss aloud.",
    },
    {
      id: "javascript-4",
      level: "advanced",
      text: "I can explain execution context, the module system, and language quirks with precise examples and connect them to real debugging situations.",
    },
  ],
  python: [
    {
      id: "python-1",
      level: "beginner",
      text: "I can write scripts and use common libraries, but I'd struggle to explain Python's data model, mutability, or how imports resolve.",
    },
    {
      id: "python-2",
      level: "beginner",
      text: "I know the GIL is a thing, but I can't confidently say when it affects my code or what I'd do about it in an interview.",
    },
    {
      id: "python-3",
      level: "intermediate",
      text: "I'm productive in Python, but questions about decorators, context managers, or memory tradeoffs take me longer than they should out loud.",
    },
    {
      id: "python-4",
      level: "advanced",
      text: "I can discuss the object model, concurrency options, and standard library choices with the depth an interviewer expects for a senior role.",
    },
  ],
};

export function getStatementsForDomain(slug: string): LevelStatement[] {
  return DOMAIN_LEVEL_STATEMENTS[slug] ?? [];
}

export function getStatementById(
  slug: string,
  statementId: string
): LevelStatement | undefined {
  return getStatementsForDomain(slug).find((s) => s.id === statementId);
}
