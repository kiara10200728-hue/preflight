export type AiProvider = "anthropic" | "groq";

export function resolveAiProvider(): AiProvider {
  if (process.env.ANTHROPIC_API_KEY) {
    return "anthropic";
  }
  if (process.env.GROQ_API_KEY) {
    return "groq";
  }
  throw new Error(
    "No AI provider configured. Set ANTHROPIC_API_KEY or GROQ_API_KEY in .env.local."
  );
}

export function getGroqApiKey(): string {
  const key = process.env.GROQ_API_KEY;
  if (!key) {
    throw new Error("GROQ_API_KEY is not configured.");
  }
  return key;
}

export function getAnthropicApiKey(): string {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    throw new Error("ANTHROPIC_API_KEY is not configured.");
  }
  return key;
}
