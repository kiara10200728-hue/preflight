import {
  buildQuestionPrompts,
  parseGeneratedQuestion,
  type GenerateQuestionInput,
  type GeneratedQuestionPayload,
} from "@/lib/ai/generate-question";
import {
  getAnthropicApiKey,
  getGroqApiKey,
  resolveAiProvider,
} from "@/lib/ai/provider";
import Groq from "groq-sdk";

const GROQ_PRIMARY_MODEL = "llama-3.3-70b-versatile";
const GROQ_FALLBACK_MODEL = "llama-3.1-8b-instant";

async function callAnthropic(
  system: string,
  user: string
): Promise<string> {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": getAnthropicApiKey(),
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system,
      messages: [{ role: "user", content: user }],
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Anthropic API error (${response.status}): ${body}`);
  }

  const data = (await response.json()) as {
    content?: Array<{ type: string; text?: string }>;
  };

  const text = data.content?.find((block) => block.type === "text")?.text;
  if (!text) {
    throw new Error("Anthropic returned an empty response.");
  }

  return text;
}

function isGroqModelUnavailableError(error: unknown): boolean {
  if (!error || typeof error !== "object") {
    return false;
  }

  const err = error as { status?: number; message?: string; error?: { message?: string } };
  const message = err.message ?? err.error?.message ?? "";

  if (err.status === 404) {
    return true;
  }

  return /model.*(not found|does not exist|decommissioned|no longer supported)/i.test(
    message
  );
}

async function callGroqWithModel(
  groq: Groq,
  model: string,
  system: string,
  user: string
): Promise<string> {
  const completion = await groq.chat.completions.create({
    model,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  const text = completion.choices[0]?.message?.content;
  if (!text) {
    throw new Error("Groq returned an empty response.");
  }

  return text;
}

async function callGroq(system: string, user: string): Promise<string> {
  const groq = new Groq({ apiKey: getGroqApiKey() });

  try {
    return await callGroqWithModel(
      groq,
      GROQ_PRIMARY_MODEL,
      system,
      user
    );
  } catch (error) {
    if (!isGroqModelUnavailableError(error)) {
      const message =
        error instanceof Error ? error.message : "Groq request failed.";
      throw new Error(`Groq API error: ${message}`);
    }
  }

  try {
    return await callGroqWithModel(
      groq,
      GROQ_FALLBACK_MODEL,
      system,
      user
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Groq request failed.";
    throw new Error(`Groq API error: ${message}`);
  }
}

export async function generateQuestionWithAi(
  input: GenerateQuestionInput
): Promise<GeneratedQuestionPayload> {
  const { system, user } = buildQuestionPrompts(input);
  const provider = resolveAiProvider();

  const raw =
    provider === "anthropic"
      ? await callAnthropic(system, user)
      : await callGroq(system, user);

  return parseGeneratedQuestion(raw);
}
