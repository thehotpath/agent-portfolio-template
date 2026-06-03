// /api/ask, the grounded "ask the path" agent.
// route handler only. the api key lives in env, never client-side.
// streams token-by-token so it feels like it's thinking. narrow, grounded,
// refusal-designed. on error it fails in voice, never with a stack trace.

import Anthropic from "@anthropic-ai/sdk";
import { ASK_SYSTEM_PROMPT } from "@/lib/ask-system-prompt";

export const runtime = "nodejs";

const MODEL = "claude-sonnet-4-6"; // confirmed working; tighter voice. swap to a haiku string for cheaper/faster once verified.
const MAX_TOKENS = 300; // answers stay short
const TEMPERATURE = 0.6; // enough for voice, low enough to stay grounded
const MAX_INPUT = 500; // reject novels pasted into the token budget
const MAX_TURNS = 6; // short-horizon q&a, not a long agent loop

type Turn = { role: "user" | "assistant"; content: string };

const FALLBACK =
  "the agent's offline for a second. that happens. email her instead: you@example.com";

export async function POST(req: Request) {
  let messages: Turn[] = [];
  try {
    const body = await req.json();
    messages = Array.isArray(body?.messages) ? body.messages : [];
  } catch {
    return inVoice("send me a real question and i'll answer it.");
  }

  // keep only the last few turns; this is short-horizon q&a.
  messages = messages
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_TURNS);

  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  if (!lastUser || !lastUser.content.trim()) {
    return inVoice("ask me about the builds, the stack, or how she works.");
  }
  if (lastUser.content.length > MAX_INPUT) {
    return inVoice("that's a lot. keep it to a question, not a manifesto.");
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return inVoice(FALLBACK);
  }

  const client = new Anthropic({ apiKey });

  try {
    const stream = client.messages.stream({
      model: MODEL,
      max_tokens: MAX_TOKENS,
      temperature: TEMPERATURE,
      system: ASK_SYSTEM_PROMPT,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream<Uint8Array>({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
        } catch {
          controller.enqueue(encoder.encode("\n\n" + FALLBACK));
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  } catch {
    return inVoice(FALLBACK);
  }
}

function inVoice(text: string): Response {
  return new Response(text, {
    status: 200,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
